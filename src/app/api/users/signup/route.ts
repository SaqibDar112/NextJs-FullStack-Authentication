import ConnectDB from "@/dbConfig/dbConfig";
import {User} from "@/models/user.models.js";
import { NextRequest,NextResponse } from "next/server";
import bcrypt from "bcryptjs";
import { sendMail } from "@/helpers/mailer";

ConnectDB()


export async function POST(request: NextRequest){
    try {
        const reqBody = await request.json();
        const {username, email, password} = reqBody;
        console.log(reqBody);

        // check user already exists
        const user = await User.findOne({email})
        if(user){
            return NextResponse.json({status:400,message: "User already Exists"});
        }

        //hash password
        const salt = await bcrypt.genSalt(10);
        const hashedPassword = await bcrypt.hash(password,salt);

        const newUser = new User ({
            username,
            email,
            password:hashedPassword,
        })

        const savedUser = await newUser.save();
        console.log(savedUser);

        //send verification email
        await sendMail({email,emailType:"VERIFY",userId: savedUser._id});
        
        return NextResponse.json({status:201,message: "User created Successfully"})
        
    } catch (error:any) {
        return NextResponse.json({error: error.message},
            {status:500}
        )
    }
}