import NextAuth from "next-auth"
import Credentials from "next-auth/providers/credentials"
import connectDb from "./lib/connectDB"
import bcrypt from "bcryptjs"
import User from "./models/user.model"
import { NextResponse } from "next/server"
 
export const { handlers, signIn, signOut, auth } = NextAuth({
  providers: [
     Credentials({
      // You can specify which fields should be submitted, by adding keys to the `credentials` object.
      // e.g. domain, username, password, 2FA token, etc.
      credentials: {
        email: {label: "Email", type: "email"},
        password: {label: "Password", type: "password"},
      },
      async authorize({credentials, request}){
        await connectDb()
     const email = credentials.email as string
const password = credentials.password as string


        const user = await User.findOne({email})

        if(!user){
            throw new Error("User not found!")
        }
        const isMatchedUser = await bcrypt.compare(password,user.password)
        if(!isMatchedUser){
            throw new Error("Incorrect Password")
        }
       return {
        id: user._id.toString(),
        email: user.email,
        role: user.role,
        name: user.name
       }


      }
    }),
  ],
  callbacks:{
    jwt({token,user}){
        if(user){
            token.id=user.id,
            token.email=user.email,
            token.name= user.name,
            token.role=user.role
        }

    return token
    },

      session({session,token}){
    if(session.user){
        session.user.id = token.id as string,
        session.user.name = token.name as string,
        session.user.email = token.email as string,
        session.user.role = token.role as string
    }
    return session
    
  }
  },

pages:{
    signIn: "/login",
    error:"/login"
},
session:{
    strategy:"jwt",    
    maxAge: 10 * 24 * 60 * 60 * 1000
},
secret: process.env.AUTH_SECRET

})