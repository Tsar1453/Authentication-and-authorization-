import {connect} from '@/dbconfig/dbconfig';
import User from '@/models/userModel.js';
import { NextRequest,NextResponse } from 'next/server';
import bcrypt from 'bcryptjs';
import { sendEmail } from '@/helper/mailer';

connect();

export async function POST (request:NextRequest){
    try {
        const reqBody=await request.json();
        const {username,email,password}=reqBody;
        const user=await User.findOne({email});
        if(user){
            return NextResponse.json({
                error:'User already exists'
            },{
                status:400
            })
        }
        const salt=await bcrypt.genSalt(10);
        const hashedPassword=await bcrypt.hash(password,salt);
        const newUser=new User({
            email,
            username,
            password:hashedPassword
        })
        const savedUser=await newUser.save();
        await sendEmail({email,emailType:'verifyemail',userId:savedUser._id});
        return NextResponse.json({
            success:true,
            savedUser,
            status:200,
            message:'Saved user!!'
        })
    } catch (error:any) {
        return NextResponse.json({
            error:error.message,
        },{
            status:435
        })
    }
} 