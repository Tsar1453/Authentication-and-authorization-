import { connect } from "@/dbconfig/dbconfig";
import { getDataFromToken } from "@/helper/getDataFromToken";
import User from "@/models/userModel";
import { NextRequest, NextResponse } from "next/server";
connect();
export async function POST(request:NextRequest){
    try {
        const requestBody=await request.json();
        const data=requestBody.email?requestBody.email:requestBody.username;
        console.log(data,'data');
        const user=await User.findOne({email:data}).select('-password');
        console.log(user)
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