import nodemailer from 'nodemailer';
import User from '@/models/userModel';
import bcrypt from 'bcryptjs';

export const sendEmail=async({email,emailType,userId}:any)=>{
    try {
        const hashedToken=await bcrypt.hash(userId.toString(),10);
        if(emailType==='verifyemail'){
            await User.findByIdAndUpdate(userId,{
                verifyToken:hashedToken,
                verifyTokenExpiry:Date.now()+3600000
            })
        }else if(emailType === 'changePassword'){
            await User.findByIdAndUpdate(userId,{
                forgotPasswordToken:hashedToken,
                forgotPasswordTokenExpiry:Date.now()+3600000
            })
        }
        const transporter = nodemailer.createTransport({
            host: "sandbox.smtp.mailtrap.io",
            port: 2525,
            auth: {
                user: process.env.SMTP_USER,
                pass: process.env.SMTP_PASS
            }
        })
        const mailOptions={
            from:'amanshaikh1289@gmail.com',
            to:email,
            subject:emailType==="verifyemail"?'verify your email':'reset your password',
            html: `<p>Click <a href="${process.env.domain}/${emailType}?token=${hashedToken}">here</a>
            to ${emailType === 'verifyemail' ? 'verify your email':'reset your password'}</p>`
        }
        const mailResponse=await transporter.sendMail(mailOptions);
        return mailResponse;
    } catch (error:any) {
        throw new Error(error.message);
    }
}