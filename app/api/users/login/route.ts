import {connect} from '@/dbconfig/dbconfig';
import User from '@/models/userModel.js';
import { NextRequest,NextResponse } from 'next/server';
import bcryptjs from 'bcryptjs';
import jwt from 'jsonwebtoken';
connect() //At server we must connect to database

export async function POST(request:NextRequest){
    try {
        const userBody=await request.json();
        const {email,password}=userBody;
        const user=await User.findOne({email});
        if(!user){
            return NextResponse.json({
                message:'User not found!!'
            },{
                status:457
            })
        }
        const validPassword= await bcryptjs.compare(password,user.password);
        if(!validPassword){
            return NextResponse.json({
                error:'Invalid password'
            },{
                status:447
            })
        }
        const payload={
            id:user._id,
            email:user.email,
            password:user.password
        }
        const token=jwt.sign(payload,process.env.TOKEN_SECRET!,{expiresIn:'1d'});
        const response=NextResponse.json({
            message:'Login successful',
            success:true
        });
        response.cookies.set('token',token,{
            httpOnly:true
        });
        return response;
    } catch (error:any) {
        return NextResponse.json({
            error:`Something broken ${error.message}`,
        },{
            status:437
        })
    }
}