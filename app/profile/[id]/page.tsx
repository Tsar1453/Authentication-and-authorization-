'use client'
import axios from "axios";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import toast from "react-hot-toast";

export default function UserProfile({ params }: any){
    const router=useRouter();
    const [id,setId]=useState('');
    const logout=async()=>{
        try {
            await axios.get('/api/users/logout');
            toast.success('logged out succesfuly!!');
            router.push('/login');
        } catch (error:any) {
            toast.error(error.response.data.error);
            console.log(error.message);
        }
    }
    useEffect(() => {
    async function getParams() {
      const resolvedParams = await Promise.resolve(params);
      setId(resolvedParams.id);
    }
    getParams();
  }, [params]);
    return (
        <div className="flex flex-col items-center justify-center
        min-h-screen py-2">
            <h1>Profile</h1>
            <hr />
            <p className="text-4xl">Profile page {id}</p>
            <hr/>
            <button
            onClick={logout}
            className="bg-fuchsia-800 hover:bg-fuchsia-600 h-[70px] w-[150px]
            text-white font-semibold text-2xl rounded-lg mt-2.5
            "
            >Logout</button>
        </div>
    )
}