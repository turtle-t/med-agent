'use client';
import Vapi from "@vapi-ai/web";
import axios from "axios";
import { useParams } from "next/navigation";
import React, { useEffect, useState } from "react";
import { doctorAgent } from "../../_components/DoctorAgentCard";
import { Circle, PhoneCall, PhoneOff } from "lucide-react";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import Provider from "@/app/provider";

type SessionDetails = {
  id: number;
  notes: string;
  sessionId: string;
  report: JSON;
  selectedDoctor: doctorAgent;
  createdOn: string;
};

type Message = {
  role: string;
  text: string;
};

function MedicalVoiceAgent() {
  const { sessionId } = useParams();
  const [sessionDetails, setSessionDetails] = useState<SessionDetails>();
  const [callStarted, setCallStarted] = useState(false);
  const [vapiInstance, setVapiInstance] = useState<any>(null);
  const [currentRole, setCurrentRole] = useState<string | null>(null);
  const [liveTranscript, setLiveTranscript] = useState<string>('');
  const [messages, setMessages] = useState<Message[]>([]);

  // Fetch session details
  useEffect(() => {
    if (sessionId) GetSessionDetails();
  }, [sessionId]);

  const GetSessionDetails = async () => {
    try {
      const result = await axios.get('/api/session-chat?sessionId=' + sessionId);
      setSessionDetails(result.data);
      console.log("Session Details:", result.data);
    } catch (error) {
      console.error("Error fetching session details:", error);
    }
  };

  // Start voice call
  const StartCall = () => {
    if (!sessionDetails) return;

    const vapi = new Vapi(process.env.NEXT_PUBLIC_VAPI_API_KEY!);
    setVapiInstance(vapi);

    const vapiAgentConfig = {
      name: 'AI Medical Doctor Voice Agent',
      firstMessage:
        'Hi there! I am your AI Medical Assistant. I am here to help you with any health questions or concerns you might have today. How are you feeling?',
      transcriber: {
        provider: 'assembly-ai',
        language: 'en',
      },
      voice: {
        provider: 'playht',
        voiceId: sessionDetails?.selectedDoctor?.voiceId,
      },
      model: {
        provider: 'openai',
        model: 'gpt-4',
        messages: [
          {
            role: 'system',
            content: sessionDetails?.selectedDoctor?.agentPrompt,
          },
        ],
      },
    };

    // Start the agent
    vapi.start(vapiAgentConfig as any);

    // Event listeners
    vapi.on('call-start', () => {
      console.log('✅ Call started');
      setCallStarted(true);
    });

    vapi.on('call-end', () => {
      console.log('❌ Call ended');
      setCallStarted(false);
    });

    vapi.on('message', (message: any) => {
      if (message.type === 'transcript') {
        const { role, transcriptType, transcript } = message;
        console.log(`${role}: ${transcript}`);

        if (transcriptType === 'partial') {
          setLiveTranscript(transcript);
          setCurrentRole(role);
        } else if (transcriptType === 'final') {
          setMessages((prev) => [...prev, { role, text: transcript }]);
          setCurrentRole(null);
          setLiveTranscript('');
        }
      }
    });

    vapi.on('speech-start', () => {
      console.log('🗣️ Assistant started speaking');
      setCurrentRole('assistant');
    });

    vapi.on('speech-end', () => {
      console.log('🤫 Assistant stopped speaking');
      setCurrentRole('user');
    });
  };

  // End voice call
  const EndCall = async () => {
    try {
      if (!vapiInstance) {
        console.warn("⚠️ No active Vapi instance to stop");
        return;
      }

      console.log("🛑 Disconnecting call...");
      await vapiInstance.stop();
      await vapiInstance.destroy?.(); // Clean up if available

      // Remove all listeners
      vapiInstance.off('call-start');
      vapiInstance.off('call-end');
      vapiInstance.off('message');
      vapiInstance.off('speech-start');
      vapiInstance.off('speech-end');

      setCallStarted(false);
      setVapiInstance(null);
      console.log("✅ Call disconnected successfully");
    } catch (err) {
      console.error("❌ Error while ending call:", err);
    }
  };

  // Cleanup on unmount
  useEffect(() => {
    return () => {
      if (vapiInstance) {
        vapiInstance.stop();
        vapiInstance.destroy?.();
      }
    };
  }, [vapiInstance]);

  return (
    <Provider>
      <div className="p-5 border rounded-3xl bg-secondary min-h-screen">
        {/* Status Bar */}
        <div className="flex justify-between items-center">
          <h2 className="p-1 px-2 border rounded-md flex gap-2 items-center">
            <Circle
              className={`h-4 w-4 rounded-full ${
                callStarted ? 'bg-green-500' : 'bg-red-500'
              }`}
            />
            {callStarted ? 'Connected...' : 'Not Connected'}
          </h2>
          <h2 className="font-bold text-xl text-gray-400">00:00</h2>
        </div>

        {/* Agent Details */}
        {sessionDetails && (
          <div className="flex flex-col items-center mt-10">
            <Image
              src={sessionDetails?.selectedDoctor?.image}
              alt={sessionDetails?.selectedDoctor?.specialist}
              width={120}
              height={120}
              className="h-[100px] w-[100px] object-cover rounded-full"
            />
            <h2 className="mt-2 text-lg">
              {sessionDetails?.selectedDoctor?.specialist}
            </h2>
            <p className="text-sm text-gray-400">AI Medical Voice Agent</p>

            {/* Message Display */}
            <div className="mt-12 overflow-y-auto flex flex-col items-center px-10 md:px-28 lg:px-52 xl:px-72">
              {messages?.slice(-4).map((msg: Message, index) => (
                <h2 className="text-gray-400 p-2" key={index}>
                  {msg.role}: {msg.text}
                </h2>
              ))}

              {liveTranscript && liveTranscript.length > 0 && (
                <h2 className="text-lg">
                  {currentRole}: {liveTranscript}
                </h2>
              )}
            </div>

            {/* Buttons */}
            {!callStarted ? (
              <Button className="mt-20" onClick={StartCall}>
                <PhoneCall /> Start Call
              </Button>
            ) : (
              <Button variant={'destructive'} className="mt-20" onClick={EndCall}>
                <PhoneOff /> Disconnect
              </Button>
            )}
          </div>
        )}
      </div>
    </Provider>
  );
}

export default MedicalVoiceAgent;
