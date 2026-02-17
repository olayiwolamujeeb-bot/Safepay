import type { ReactNode } from 'react'
import { Navigate, Outlet } from 'react-router-dom'

type ProtectedRouteProps = {
  children?: ReactNode
}

function ProtectedRoute({ children }: ProtectedRouteProps) {
  const isAuthenticated = localStorage.getItem('safepay_auth') === 'true'

  if (!isAuthenticated) {
    return <Navigate to="/auth" replace />
  }

  return children ? <>{children}</> : <Outlet />
}

export default ProtectedRoute