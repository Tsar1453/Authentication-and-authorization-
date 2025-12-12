'use client';
import axios from "axios";
import { Router } from "next/router";
import { useState } from "react"
import toast, { Toaster } from "react-hot-toast";

export default function forgotPassword(){
    const [email,setEmail]=useState('');
    const [username,setUsername]=useState('');
    const [loading,setLoading]=useState(false);
    const handleSubmit=async(e:any)=>{
        e.preventDefault();
        if((email.length===0 && username.length === 0) || 
            (email.length!=0 && username.length!==0)){
            toast.error('Please enter either username or password!');
            console.log('noting will happen')
            return;
        }
        try {
            setLoading(true);
            const response=await axios.post('/api/users/forgotPassword',{email,username});
            setUsername('');
            setEmail('');
            toast.success('password reset email sent successfully!!');
            console.log(response.data); 
        } catch (error:any) {
            toast.error(error.response.data.error);
        } finally{
            setLoading(false);
        }
    }
    return (
        <div
        className="flex flex-col items-center justify-center 
                min-h-screen py-2 "
        >
            <h1
            className="text-white text-xl font-bold mb-4"
            >{loading?'processing..':'Forgot password'}</h1>
            <form onSubmit={e=>handleSubmit(e)}
            className="border-white border-4 flex flex-col p-4 rounded-lg"
            >
                <div className="w-full">
                    <label htmlFor="email"
                    className="mr-[35px]"
                    >Email:</label>
                    <input type="email" name="" id="email" placeholder="Please enter your email" 
                    className="p-2 border border-gray-300 rounded-lg mb-4
                    focus:outline-none focus:border-gray-600"
                    value={email}
                    onChange={e=>setEmail(e.target.value)}
                    />
                </div>
                <div>
                    <label htmlFor="username"
                    className="mr-[30px]"
                    >Username:</label>
                    <input type="text" name="" id="username" placeholder="Please enter your username" 
                    className="p-2 border border-gray-300 rounded-lg mb-4
                    focus:outline-none focus:border-gray-600"
                    value={username}
                    onChange={e=>setUsername(e.target.value)}
                    />
                </div>
                <button type="submit"
                className="p-2 border border-gray-300 
                rounded-lg mb-4 focus:outline-none
                focus:border-gray-600"
                >Submit</button>
                <Toaster/>
            </form>
        </div>
    )
}