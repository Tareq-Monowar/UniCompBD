import { useState } from 'react'
import { Link, useNavigate, useLocation } from 'react-router-dom'
import { X } from 'lucide-react'

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000'

function Login() {
  const navigate = useNavigate()
  const location = useLocation()

  const [role, setRole] = useState('Student')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [message, setMessage] = useState('')
  const [loading, setLoading] = useState(false)

  const onSubmitHandler = async (e) => {
    e.preventDefault()

    setMessage('')
    setLoading(true)

    try {
      const response = await fetch(`${API_URL}/api/auth/login`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          email: email.trim().toLowerCase(),
          password,
          role: role.toLowerCase()
        })
      })

      const data = await response.json()

      if (!response.ok) {
        throw new Error(data.message || 'Login failed')
      }

      // Save authentication data
      localStorage.setItem('token', data.token)
      localStorage.setItem('role', role)
      localStorage.setItem('user', JSON.stringify(data.user))

      // Redirect according to role
      if (data.user.role === 'student') {
        const requestedPath = location.state?.from

        navigate(
          requestedPath === '/student/submit-event'
            ? requestedPath
            : '/student/dashboard',
          { replace: true }
        )
      } else {
        navigate('/admin/dashboard', { replace: true })
      }

    } catch (error) {
      setMessage(error.message || 'Something went wrong')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="flex min-h-[calc(100vh-64px)] items-center justify-center bg-gray-50 px-4 py-12">
      <div className="relative w-full max-w-md rounded-2xl bg-white p-8 shadow-lg">

        {/* Close Button */}
        <button
          type="button"
          onClick={() => navigate('/')}
          className="absolute right-4 top-4 rounded-full p-2 text-gray-500 transition hover:bg-gray-100 hover:text-gray-800"
          aria-label="Close login"
        >
          <X className="h-5 w-5" />
        </button>

        {/* Heading */}
        <div className="mb-7 text-center">
          <h1 className="text-2xl font-bold text-gray-900">
            UniComp<span className="text-blue-600">BD</span>
          </h1>

          <p className="mt-2 text-sm text-gray-500">
            Login to your account
          </p>
        </div>

        {/* Role Selection */}
        <div className="mb-6 flex rounded-lg bg-gray-100 p-1">
          <button
            type="button"
            onClick={() => {
              setRole('Student')
              setMessage('')
            }}
            className={`w-1/2 rounded-md px-4 py-2 text-sm font-medium transition ${
              role === 'Student'
                ? 'bg-white text-blue-600 shadow-sm'
                : 'text-gray-600 hover:text-gray-900'
            }`}
          >
            Student
          </button>

          <button
            type="button"
            onClick={() => {
              setRole('Admin')
              setMessage('')
            }}
            className={`w-1/2 rounded-md px-4 py-2 text-sm font-medium transition ${
              role === 'Admin'
                ? 'bg-white text-green-600 shadow-sm'
                : 'text-gray-600 hover:text-gray-900'
            }`}
          >
            Admin
          </button>
        </div>

        <h2 className="mb-6 text-center text-xl font-semibold text-gray-900">
          {role} Login
        </h2>

        <form onSubmit={onSubmitHandler}>

          {/* Email */}
          <div className="mb-4">
            <label
              htmlFor="email"
              className="mb-2 block text-sm font-medium text-gray-700"
            >
              Email
            </label>

            <input
              id="email"
              type="email"
              placeholder="Enter your email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full rounded-lg border border-gray-300 px-4 py-2.5 text-sm outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
              required
            />
          </div>

          {/* Password */}
          <div className="mb-4">
            <label
              htmlFor="password"
              className="mb-2 block text-sm font-medium text-gray-700"
            >
              Password
            </label>

            <input
              id="password"
              type="password"
              placeholder="Enter your password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full rounded-lg border border-gray-300 px-4 py-2.5 text-sm outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
              required
            />
          </div>

          {/* Error Message */}
          {message && (
            <p
              role="alert"
              className="mb-4 rounded-lg bg-red-50 px-3 py-2 text-sm text-red-600"
            >
              {message}
            </p>
          )}

          {/* Login Button */}
          <button
            type="submit"
            disabled={loading}
            className="w-full rounded-lg bg-blue-600 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-60"
          >
            {loading ? 'Logging in...' : 'Login'}
          </button>

          {/* Signup */}
          <p className="mt-5 text-center text-sm text-gray-600">
            Not registered?{' '}
            <Link
              to="/signup"
              className="font-medium text-blue-600 hover:underline"
            >
              Sign up
            </Link>
          </p>

        </form>
      </div>
    </div>
  )
}

export default Login