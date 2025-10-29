import { NextRequest, NextResponse } from 'next/server';
import { openai } from '@/config/OpenAiModel';
import { AIDoctorAgents } from '@/shared/list';

export async function POST(request: NextRequest) {
  const { notes } = await request.json();

  try {
    const completion = await openai.chat.completions.create({
      model: "deepseek/deepseek-r1-0528-qwen3-8b:free",
      messages: [
        { role: "system", content: JSON.stringify(AIDoctorAgents) },
        {
          role: "user",
          content: `User Notes/Symptoms: ${notes}, Depends on user notes and symptoms, Please suggest list of doctors, Return only JSON array of doctors`
        }
      ],
    });

    const rawResp = completion.choices[0].message || '';
    // @ts-ignore
    const cleaned = rawResp.content
      .trim()
      .replace(/```json\s*/g, '')
      .replace(/```/g, '');

    const parsed = JSON.parse(cleaned);
    const doctorsArray = Array.isArray(parsed) ? parsed : parsed.doctors || [];

    return NextResponse.json(doctorsArray);
  } catch (e) {
    console.error("Error parsing doctors:", e);
    return NextResponse.json([]);
  }
}
