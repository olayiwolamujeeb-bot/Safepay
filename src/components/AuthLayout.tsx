import type { ReactNode } from "react"

type AuthLayoutProps = {
  children: ReactNode
}

function AuthLayout({ children }: AuthLayoutProps) {
  return (
    <main className="relative flex min-h-screen items-center justify-center bg-white px-4 py-8 overflow-hidden">

      {/* Background Glow */}
      <div className="absolute inset-0">
        <div className="absolute -top-32 -left-32 h-96 w-96 rounded-full bg-blue-700 opacity-20 blur-3xl animate-pulse"></div>
        <div className="absolute -bottom-32 -right-32 h-96 w-96 rounded-full bg-blue-400 opacity-20 blur-3xl animate-pulse"></div>
      </div>

      {/* Children Slot */}
      <div className="relative z-10 w-full max-w-md">
        {children}
      </div>
    </main>
  )
}

export default AuthLayout
