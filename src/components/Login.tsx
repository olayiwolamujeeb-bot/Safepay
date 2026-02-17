import { useState } from 'react'
import type { FormEvent } from 'react'
import { motion } from 'framer-motion'
import { FaEnvelope, FaLock, FaShieldAlt } from 'react-icons/fa'

interface Props {
  switchToRegister: () => void
  onLoginSuccess: () => void
}

function LoginForm({ switchToRegister, onLoginSuccess }: Props) {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    onLoginSuccess()
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-gradient-to-br from-blue-50 via-white to-blue-100 p-6">

      <motion.form
        onSubmit={handleSubmit}
        initial={{ opacity: 0, x: -40 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.5 }}
        className="w-full max-w-md space-y-6 rounded-3xl border border-blue-200 bg-white p-8 shadow-2xl"
      >
        {/* LOGO + BRAND */}
        <div className="text-center space-y-3">
          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-blue-700 to-indigo-800 text-white shadow-lg">
            <FaShieldAlt className="text-2xl" />
          </div>

          <h1 className="text-2xl font-bold text-blue-900 tracking-wide">
            Safepay Community
          </h1>

          <p className="text-sm text-blue-500">
            Secure • Trusted • Connected
          </p>
        </div>

        {/* EMAIL */}
        <div className="flex items-center gap-3 rounded-xl border border-blue-200 bg-blue-50 px-3 py-3">
          <FaEnvelope className="text-blue-600" />
          <input
            type="email"
            placeholder="Email Address"
            className="w-full bg-transparent text-blue-900 outline-none placeholder-blue-400"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
        </div>

        {/* PASSWORD */}
        <div className="flex items-center gap-3 rounded-xl border border-blue-200 bg-blue-50 px-3 py-3">
          <FaLock className="text-blue-600" />
          <input
            type="password"
            placeholder="Password"
            className="w-full bg-transparent text-blue-900 outline-none placeholder-blue-400"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
        </div>

        {/* LOGIN BUTTON */}
        <motion.button
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.97 }}
          className="w-full rounded-xl bg-gradient-to-r from-blue-700 to-indigo-800 py-3 font-semibold text-white shadow-lg transition-all hover:shadow-xl"
        >
          Sign In to Safepay
        </motion.button>

        {/* FOOTER */}
        <p className="text-center text-sm text-blue-700">
          Don't have an account?{' '}
          <button
            type="button"
            onClick={switchToRegister}
            className="font-bold hover:underline"
          >
            Create Account
          </button>
        </p>

        <p className="text-center text-xs text-blue-400 mt-2">
          End-to-End Encrypted Access
        </p>
      </motion.form>
    </div>
  )
}

export default LoginForm
