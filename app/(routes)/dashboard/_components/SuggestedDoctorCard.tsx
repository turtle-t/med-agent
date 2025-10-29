import React from "react";
import { doctorAgent } from "./DoctorAgentCard";
import Image from "next/image";

type props = {
    doctorAgent: doctorAgent;
    setSelectedDoctor: any;
    
   selectedDoctor: doctorAgent;
};

function SuggestedDoctorCard({ doctorAgent , setSelectedDoctor , selectedDoctor}: props) {
    return (
        <div className={`flex flex-col items-center 
        p-5 border rounded-2xl shadow-sm hover:border-blue-500 cursor-pointer 
        transition-shadow duration-200 ${selectedDoctor?.id==doctorAgent?.id&&'border-blue-500'} `}onClick={() => setSelectedDoctor(doctorAgent)}>
            <img
                src={doctorAgent?.image}
                alt={doctorAgent?.specialist}
                width={70}
                height={70}
                className="w-[50px] h-[50px] rounded-4xl"
            />
            <h2 className="font-bold text-sm text-center">{doctorAgent?.specialist}</h2>
            <p className="text-xs text-center line-clamp-2">{doctorAgent?.description}</p>
        </div>
    );
}

export default SuggestedDoctorCard;