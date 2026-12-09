
import { useState } from 'react'
import { NavLink, Link } from 'react-router-dom'
import { Menu, X } from 'lucide-react'

function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  const token = localStorage.getItem('token')
  const role = localStorage.getItem('role')
  const user = JSON.parse(localStorage.getItem('user') || 'null')

  const isLoggedIn = Boolean(token)

  const dashboardPath =
    role === 'Admin' ? '/admin/dashboard' : '/student/dashboard'

  const navLinks = [
    {
      name: 'Home',
      path: '/',
    },
    {
      name: 'Events',
      path: '/events',
    },
    {
      name: 'Calendar',
      path: '/calendar',
    },
    {
      name: 'Submit Event',
      path: '/submit-event',
    },
    {
      name: 'About',
      path: '/about',
    },
  ]

  const getNavLinkClass = ({ isActive }) =>
    `text-sm font-medium transition-colors ${
      isActive
        ? 'text-blue-600'
        : 'text-gray-700 hover:text-blue-600'
    }`

  const closeMobileMenu = () => {
    setIsMenuOpen(false)
  }

  const getUserName = () => {
    if (typeof user === 'string') return user

    return user?.name || user?.fullName || 'My Dashboard'
  }

  return (
    <header className='sticky top-0 z-50 border-b border-gray-200 bg-white'>
      <nav className='mx-auto max-w-7xl px-6'>
        <div className='flex h-16 items-center justify-between'>
          {/* Logo */}
          <Link
            to='/'
            onClick={closeMobileMenu}
            className='text-2xl font-bold tracking-tight'
          >
            UniComp<span className='text-blue-600'>BD</span>
          </Link>

          {/* Desktop Navigation */}
          <div className='hidden items-center gap-8 md:flex'>
            {navLinks.map((link) => (
              <NavLink
                key={link.path}
                to={link.path}
                end={link.path === '/'}
                className={getNavLinkClass}
              >
                {link.name}
              </NavLink>
            ))}
          </div>

          {/* Desktop Authentication */}
          <div className='hidden items-center gap-3 md:flex'>
            {isLoggedIn ? (
              <Link
                to={dashboardPath}
                className='rounded-lg bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-blue-700'
              >
                {getUserName()}
              </Link>
            ) : (
              <NavLink
                to='/login'
                className='rounded-lg bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-blue-700'
              >
                Login
              </NavLink>
            )}
          </div>

          {/* Mobile Menu Button */}
          <button
            type='button'
            onClick={() => setIsMenuOpen((prev) => !prev)}
            className='rounded-lg p-2 text-gray-700 hover:bg-gray-100 md:hidden'
            aria-label={isMenuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={isMenuOpen}
          >
            {isMenuOpen ? (
              <X className='h-6 w-6' />
            ) : (
              <Menu className='h-6 w-6' />
            )}
          </button>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div className='border-t border-gray-100 py-4 md:hidden'>
            <div className='flex flex-col gap-1'>
              {navLinks.map((link) => (
                <NavLink
                  key={link.path}
                  to={link.path}
                  end={link.path === '/'}
                  onClick={closeMobileMenu}
                  className={({ isActive }) =>
                    `rounded-lg px-4 py-3 text-sm font-medium transition-colors ${
                      isActive
                        ? 'bg-blue-50 text-blue-600'
                        : 'text-gray-700 hover:bg-gray-50 hover:text-blue-600'
                    }`
                  }
                >
                  {link.name}
                </NavLink>
              ))}

              {isLoggedIn ? (
                <Link
                  to={dashboardPath}
                  onClick={closeMobileMenu}
                  className='mt-2 rounded-lg bg-blue-600 px-4 py-3 text-center text-sm font-semibold text-white hover:bg-blue-700'
                >
                  {getUserName()}
                </Link>
              ) : (
                <NavLink
                  to='/login'
                  onClick={closeMobileMenu}
                  className='mt-2 rounded-lg bg-blue-600 px-4 py-3 text-center text-sm font-semibold text-white hover:bg-blue-700'
                >
                  Login
                </NavLink>
              )}
            </div>
          </div>
        )}
      </nav>
    </header>
  )
}

export default Navbar
