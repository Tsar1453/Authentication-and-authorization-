import { connect } from "@/dbconfig/dbconfig";
import { sendEmail } from "@/helper/mailer";
import User from "@/models/userModel";
import { NextRequest, NextResponse } from "next/server";
connect();
export async function POST(request:NextRequest){
    try {
        const requestBody=await request.json();
        const data=requestBody.email.length>0?
                                {email:requestBody.email}:
                                    {username:requestBody.username};
        const user=await User.findOne(data).select('-password');
        if(!user){
            throw new Error('User not found!');
        }
        const response=await sendEmail({email:user.email,emailType:'changePassword',userId:user._id});
        return NextResponse.json({
            message:'successfully retrived user credentials from request',
            success:true
        })
    } catch (error:any) {
        return NextResponse.json({
            error:error.message
        },{
            status:404
        })
    }
}