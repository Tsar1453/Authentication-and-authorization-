import jwt from 'jsonwebtoken'
import { NextRequest, NextResponse } from 'next/server'

export const getDataFromToken=(request:NextRequest)=>{
    try {
        const encodedToken=request.cookies.get('token')?.value || '';
        const token:any= jwt.verify(encodedToken,process.env.TOKEN_SECRET!)
        return token.id;
    } catch (error:any) {
        throw new Error(error.message);
    }
}