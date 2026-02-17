import { useEffect, useState } from 'react'
import { AnimatePresence, motion, type Variants } from 'framer-motion'
import { useNavigate } from 'react-router-dom'
import AuthLayout from '../components/AuthLayout'
import LoginForm from '../components/Login'
import RegisterForm from '../components/Register'

const slideVariants: Variants = {
  hidden: (direction: number) => ({ x: direction > 0 ? 300 : -300, opacity: 0 }),
  visible: { x: 0, opacity: 1, transition: { duration: 0.5, ease: [0.42, 0, 0.58, 1] } },
  exit: (direction: number) => ({
    x: direction < 0 ? 300 : -300,
    opacity: 0,
    transition: { duration: 0.5, ease: [0.42, 0, 0.58, 1] },
  }),
}

function AuthPage() {
  const navigate = useNavigate()
  const [isLogin, setIsLogin] = useState(true)
  const [direction, setDirection] = useState(1)

  useEffect(() => {
    if (localStorage.getItem('safepay_auth') === 'true') {
      navigate('/dashboard', { replace: true })
    }
  }, [navigate])

  const toggleForm = () => {
    setDirection(isLogin ? 1 : -1)
    setIsLogin(!isLogin)
  }

  const handleLoginSuccess = () => {
    localStorage.setItem('safepay_auth', 'true')
    navigate('/dashboard', { replace: true })
  }

  const handleRegisterSuccess = () => {
    setDirection(-1)
    setIsLogin(true)
  }

  return (
    <AuthLayout>
      <AnimatePresence custom={direction} mode="wait">
        {isLogin ? (
          <motion.div key="login" custom={direction} variants={slideVariants} initial="hidden" animate="visible" exit="exit">
            <LoginForm switchToRegister={toggleForm} onLoginSuccess={handleLoginSuccess} />
          </motion.div>
        ) : (
          <motion.div key="register" custom={direction} variants={slideVariants} initial="hidden" animate="visible" exit="exit">
            <RegisterForm switchToLogin={toggleForm} onRegisterSuccess={handleRegisterSuccess} />
          </motion.div>
        )}
      </AnimatePresence>
    </AuthLayout>
  )
}

export default AuthPage
