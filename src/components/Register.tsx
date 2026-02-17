import { useState } from 'react'
import type { ChangeEvent, FormEvent } from 'react'
import { motion } from 'framer-motion'
import {
  FaUser,
  FaEnvelope,
  FaLock,
  FaShieldAlt,
} from 'react-icons/fa'

interface Props {
  switchToLogin: () => void
  onRegisterSuccess?: () => void
}

interface RegisterFormData {
  firstName: string
  lastName: string
  email: string
  password: string
  confirmPassword: string
  reminder: boolean
}

function RegisterForm({ switchToLogin, onRegisterSuccess }: Props) {
  const [form, setForm] = useState<RegisterFormData>({
    firstName: '',
    lastName: '',
    email: '',
    password: '',
    confirmPassword: '',
    reminder: false,
  })

  const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
    const { name, value, type, checked } = e.target
    setForm((prev) => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value,
    }))
  }

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    if (form.password !== form.confirmPassword) {
      alert('Passwords do not match!')
      return
    }

    alert('Welcome to Safepay Community 🎉 Account created successfully.')
    onRegisterSuccess?.()
    switchToLogin()
  }

  return (
    <motion.div
      initial={{ opacity: 0, x: 50 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.5 }}
      className="w-full"
    >
      <motion.form
        onSubmit={handleSubmit}
        className="space-y-6 rounded-3xl border border-blue-200 bg-white/90 backdrop-blur-xl p-8 shadow-2xl"
      >
        {/* Logo & Brand */}
        <div className="text-center space-y-2">
          <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-blue-700 to-indigo-800 text-white shadow-lg">
            <FaShieldAlt size={24} />
          </div>
          <h1 className="text-xl font-bold text-blue-900">
            Safepay Community
          </h1>
          <p className="text-sm text-blue-500">
            Create your secure digital wallet
          </p>
        </div>

        {/* Form Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">

          {/* First Name */}
          <div className="flex items-center gap-3 rounded-xl border border-blue-200 bg-blue-50 px-3 py-3">
            <FaUser className="text-blue-600" />
            <input
              type="text"
              name="firstName"
              placeholder="First Name"
              value={form.firstName}
              onChange={handleChange}
              required
              className="w-full bg-transparent text-blue-900 outline-none placeholder-blue-400"
            />
          </div>

          {/* Last Name */}
          <div className="flex items-center gap-3 rounded-xl border border-blue-200 bg-blue-50 px-3 py-3">
            <FaUser className="text-blue-600" />
            <input
              type="text"
              name="lastName"
              placeholder="Last Name"
              value={form.lastName}
              onChange={handleChange}
              required
              className="w-full bg-transparent text-blue-900 outline-none placeholder-blue-400"
            />
          </div>

          {/* Email */}
          <div className="md:col-span-2 flex items-center gap-3 rounded-xl border border-blue-200 bg-blue-50 px-3 py-3">
            <FaEnvelope className="text-blue-600" />
            <input
              type="email"
              name="email"
              placeholder="Email Address"
              value={form.email}
              onChange={handleChange}
              required
              className="w-full bg-transparent text-blue-900 outline-none placeholder-blue-400"
            />
          </div>

          {/* Password */}
          <div className="flex items-center gap-3 rounded-xl border border-blue-200 bg-blue-50 px-3 py-3">
            <FaLock className="text-blue-600" />
            <input
              type="password"
              name="password"
              placeholder="Password"
              value={form.password}
              onChange={handleChange}
              required
              className="w-full bg-transparent text-blue-900 outline-none placeholder-blue-400"
            />
          </div>

          {/* Confirm Password */}
          <div className="flex items-center gap-3 rounded-xl border border-blue-200 bg-blue-50 px-3 py-3">
            <FaLock className="text-blue-600" />
            <input
              type="password"
              name="confirmPassword"
              placeholder="Confirm Password"
              value={form.confirmPassword}
              onChange={handleChange}
              required
              className="w-full bg-transparent text-blue-900 outline-none placeholder-blue-400"
            />
          </div>
        </div>

        {/* Remember Me */}
        <div className="flex items-center gap-2">
          <input
            type="checkbox"
            name="reminder"
            checked={form.reminder}
            onChange={handleChange}
            className="h-4 w-4 rounded border-blue-300 text-blue-700 focus:ring-blue-500"
          />
          <label className="text-sm text-blue-700 select-none">
            Remember me for next time
          </label>
        </div>

        {/* Submit Button */}
        <motion.button
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          type="submit"
          className="w-full rounded-xl bg-gradient-to-r from-blue-700 to-indigo-800 py-3 font-semibold text-white shadow-lg transition-all hover:shadow-xl"
        >
          Create Safepay Account
        </motion.button>

        {/* Switch to Login */}
        <p className="text-center text-sm text-blue-700">
          Already have an account?{' '}
          <button
            type="button"
            onClick={switchToLogin}
            className="font-bold hover:underline"
          >
            Login
          </button>
        </p>
      </motion.form>
    </motion.div>
  )
}

export default RegisterForm
