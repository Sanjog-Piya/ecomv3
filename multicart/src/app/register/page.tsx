"use client"
import React, { useState } from 'react'
import {AnimatePresence, motion} from 'framer-motion'
import { TbPlayerTrackNext } from 'react-icons/tb'
import { useRouter } from 'next/navigation'
import axios from 'axios'

function Register() {

    const [step,setStep] = useState<1 | 2>(1)
    const [name,setName] = useState("")
    const [email,setEmail] = useState("")
    const [password,setPassword] = useState("")
    const router = useRouter()

    const[loading,setLoading] = useState(false)

    const handleRegister = async (e:React.FormEvent) => {
        e.preventDefault()
        setLoading(true)
        try{
            const result = await axios.post("/api/auth/register", {name,email,password})
            console.log(result.data)
            setLoading(false) 
            setEmail("")
            setName("")
            setPassword("")
            router.push("/login")
        }
        catch(error){
console.log(error)
setLoading(false)
        }
    }

  return (
    <div className='min-h-screen flex items-center justify-center bg-[#000] text-white '>
        <AnimatePresence mode='wait'>
  {/* for step1 */}
      {step == 1 &&
        <motion.div className='shadow-md bg-[#000] p-5' initial = {{opacity:0, y:40}} animate={{opacity:1, y:0}} exit={{opacity:0,y:40}} transition={{duration:0.5}}>
            <p>Please register</p>

<motion.button onClick={() => setStep(2)}>Next <TbPlayerTrackNext color='#fff'/></motion.button>

        </motion.div>
       }
       {/* for step2 */}
       {step == 2 &&
        <motion.div className='shadow-md bg-[#000] p-5' initial = {{opacity:0, y:40}} animate={{opacity:1, y:0}} exit={{opacity:0,y:40}} transition={{duration:0.5}}>
            <h1>Create Your Account</h1>
            <form onSubmit={handleRegister} className='flex flex-col gap-4'>
                <input placeholder='Enter full name' onChange={(e)=>setName(e.target.value)} value={name} type="text" className='bg-white/10 border border-white/30 focus:ring-2' required/>
                                <input placeholder='Enter email' onChange={(e)=>setEmail(e.target.value)} value={email} type="email" className='bg-white/10 border border-white/30 focus:ring-2' required/>

                <input placeholder='Enter password' onChange={(e)=>setPassword(e.target.value)} value={password} type="password" className='bg-white/10 border border-white/30 focus:ring-2' required/>
<motion.button type='submit'>Submit <TbPlayerTrackNext color='#fff'/></motion.button>

<p onClick={() => router.push("/login")}>Existing user? Login</p>

            </form>
        </motion.div>
       }
        </AnimatePresence>
    
    </div>
  )
}

export default Register
