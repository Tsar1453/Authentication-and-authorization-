import { connect } from "@/dbconfig/dbconfig";
import User from "@/models/userModel";
import { NextRequest, NextResponse } from "next/server";

connect();

export async function POST(request:NextRequest){
    try {
        const requestBody=await request.json();
        const {token}=requestBody;
        const user=await User.findOne({
            verifyToken:token,
            verifyTokenExpiry:{$gt:Date.now()}
        })
        if(!user){
            return NextResponse.json({
                error:'Invalid token'
            },{
                status:404
            })
        }
        user.isVerified=true;
        user.verifyToken=undefined;
        user.verifyTokenExpiry=undefined;
        await user.save();
        return NextResponse.json({
            message:'Email verified',
            success:true
        })
    } catch (error:any) {
        throw NextResponse.json({
            error:error.message
        },{
            status:500
        })
    }
}