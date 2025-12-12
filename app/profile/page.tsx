'use client'
import axios from "axios";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import toast, { Toaster } from "react-hot-toast";

export default function ProfilePage(){
    const router=useRouter();
    const [name,setName]=useState('Nothing');
    const logout=async()=>{
            try {
                await axios.get('/api/users/logout');
                toast.success('logged out succesfuly!!');
                router.push('/login');
            } catch (error:any) {
                toast.error(error.response.data.error);
            }
    }
    const getName=async()=>{
        const response=await axios.get('/api/users/me');
        setName(response.data.data.username);
    }
    return (
        <div className="flex flex-col items-center justify-center
        min-h-screen py-2">
            <h1>Profile</h1>
            <hr />
            <p>Profile page</p>
            <hr/>
            <button
            onClick={logout}
            className="bg-fuchsia-800 hover:bg-fuchsia-600 h-[70px] w-[150px]
            text-white font-semibold text-2xl rounded-lg mt-2.5
            "
            >Logout</button>
            <button
            onClick={getName}
            className="bg-green-800 hover:bg-fuchsia-600 h-[70px] w-[150px]
            text-white font-semibold text-2xl rounded-lg mt-2.5
            "
            >{name === 'Nothing'?'Nothing':
            <Link href={`/profile/${name}`}>{name}</Link>
            }</button>
            <Toaster/>
        </div>
    )
}