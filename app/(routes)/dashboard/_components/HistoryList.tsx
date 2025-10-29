'use client'
import React, { useState, useEffect } from "react";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { AddNewSessionDialog } from "./AddNewSessionDialog";
import axios from "axios";
import HistoryTable from "./HistoryTable";
function HistoryList(){
    const [historyList, setHistoryList]= useState<any[]>([]);

    useEffect(()=>{
        getHistoryList();
    },[])
    const getHistoryList=async()=>{

        const result=await axios.get('/api/session-chat?sessionId=all');
        console.log(result.data);
        setHistoryList(result.data);

    }

    // Cast the imported component to any to avoid prop-type mismatch errors
    const HistoryTableAny = HistoryTable as any;

    return (
        <div className="mt-10">
            {historyList.length==0?
            <div className="flex items-center flex-col justify-center p-7 border-dashed rounded-2xl border-2">
                <Image src={'/medical-assistance.png'} alt="empty"
                width={150}
                height={150}/>

                <h2 className='font-bold text-2xl mt-5'>No Recent Consultations</h2>
                <p>It looks like you haven't  consulted with any doctors yet.</p>
                <AddNewSessionDialog/>
                

            </div>
            : <div>


                <HistoryTableAny historyList={historyList}/>
            </div>
        }
            
        </div>
    )
}

export default HistoryList
