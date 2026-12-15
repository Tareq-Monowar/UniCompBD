
import { useEffect, useState } from 'react'
import {
  NavLink,
  Outlet,
  useNavigate,
  useLocation,
} from 'react-router-dom'

import {
  LayoutDashboard,
  CalendarDays,
  PlusCircle,
  UserRound,
  GraduationCap,
  Menu,
  X,
  Bell,
  Settings,
  LogOut,
} from 'lucide-react'

const API_URL = import.meta.env.VITE_API_URL

function getStoredUser() {
  try {
    return JSON.parse(localStorage.getItem('user')) || {}
  } catch {
    return {}
  }
}

function getInitials(name = 'Student') {
  return name
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase())
    .join('')
}

function StudentLayout() {
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const [user, setUser] = useState(getStoredUser)
  const [unreadCount, setUnreadCount] = useState(0)

  const navigate = useNavigate()
  const location = useLocation()

  // Fetch unread notification count
  useEffect(() => {
    const fetchUnreadCount = async () => {
      const token = localStorage.getItem('token')

      if (!token) {
        setUnreadCount(0)
        return
      }

      try {
        const response = await fetch(
          `${API_URL}/api/notifications/unread-count`,
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          }
        )

        const data = await response.json()

        if (!response.ok || !data.success) {
          throw new Error(
            data.message || 'Failed to fetch unread count.'
          )
        }

        const count =
          data.unreadCount ??
          data.data?.unreadCount ??
          0

        setUnreadCount(Number(count) || 0)
      } catch (error) {
        console.error('Failed to fetch unread count:', error)
      }
    }

    fetchUnreadCount()

    // Listen for notification read updates
    window.addEventListener(
      'notifications:updated',
      fetchUnreadCount
    )

    return () => {
      window.removeEventListener(
        'notifications:updated',
        fetchUnreadCount
      )
    }
  }, [location.pathname])

  // Fetch latest logged-in user information
  useEffect(() => {
    const token = localStorage.getItem('token')

    if (!token) return

    const fetchCurrentUser = async () => {
      try {
        const response = await fetch(`${API_URL}/api/auth/me`, {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        })

        const data = await response.json()

        if (!response.ok || !data.success) return

        const currentUser = data.user || data.data?.user

        if (currentUser) {
          setUser(currentUser)
          localStorage.setItem('user', JSON.stringify(currentUser))
        }
      } catch (error) {
        console.error('Failed to fetch student profile:', error)
      }
    }

    fetchCurrentUser()
  }, [])

  const handleLogout = () => {
    localStorage.removeItem('token')
    localStorage.removeItem('role')
    localStorage.removeItem('user')

    setUnreadCount(0)
    setSidebarOpen(false)

    navigate('/login', { replace: true })
  }

  const studentName = user?.name || 'Student Name'

  const navItems = [
    {
      name: 'Dashboard',
      path: '/student/dashboard',
      icon: LayoutDashboard,
    },
    {
      name: 'Browse Events',
      path: '/student/events',
      icon: CalendarDays,
    },
    {
      name: 'My Events',
      path: '/student/my-events',
      icon: CalendarDays,
    },
    {
      name: 'Submit Event',
      path: '/student/submit-event',
      icon: PlusCircle,
    },
    {
      name: 'Notification Settings',
      path: '/student/notifications-settings',
      icon: Settings,
    },
    {
      name: 'Notifications',
      path: '/student/notifications',
      icon: Bell,
      notification: true,
    },
    {
      name: 'My Profile',
      path: '/student/profile',
      icon: UserRound,
    },
  ]

  return (
    <div className='flex min-h-screen bg-gray-50'>

      {/* Mobile Overlay */}
      {sidebarOpen && (
        <div
          className='fixed inset-0 z-40 bg-black/40 lg:hidden'
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Sidebar */}
      <aside
        className={`fixed inset-y-0 left-0 z-50 flex w-64 flex-col border-r border-gray-200 bg-white transition-transform duration-300 lg:static lg:translate-x-0 ${
          sidebarOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        {/* Logo */}
        <div className='flex h-20 shrink-0 items-center justify-between border-b px-6'>
          <div className='flex items-center gap-2'>
            <GraduationCap className='h-8 w-8 text-blue-600' />

            <span className='text-xl font-bold text-gray-900'>
              UniComp<span className='text-blue-600'>BD</span>
            </span>
          </div>

          <button
            type='button'
            onClick={() => setSidebarOpen(false)}
            className='rounded-lg p-2 hover:bg-gray-100 lg:hidden'
            aria-label='Close sidebar'
          >
            <X className='h-5 w-5' />
          </button>
        </div>

        {/* Navigation */}
        <nav className='flex-1 space-y-2 overflow-y-auto p-4'>
          <p className='mb-4 px-3 text-xs font-semibold uppercase tracking-wider text-gray-400'>
            Student Panel
          </p>

          {navItems.map((item) => {
            const Icon = item.icon

            return (
              <NavLink
                key={item.path}
                to={item.path}
                end={item.path !== '/student/events'}
                onClick={() => setSidebarOpen(false)}
                className={({ isActive }) =>
                  `flex items-center justify-between gap-3 rounded-lg px-4 py-3 text-sm font-medium transition ${
                    isActive
                      ? 'bg-blue-50 text-blue-600'
                      : 'text-gray-600 hover:bg-gray-100 hover:text-gray-900'
                  }`
                }
              >
                <span className='flex min-w-0 items-center gap-3'>
                  <Icon className='h-5 w-5 shrink-0' />
                  {item.name}
                </span>

                {item.notification && unreadCount > 0 && (
                  <span className='flex h-5 min-w-5 items-center justify-center rounded-full bg-red-500 px-1.5 text-xs font-semibold text-white'>
                    {unreadCount > 99 ? '99+' : unreadCount}
                  </span>
                )}
              </NavLink>
            )
          })}
        </nav>

        {/* Logout */}
        <div className='border-t border-gray-200 p-4'>
          <button
            type='button'
            onClick={handleLogout}
            className='flex w-full items-center gap-3 rounded-lg px-4 py-3 text-sm font-medium text-red-600 transition hover:bg-red-50'
          >
            <LogOut className='h-5 w-5' />
            Logout
          </button>
        </div>
      </aside>

      {/* Main Area */}
      <div className='min-w-0 flex-1'>

        {/* Topbar */}
        <header className='sticky top-0 z-30 flex h-20 items-center justify-between border-b border-gray-200 bg-white px-4 sm:px-6 lg:px-8'>
          <div className='flex items-center gap-3'>
            <button
              type='button'
              onClick={() => setSidebarOpen(true)}
              className='rounded-lg p-2 hover:bg-gray-100 lg:hidden'
              aria-label='Open sidebar'
            >
              <Menu className='h-6 w-6' />
            </button>

            <div>
              <h1 className='text-lg font-bold text-gray-900'>
                Student Panel
              </h1>

              <p className='hidden text-xs text-gray-500 sm:block'>
                Manage your university events
              </p>
            </div>
          </div>

          {/* Student Information */}
          <div className='flex items-center gap-4'>

            {/* Notification Bell */}
            <NavLink
              to='/student/notifications'
              aria-label={`Notifications, ${unreadCount} unread`}
              className='relative rounded-full p-2 text-gray-600 transition hover:bg-gray-100 hover:text-blue-600'
            >
              <Bell className='h-6 w-6' />

              {unreadCount > 0 && (
                <span className='absolute -right-1 -top-1 flex h-5 min-w-5 items-center justify-center rounded-full bg-red-500 px-1 text-xs font-semibold text-white'>
                  {unreadCount > 99 ? '99+' : unreadCount}
                </span>
              )}
            </NavLink>

            <div className='hidden text-right sm:block'>
              <p className='text-sm font-semibold text-gray-800'>
                {studentName}
              </p>

              <p className='text-xs text-gray-500'>
                Student
              </p>
            </div>

            <div className='flex h-10 w-10 items-center justify-center rounded-full bg-blue-100 font-bold text-blue-600'>
              {getInitials(studentName)}
            </div>
          </div>
        </header>

        {/* Page Content */}
        <main className='p-4 sm:p-6 lg:p-8'>
          <Outlet />
        </main>

      </div>
    </div>
  )
}

export default StudentLayout
