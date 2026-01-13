import connectDb from "@/lib/connectDB";
import User from "@/models/user.model";
import bcrypt from "bcryptjs";
import { connect } from "http2";
import { NextRequest, NextResponse } from "next/server";

export async function POST(req: NextRequest) {
    try {
        await connectDb()
        const { name, email, password } = await req.json()

        const existingUser = await User.findOne({ email })

        if (existingUser) {
            return NextResponse.json({
                message: "User already exist"
            }, { status: 400 })
        }
        if (password.length < 6) {
            return NextResponse.json({
                message: "Password should be atleast 6 characters"
            }, { status: 400 })
        }

        const hashedPassword = await bcrypt.hash(password, 10)
        const user = await User.create({
            name,
            email,
            password: hashedPassword
        })
        return NextResponse.json({
            user
        }, { status: 201 })
    }
    catch (err) {
           return NextResponse.json({
            message: `Registration error ${err}`
        }, { status: 500 })
    }


}