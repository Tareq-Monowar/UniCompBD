
import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import {
  Bell,
  Clock,
  CalendarDays,
  ArrowRight,
  Inbox,
} from 'lucide-react'

// Temporary Dummy Data
const initialNotifications = [
  {
    id: 1,
    eventId: 1,
    submittedBy: 'Rahim Uddin',
    eventTitle: 'SUST CSE Fest 2026',
    message: 'submitted a new event.',
    time: '2 minutes ago',
    isRead: false,
  },
  {
    id: 2,
    eventId: 2,
    submittedBy: 'Karim Ahmed',
    eventTitle: 'BUET Datathon 2026',
    message: 'submitted a new event.',
    time: '15 minutes ago',
    isRead: false,
  },
  {
    id: 3,
    eventId: 3,
    submittedBy: 'Nusrat Jahan',
    eventTitle: 'National AI Competition',
    message: 'submitted a new event.',
    time: '1 hour ago',
    isRead: false,
  },
  {
    id: 4,
    eventId: 4,
    submittedBy: 'Sakib Hasan',
    eventTitle: 'National Programming Contest',
    message: 'submitted a new event.',
    time: 'Yesterday',
    isRead: true,
  },
]

function Notifications() {
  const navigate = useNavigate()

  const [notifications, setNotifications] = useState(
    initialNotifications
  )

  const [activeFilter, setActiveFilter] = useState('All')

  // Count unread notifications
  const unreadCount = notifications.filter(
    (notification) => !notification.isRead
  ).length

  // Filter notifications
  const filteredNotifications = notifications.filter(
    (notification) => {
      if (activeFilter === 'Unread') {
        return !notification.isRead
      }

      return true
    }
  )

  // Open event details and automatically mark as read
  const handleNotificationClick = (notification) => {
    setNotifications((previous) =>
      previous.map((item) =>
        item.id === notification.id
          ? { ...item, isRead: true }
          : item
      )
    )

    navigate(`/student/events/${notification.eventId}`)
  }

  return (
    <div className='mx-auto max-w-5xl'>

      {/* Header */}
      <div className='mb-8 flex flex-wrap items-center justify-between gap-4'>
        <div className='flex items-center gap-3'>
          <div className='rounded-xl bg-blue-100 p-3'>
            <Bell className='h-7 w-7 text-blue-600' />
          </div>

          <div>
            <h1 className='text-2xl font-bold text-gray-900'>
              Notifications
            </h1>

            <p className='mt-1 text-sm text-gray-500'>
              Stay updated with the latest university events.
            </p>
          </div>
        </div>

        {unreadCount > 0 && (
          <div className='rounded-full bg-blue-100 px-4 py-2 text-sm font-semibold text-blue-700'>
            {unreadCount} Unread
          </div>
        )}
      </div>

      {/* Notification List */}
      <div className='overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm'>

        {/* Filters */}
        <div className='flex items-center gap-2 border-b border-gray-200 px-5 py-4'>
          {['All', 'Unread'].map((filter) => (
            <button
              key={filter}
              type='button'
              onClick={() => setActiveFilter(filter)}
              className={`rounded-lg px-4 py-2 text-sm font-medium transition ${
                activeFilter === filter
                  ? 'bg-blue-600 text-white'
                  : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
              }`}
            >
              {filter}

              {filter === 'Unread' && unreadCount > 0 && (
                <span className='ml-2'>
                  ({unreadCount})
                </span>
              )}
            </button>
          ))}
        </div>

        {/* Notifications */}
        {filteredNotifications.length > 0 ? (
          <div className='divide-y divide-gray-100'>

            {filteredNotifications.map((notification) => (
              <div
                key={notification.id}
                onClick={() =>
                  handleNotificationClick(notification)
                }
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault()
                    handleNotificationClick(notification)
                  }
                }}
                role='button'
                tabIndex={0}
                className={`group cursor-pointer p-5 transition hover:bg-blue-50 ${
                  !notification.isRead
                    ? 'bg-blue-50/50'
                    : 'bg-white'
                }`}
              >
                <div className='flex items-start gap-4'>

                  {/* Icon */}
                  <div
                    className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-full ${
                      notification.isRead
                        ? 'bg-gray-100'
                        : 'bg-blue-100'
                    }`}
                  >
                    <CalendarDays
                      className={`h-6 w-6 ${
                        notification.isRead
                          ? 'text-gray-500'
                          : 'text-blue-600'
                      }`}
                    />
                  </div>

                  {/* Content */}
                  <div className='min-w-0 flex-1'>

                    <div className='mb-1 flex flex-wrap items-center gap-2'>
                      <h3 className='font-semibold text-gray-900'>
                        {notification.submittedBy}
                      </h3>

                      <span className='text-sm text-gray-600'>
                        {notification.message}
                      </span>

                      {!notification.isRead && (
                        <span className='h-2 w-2 rounded-full bg-blue-600' />
                      )}
                    </div>

                    <h4 className='mb-2 font-semibold text-blue-700'>
                      {notification.eventTitle}
                    </h4>

                    <div className='mb-3 flex items-center gap-1 text-xs text-gray-500'>
                      <Clock className='h-3.5 w-3.5' />
                      {notification.time}
                    </div>

                    <div className='flex items-center gap-1 text-sm font-medium text-blue-600 transition group-hover:gap-2'>
                      View Event
                      <ArrowRight className='h-4 w-4' />
                    </div>
                  </div>

                </div>
              </div>
            ))}

          </div>
        ) : (
          /* Empty State */
          <div className='flex flex-col items-center justify-center px-5 py-16 text-center'>
            <div className='mb-4 rounded-full bg-gray-100 p-5'>
              <Inbox className='h-10 w-10 text-gray-400' />
            </div>

            <h3 className='text-lg font-semibold text-gray-800'>
              {activeFilter === 'Unread'
                ? 'No unread notifications'
                : 'No notifications yet'}
            </h3>

            <p className='mt-2 max-w-sm text-sm text-gray-500'>
              {activeFilter === 'Unread'
                ? 'You have no unread notifications.'
                : 'When an admin approves a new event, you will receive a notification here.'}
            </p>

            {activeFilter === 'Unread' && (
              <button
                type='button'
                onClick={() => setActiveFilter('All')}
                className='mt-4 font-medium text-blue-600 hover:text-blue-800'
              >
                View all notifications
              </button>
            )}
          </div>
        )}
      </div>

      <p className='mt-4 text-center text-xs text-gray-400'>
        You are viewing your latest event notifications.
      </p>

    </div>
  )
}

export default Notifications
