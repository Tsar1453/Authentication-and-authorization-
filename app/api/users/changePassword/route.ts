import { connect } from "@/dbconfig/dbconfig";
import User from "@/models/userModel";
import bcrypt from "bcryptjs";
import { NextRequest, NextResponse } from "next/server";
connect();
export async function POST(request:NextRequest){
    try {
        const reqBody=await request.json();
        const {password,token}=reqBody;
        if(!token){
            throw new Error('Token not found')
        }
        const user=await User.findOne({
            forgotPasswordToken:token,
            forgotPasswordTokenExpiry:{$gt:Date.now()}
        });
        if(!user){
            throw new Error('User not found');
        }
        const salt=await bcrypt.genSalt(10)
        const encryptedPassword=await bcrypt.hash(password,salt);
        user.password=encryptedPassword;
        user.forgotPasswordToken='';
        user.forgotPasswordTokenExpiry=undefined;
        const savedUser=await user.save();
        return NextResponse.json({
            message:'Password updated successfully',
            success:true,
            data:savedUser
        })
    } catch (error:any) {
        console.log(error.message);
        return NextResponse.json({
            error:error.message
        },{
            status:403
        })
    }
    
}