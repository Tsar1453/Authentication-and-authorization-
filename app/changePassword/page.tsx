'use client'
import axios from "axios";
import { useRouter } from "next/navigation";
import { Router } from "next/router";
import { useState } from "react"
import toast from "react-hot-toast";

export default function changePassword(){
    const router=useRouter();
    const [password,setPassword]=useState('');
    const [confirmPassword,setConfirmPassword]=useState('');
    const handleSubmit=async(e:any)=>{
        e.preventDefault();
        if(password !== confirmPassword){
            console.log('Password is not matching');
            toast.error('Password is not matching');
            setPassword('');
            setConfirmPassword('');
            return;
        }
        const token=window.location.search.split('=')[1];
        try {
            const response=await axios.post('/api/users/changePassword',{token,password});
            console.log(response.data);
            toast.success('password changed successfully');
            router.push('/login');
        } catch (error:any) {
            console.log(error.response.data.error);
            toast.error(error.response.data.error);
        }
    }
    return (
        <div
        className="flex flex-col items-center justify-center 
                min-h-screen py-2 "
        >
            <form onSubmit={e=>handleSubmit(e)}
            className="border-white border-4 flex flex-col p-4 rounded-lg"
            >
                <div className="w-full">
                    <label htmlFor="newPassword"
                    className="mr-[35px]"
                    >New Password:</label>
                    <input type="password" name="" id="newPassword" placeholder="Please enter new password" 
                    className="p-2 border border-gray-300 rounded-lg mb-4
                    focus:outline-none focus:border-gray-600"
                    value={password}
                    onChange={e=>setPassword(e.target.value)}
                    />
                </div>
                <div>
                    <label htmlFor="confirmPassword"
                    className="mr-[30px]"
                    >Confirm Password:</label>
                    <input type="password" name="" id="confirmPassword" placeholder="Please confirm your new password" 
                    className="p-2 border border-gray-300 rounded-lg mb-4
                    focus:outline-none focus:border-gray-600"
                    value={confirmPassword}
                    onChange={e=>setConfirmPassword(e.target.value)}
                    />
                </div>
                <button type="submit"
                className="p-2 border border-gray-300 
            rounded-lg mb-4 focus:outline-none
            focus:border-gray-600"
                >Submit</button>
            </form>
        </div>
    )
}