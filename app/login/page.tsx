"use client";

import axios from "axios";
import Link from "next/link";
import { useRouter } from "next/navigation";
import React, { useEffect, useState } from "react";
import toast, { Toaster } from "react-hot-toast";


export default function Login(){
    const router=useRouter();
    const [user,setUser]=useState({
        email:'',
        password:''
    })
    const [buttonDisabled,setButtonDisabled]=useState(true);
    const [loading,setLoading]=useState(false);
    useEffect(()=>{
        if(user.email.length>0 && user.password.length>0){
            setButtonDisabled(false);
        }else{
            setButtonDisabled(true);
        }
    },[user])
    const onLogin= async ()=>{
        try {
            setLoading(true);
            const response=await axios.post('/api/users/login',user);
            console.log(response);
            toast.success('login success');
            router.push('/profile');
        } catch (error:any) {
            console.log(error);
            toast.error(error.response.data.error);
        } finally{
            setLoading(false);
        }
    };
    const forgotPassword=()=>router.push('/forgotPassword');
    return (
        <div className="flex flex-col items-center justify-center 
        min-h-screen py-2">
            <h1>
                {loading?'Processing' : 'Login'}
            </h1>
            <hr /> 
            <label htmlFor="email">email</label>
            <input type="text" name="" id="email" 
            value={user.email}
            onChange={(e)=>setUser({...user,email:e.target.value})}
            placeholder="email"
            className="p-2 border border-gray-300 rounded-lg mb-4
            focus:outline-none focus:border-gray-600
            "
            /> 
            <label htmlFor="password">password</label>
            <input type="password" name="" id="password" 
            value={user.password}
            onChange={(e)=>setUser({...user,password:e.target.value})}
            placeholder="password"
            className="p-2 border border-gray-300 rounded-lg mb-4
            focus:outline-none focus:border-gray-600
            "
            />   
            <button
            onClick={onLogin}
            className="p-2 border border-gray-300 
            rounded-lg mb-4 focus:outline-none
            focus:border-gray-600"
            >{buttonDisabled?"Not login":"Login"}</button>
            <button
            onClick={forgotPassword}
            className="p-2 border border-gray-300 
            rounded-lg mb-4 focus:outline-none
            focus:border-gray-600"
            >Forgot Password</button>
            <Link href='/signup'>Visit here for signup</Link>
            <Toaster/>
        </div>
    )
}