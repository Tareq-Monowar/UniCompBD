import { useEffect, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { X } from 'lucide-react'

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000'

function Signup() {
  const navigate = useNavigate()

  const [name, setName] = useState('')
  const [university, setUniversity] = useState('')
  const [department, setDepartment] = useState('')
  const [universities, setUniversities] = useState([])
  const [universitiesLoading, setUniversitiesLoading] = useState(true)

  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')

  const [message, setMessage] = useState('')
  const [messageType, setMessageType] = useState('error')
  const [loading, setLoading] = useState(false)

  // Load universities from PostgreSQL through API
  useEffect(() => {
    const fetchUniversities = async () => {
      try {
        const response = await fetch(`${API_URL}/api/universities`)
        const data = await response.json()

        if (!response.ok) {
          throw new Error(data.message || 'Failed to load universities')
        }

        setUniversities(data.universities || [])
      } catch (error) {
        setMessage(error.message || 'Unable to load universities')
        setMessageType('error')
      } finally {
        setUniversitiesLoading(false)
      }
    }

    fetchUniversities()
  }, [])

  const selectedUniversity = universities.find(
    (item) => String(item.id) === university
  )

  const onSubmitHandler = async (e) => {
    e.preventDefault()

    setMessage('')
    setMessageType('error')

    if (
      !name.trim() ||
      !university ||
      !department.trim() ||
      !email.trim() ||
      !password ||
      !confirmPassword
    ) {
      setMessage('Please fill in all required fields.')
      return
    }

    if (password !== confirmPassword) {
      setMessage('Passwords do not match.')
      return
    }

    if (password.length < 8) {
      setMessage('Password must be at least 8 characters long.')
      return
    }

    if (!selectedUniversity) {
      setMessage('Please select a valid university.')
      return
    }

    // Frontend email domain validation
    const emailDomain = email.trim().toLowerCase().split('@')[1]

    if (
      !emailDomain ||
      emailDomain !== selectedUniversity.email_domain.toLowerCase()
    ) {
      setMessage(
        `Please use a valid ${selectedUniversity.short_name || selectedUniversity.name} university email.`
      )
      return
    }

    setLoading(true)

    try {
      const response = await fetch(`${API_URL}/api/auth/register`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          name: name.trim(),
          email: email.trim().toLowerCase(),
          password,
          confirmPassword,
          uni_id: university,
          department: department.trim()
        })
      })

      const data = await response.json()

      if (!response.ok) {
        throw new Error(data.message || 'Registration failed')
      }

      setMessageType('success')
      setMessage('Account created successfully! You can now login.')

      // Clear form after successful registration
      setName('')
      setUniversity('')
      setDepartment('')
      setEmail('')
      setPassword('')
      setConfirmPassword('')

    } catch (error) {
      setMessageType('error')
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
          aria-label="Close signup"
        >
          <X className="h-5 w-5" />
        </button>

        {/* Heading */}
        <div className="mb-7 text-center">
          <h1 className="text-2xl font-bold text-gray-900">
            UniComp<span className="text-blue-600">BD</span>
          </h1>

          <p className="mt-2 text-sm text-gray-500">
            Create your student account
          </p>
        </div>

        <h2 className="mb-6 text-center text-xl font-semibold text-gray-900">
          Student Signup
        </h2>

        <form onSubmit={onSubmitHandler}>

          {/* Full Name */}
          <div className="mb-4">
            <label
              htmlFor="name"
              className="mb-2 block text-sm font-medium text-gray-700"
            >
              Full Name
            </label>

            <input
              id="name"
              type="text"
              placeholder="Enter your full name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full rounded-lg border border-gray-300 px-4 py-2.5 text-sm outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
              required
            />
          </div>

          {/* University */}
          <div className="mb-4">
            <label
              htmlFor="university"
              className="mb-2 block text-sm font-medium text-gray-700"
            >
              University Name
            </label>

            <select
              id="university"
              value={university}
              onChange={(e) => {
                setUniversity(e.target.value)
                setEmail('')
              }}
              className="w-full rounded-lg border border-gray-300 bg-white px-4 py-2.5 text-sm outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
              required
              disabled={universitiesLoading}
            >
              <option value="">
                {universitiesLoading
                  ? 'Loading universities...'
                  : 'Select your university'}
              </option>

              {universities.map((item) => (
                <option key={item.id} value={String(item.id)}>
                  {item.name}
                </option>
              ))}
            </select>

            {!universitiesLoading && universities.length === 0 && (
              <p className="mt-2 text-xs text-red-500">
                No universities available. Please contact the administrator.
              </p>
            )}
          </div>

          {/* Department Name */}
          <div className="mb-4">
            <label
              htmlFor="department"
              className="mb-2 block text-sm font-medium text-gray-700"
            >
              Department Name
            </label>

            <input
              id="department"
              type="text"
              placeholder="Enter your department name"
              value={department}
              onChange={(e) => setDepartment(e.target.value)}
              className="w-full rounded-lg border border-gray-300 px-4 py-2.5 text-sm outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
              required
            />
          </div>

          {/* University Email */}
          <div className="mb-4">
            <label
              htmlFor="signup-email"
              className="mb-2 block text-sm font-medium text-gray-700"
            >
              University Email
            </label>

            <input
              id="signup-email"
              type="email"
              placeholder={
                selectedUniversity
                  ? `example@${selectedUniversity.email_domain}`
                  : 'example@student.university.edu'
              }
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full rounded-lg border border-gray-300 px-4 py-2.5 text-sm outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
              required
            />

            {selectedUniversity && (
              <p className="mt-2 text-xs text-gray-500">
                Accepted domain: {selectedUniversity.email_domain}
              </p>
            )}
          </div>

          {/* Password */}
          <div className="mb-4">
            <label
              htmlFor="signup-password"
              className="mb-2 block text-sm font-medium text-gray-700"
            >
              Password
            </label>

            <input
              id="signup-password"
              type="password"
              placeholder="Create a password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              minLength={8}
              className="w-full rounded-lg border border-gray-300 px-4 py-2.5 text-sm outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
              required
            />
          </div>

          {/* Confirm Password */}
          <div className="mb-5">
            <label
              htmlFor="confirm-password"
              className="mb-2 block text-sm font-medium text-gray-700"
            >
              Confirm Password
            </label>

            <input
              id="confirm-password"
              type="password"
              placeholder="Confirm your password"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              minLength={8}
              className="w-full rounded-lg border border-gray-300 px-4 py-2.5 text-sm outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
              required
            />
          </div>

          {/* Message */}
          {message && (
            <p
              role="alert"
              className={`mb-4 rounded-lg px-3 py-2 text-sm ${
                messageType === 'success'
                  ? 'bg-green-50 text-green-700'
                  : 'bg-red-50 text-red-600'
              }`}
            >
              {message}
            </p>
          )}

          {/* Signup Button */}
          <button
            type="submit"
            disabled={loading || universitiesLoading || universities.length === 0}
            className="w-full rounded-lg bg-blue-600 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-60"
          >
            {loading ? 'Creating Account...' : 'Create Account'}
          </button>

          {/* Login */}
          <p className="mt-5 text-center text-sm text-gray-600">
            Already have an account?{' '}
            <Link
              to="/login"
              className="font-medium text-blue-600 hover:underline"
            >
              Login
            </Link>
          </p>

        </form>
      </div>
    </div>
  )
}

export default Signup