import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import Logo from '../components/Logo'

const Login = () => {
  const navigate = useNavigate()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [role, setRole] = useState('member')

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault()
    // In real app, authenticate with backend
    const user = {
      email,
      role,
      name: email.split('@')[0],
    }
    localStorage.setItem('user', JSON.stringify(user))

    // Navigate based on role
    if (role === 'admin') {
      navigate('/app/admin/create-member')
    } else if (role === 'trainer') {
      navigate('/app/trainer/dashboard')
    } else if (role === 'diet') {
      navigate('/app/diet/dashboard')
    } else {
      navigate('/app/member/dashboard')
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center gradient-vibrant animate-gradient relative overflow-hidden">
      {/* Animated Background Pattern */}
      <div
        className="absolute inset-0 opacity-10"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='0.4'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`
        }}
      ></div>

      <div className="glass-white p-10 rounded-3xl shadow-2xl w-full max-w-md animate-scale-in relative z-10 border-2 border-white/30">
        {/* Logo Section */}
        <div className="flex flex-col items-center mb-8">
          <Logo size="lg" showTagline={true} className="mb-4" />
          <h2 className="text-2xl font-bold text-gray-800 mt-2">Welcome Back!</h2>
          <p className="text-gray-600 text-sm mt-1">Login to continue your fitness journey</p>
        </div>

        <form onSubmit={handleLogin} className="space-y-6">
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-3">
              Select Your Role
            </label>
            <div className="grid grid-cols-2 gap-3">
              {[
                { value: 'member', label: 'Member', icon: '💪' },
                { value: 'admin', label: 'Admin', icon: '👑' },
                { value: 'trainer', label: 'Trainer', icon: '🏋️' },
                { value: 'diet', label: 'Diet Expert', icon: '🥗' }
              ].map((r) => (
                <button
                  key={r.value}
                  type="button"
                  onClick={() => setRole(r.value)}
                  className={`p-3 rounded-xl border-2 transition-all duration-300 transform hover:scale-105 ${role === r.value
                    ? 'border-b2b-blue bg-b2b-blue/10 shadow-lg'
                    : 'border-gray-200 bg-white hover:border-b2b-blue/50'
                    }`}
                >
                  <div className="text-2xl mb-1">{r.icon}</div>
                  <div className={`text-sm font-semibold ${role === r.value ? 'text-b2b-blue-dark' : 'text-gray-700'}`}>
                    {r.label}
                  </div>
                </button>
              ))}
            </div>
          </div>

          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              Email Address
            </label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              className="input hover:shadow-md focus:shadow-lg"
              placeholder="your@email.com"
            />
          </div>

          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              Password
            </label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              className="input hover:shadow-md focus:shadow-lg"
              placeholder="••••••••"
            />
          </div>

          <button
            type="submit"
            className="btn btn-primary w-full text-lg py-4 shadow-xl hover:shadow-2xl"
          >
            <span>Login</span>
            <span className="text-xl">→</span>
          </button>

          <div className="text-center">
            <a href="/" className="text-sm text-b2b-blue hover:text-b2b-blue-dark transition-colors font-medium hover:underline">
              ← Back to Home
            </a>
          </div>
        </form>
      </div>
    </div>
  )
}

export default Login
