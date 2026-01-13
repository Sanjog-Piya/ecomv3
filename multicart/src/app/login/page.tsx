"use client"
import React, { useState } from "react"
import { AnimatePresence, motion } from "framer-motion"
import { TbPlayerTrackNext } from "react-icons/tb"
import { useRouter } from "next/navigation"
import { signIn, useSession } from "next-auth/react"

function Login() {
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [loading, setLoading] = useState(false)

  const router = useRouter()

  const session = useSession()
  console.log(session)

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    
    try {
   const result = await signIn("credentials", {
  email,
  password,
  redirect: false
})

if (result?.ok) {
  router.push("/")
} else {
  alert(result?.error)
}

    
    } catch (error) {
      console.log(error)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-black text-white">
      <AnimatePresence mode="wait">
        <motion.div
          className="shadow-md bg-[#000] p-6 rounded-md border border-white/10"
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 40 }}
          transition={{ duration: 0.5 }}
        >
          <h1 className="text-xl mb-4">Login To Your Account</h1>

          <form onSubmit={handleLogin} className="flex flex-col gap-4">
            <input
              placeholder="Enter email"
              onChange={(e) => setEmail(e.target.value)}
              value={email}
              type="email"
              className="bg-white/10 border border-white/30 px-3 py-2 rounded focus:ring-2 focus:ring-blue-500 outline-none"
              required
            />

            <input
              placeholder="Enter password"
              onChange={(e) => setPassword(e.target.value)}
              value={password}
              type="password"
              className="bg-white/10 border border-white/30 px-3 py-2 rounded focus:ring-2 focus:ring-blue-500 outline-none"
              required
            />

            <motion.button
              type="submit"
              disabled={loading}
              whileTap={{ scale: 0.95 }}
              className="flex items-center justify-center gap-2 bg-blue-600 py-2 rounded hover:bg-blue-700 transition disabled:opacity-50"
            >
              {loading ? "Logging in..." : "Submit"}
              <TbPlayerTrackNext />
            </motion.button>

            <p
              onClick={() => router.push("/register")}
              className="cursor-pointer text-sm text-blue-400 hover:underline text-center"
            >
              New user? Register
            </p>
          </form>
        </motion.div>
      </AnimatePresence>
    </div>
  )
}

export default Login
