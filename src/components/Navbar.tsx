import { NavLink, useNavigate } from 'react-router-dom'

const navItems = [
  { label: 'Dashboard', to: '/dashboard' },
  { label: 'Send Money', to: '/send-money' },
  { label: 'Marketplace', to: '/marketplace' },
  { label: 'Messages', to: '/messages' },
  { label: 'Post Item', to: '/post-item' },
  { label: 'Transactions', to: '/transactions' },
]

function Navbar() {
  const navigate = useNavigate()

  const handleLogout = () => {
    localStorage.removeItem('safepay_auth')
    navigate('/auth', { replace: true })
  }

  return (
    <header className="sticky top-0 z-20 border-b border-slate-200 bg-white/90 backdrop-blur">
      <div className="mx-auto flex w-full max-w-6xl flex-wrap items-center justify-between gap-3 px-4 py-3 sm:px-6">
        <p className="font-display text-xl text-safepay-900">SafePay Community+</p>

        <nav className="flex flex-wrap items-center gap-2 text-sm">
          {navItems.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              className={({ isActive }) =>
                `rounded-full px-3 py-1.5 ${
                  isActive ? 'bg-safepay-900 text-white' : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                }`
              }
            >
              {item.label}
            </NavLink>
          ))}
        </nav>

        <button
          type="button"
          onClick={handleLogout}
          className="rounded-full bg-red-50 px-3 py-1.5 text-sm font-medium text-red-700 hover:bg-red-100"
        >
          Logout
        </button>
      </div>
    </header>
  )
}

export default Navbar
