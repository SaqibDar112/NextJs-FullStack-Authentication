import ConnectDB from "@/dbConfig/dbConfig";
import {User} from "@/models/user.models.js";
import { NextRequest,NextResponse } from "next/server";
import bcrypt from "bcryptjs";
import jwt from 'jsonwebtoken'

ConnectDB();


export async function POST(req: NextRequest){
    try {
        const reqBody = await req.json()
        const {email, password}= reqBody;
        console.log("Request Body : ",reqBody)

        const user = await User.findOne({email})

        if(!user){
            NextResponse.json({status:401,message:"User doesn't exist"});
        }

        const validPassword = await bcrypt.compare(password,user.password);

        if(!validPassword){
            return NextResponse.json({status:402,message:"username or password is not valid"});
        }

        //create token data 
        const tokenData = {
            id: user._id,
            username:user.username,
            email:user.email,
        }
        //create token
        const token = jwt.sign(tokenData, process.env.TOKEN_SECRET!, { expiresIn: "1d" })

        const response = NextResponse.json({
            message:"Login Successfully",
            success:true,
        })
        response.cookies.set('token', token, {
            httpOnly: true,
        });
        return response;


    } catch (error: any) {
        return NextResponse.json({error: error.message},{status:500})
    }
}