import { Outlet, useNavigate } from 'react-router-dom'
import { useState, useEffect } from 'react'
import Logo from './Logo'

const Layout = () => {
  const navigate = useNavigate()
  const [user, setUser] = useState<{ role: string; name: string } | null>(null)

  useEffect(() => {
    // Get user from localStorage (in real app, use proper auth)
    const userData = localStorage.getItem('user')
    if (userData) {
      setUser(JSON.parse(userData))
    } else {
      navigate('/login')
    }
  }, [navigate])

  const handleLogout = () => {
    localStorage.removeItem('user')
    navigate('/')
  }

  const getRoleBadge = (role: string) => {
    const badges = {
      member: { icon: '💪', color: 'badge-blue', label: 'Member' },
      admin: { icon: '👑', color: 'badge-magenta', label: 'Admin' },
      trainer: { icon: '🏋️', color: 'badge-orange', label: 'Trainer' },
      diet: { icon: '🥗', color: 'badge-green', label: 'Diet Expert' }
    }
    return badges[role as keyof typeof badges] || badges.member
  }

  if (!user) return null

  const roleBadge = getRoleBadge(user.role)

  return (
    <div className="min-h-screen" style={{ background: 'var(--b2b-gray-50)' }}>
      <nav className="glass-white shadow-lg border-b-2 border-b2b-blue/20 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-20">
            <div className="flex items-center">
              <Logo size="md" />
            </div>
            <div className="flex items-center space-x-6">
              <div className="flex items-center gap-3">
                <span className={`badge ${roleBadge.color}`}>
                  <span>{roleBadge.icon}</span>
                  <span>{roleBadge.label}</span>
                </span>
                <span className="text-gray-700 font-medium">
                  {user.name}
                </span>
              </div>
              <button
                onClick={handleLogout}
                className="btn btn-outline px-6 py-2 text-sm hover:shadow-lg"
              >
                Logout
              </button>
            </div>
          </div>
        </div>
      </nav>
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 animate-fade-in">
        <Outlet />
      </main>
    </div>
  )
}

export default Layout

