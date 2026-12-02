import { LogOut } from 'lucide-react'

function Logout() {

  const handleLogout = () => {
    // Authentication will be added later

    console.log('User logged out')

    // Later:
    // localStorage.removeItem('token')
    // navigate('/')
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