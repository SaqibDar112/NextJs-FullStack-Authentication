import ConnectDB from "@/dbConfig/dbConfig";
import { getDataFromToken } from "@/helpers/getDataFromToken";
import { NextResponse,NextRequest } from "next/server";
import {User} from '@/models/user.models';

ConnectDB();

export async function GET(request: NextRequest){
    try {
        const userId = await getDataFromToken(request);
        const user = await User.findOne({_id: userId}).select('-password');
        return NextResponse.json({message:"User found",data:user});

    } catch (error:any) {
        return NextResponse.json({status:400,error:error.message});
    }
}