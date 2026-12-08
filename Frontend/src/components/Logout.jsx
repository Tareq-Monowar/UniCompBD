
import { LogOut } from 'lucide-react'
import { useNavigate } from 'react-router-dom'

function Logout() {
  const navigate = useNavigate()

  const handleLogout = () => {
    // Remove authentication data
    localStorage.removeItem('token')
    localStorage.removeItem('role')
    localStorage.removeItem('user')

    // Redirect to login page
    navigate('/login', { replace: true })
  }

  return (
    <button
      type="button"
      onClick={handleLogout}
      className="flex w-full items-center gap-3 rounded-lg px-4 py-2.5 text-sm text-red-600 transition hover:bg-red-50"
    >
      <LogOut className="h-4 w-4" />
      Sign Out
    </button>
  )
}

export default Logout
