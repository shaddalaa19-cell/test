import { Users } from "lucide-react";
import { NextRequest, NextResponse } from "next/server"

const user =[
        {
        id:1,
        name:'shahd alaa',
        email:'shahd@gmail.com'
        },
    ]
export async function GET() {
  

    return NextResponse.json(Users);
}

import React from 'react'

export async function  POST(req:NextRequest) {
    const body = await req.json();
    Users.push.(body);
    return NextResponse.json({
        Message:'user added successfully',
        Users
    });
}
