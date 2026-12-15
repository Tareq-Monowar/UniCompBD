
import { Link } from 'react-router-dom'
import { CalendarDays, Mail } from 'lucide-react'

function Footer() {
  return (
    <footer className='border-t border-gray-200 bg-gray-50'>
      <div className='mx-auto max-w-7xl px-6 py-10'>

        <div className='grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3'>

          {/* Brand */}
          <div>
            <Link to='/' className='mb-3 flex items-center gap-2'>
              <CalendarDays className='text-blue-600' size={24} />
              <span className='text-xl font-bold text-gray-900'>
                UniCompBD
              </span>
            </Link>

            <p className='max-w-xs text-sm leading-6 text-gray-600'>
              Discover university events, contests, hackathons,
              workshops, and opportunities across Bangladesh.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className='mb-4 font-semibold text-gray-900'>
              Quick Links
            </h3>

            <ul className='space-y-2 text-sm text-gray-600'>
              <li>
                <Link to='/' className='hover:text-blue-600'>
                  Home
                </Link>
              </li>
              <li>
                <Link to='/events' className='hover:text-blue-600'>
                  Events
                </Link>
              </li>
              <li>
                <Link to='/about' className='hover:text-blue-600'>
                  About
                </Link>
              </li>
              <li>
                <Link to='/submit-event' className='hover:text-blue-600'>
                  Submit Event
                </Link>
              </li>
            </ul>
          </div>

          {/* Connect */}
          <div>
            <h3 className='mb-4 font-semibold text-gray-900'>
              Connect With Us
            </h3>

            <div className='space-y-3 text-sm text-gray-600'>
              <a
                href='mailto:unicompbd@gmail.com'
                className='flex items-center gap-2 hover:text-blue-600'
              >
                <Mail size={17} />
                unicompbd@gmail.com
              </a>

              <a
                href='https://github.com/'
                target='_blank'
                rel='noreferrer'
                className='block hover:text-blue-600'
              >
                GitHub
              </a>

              <a
                href='https://www.linkedin.com/'
                target='_blank'
                rel='noreferrer'
                className='block hover:text-blue-600'
              >
                LinkedIn
              </a>
            </div>
          </div>

        </div>

        <div className='mt-8 border-t border-gray-200 pt-5 text-center'>
          <p className='text-xs text-gray-500'>
            © {new Date().getFullYear()} UniCompBD. All rights reserved.
          </p>
        </div>

      </div>
    </footer>
  )
}

export default Footer
