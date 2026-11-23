import { NextRequest, NextResponse } from "next/server";

export async function GET(request:NextRequest) {
    try{
        
    }catch(err){
        if(err instanceof Error){
            return NextResponse.json({message:err.message},{status:500});
        }else{
            return NextResponse.json({message:err},{status:500});
        }
    }
}