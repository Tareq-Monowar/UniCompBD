
import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import {
  Bell,
  Clock,
  CalendarDays,
  Inbox,
} from 'lucide-react'

const API_URL = import.meta.env.VITE_API_URL

// Format timestamp into relative time
function formatRelativeTime(dateValue) {
  if (!dateValue) return ''

  const date = new Date(dateValue)

  if (Number.isNaN(date.getTime())) return ''

  const seconds = Math.floor((Date.now() - date.getTime()) / 1000)

  if (seconds < 60) return 'Just now'

  const minutes = Math.floor(seconds / 60)

  if (minutes < 60) {
    return `${minutes} ${minutes === 1 ? 'minute' : 'minutes'} ago`
  }

  const hours = Math.floor(minutes / 60)

  if (hours < 24) {
    return `${hours} ${hours === 1 ? 'hour' : 'hours'} ago`
  }

  const days = Math.floor(hours / 24)

  if (days < 7) {
    return `${days} ${days === 1 ? 'day' : 'days'} ago`
  }

  return date.toLocaleDateString()
}

// Format PostgreSQL DATE without timezone shifting
function formatEventDate(dateValue) {
  if (!dateValue) return ''

  const [year, month, day] = dateValue.split('-')

  if (!year || !month || !day) return ''

  return `${day}/${month}/${year}`
}

function Notifications() {
  const navigate = useNavigate()

  const [notifications, setNotifications] = useState([])
  const [activeFilter, setActiveFilter] = useState('All')
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState('')
  const [openingId, setOpeningId] = useState(null)

  // Fetch notifications from backend
  const fetchNotifications = async () => {
    const token = localStorage.getItem('token')

    if (!token) {
      setError('Please login to view notifications.')
      setIsLoading(false)
      return
    }

    try {
      setIsLoading(true)
      setError('')

      const response = await fetch(
        `${API_URL}/api/notifications`,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      )

      const data = await response.json()

      if (!response.ok || !data.success) {
        throw new Error(
          data.message || 'Failed to load notifications.'
        )
      }

      const notificationList =
        data.notifications || data.data?.notifications || []

      setNotifications(notificationList)
    } catch (err) {
      setError(err.message || 'Something went wrong.')
    } finally {
      setIsLoading(false)
    }
  }

  useEffect(() => {
    fetchNotifications()
  }, [])

  // Count unread notifications
  const unreadCount = notifications.filter(
    (notification) => !notification.is_read
  ).length

  // Filter notifications
  const filteredNotifications = notifications.filter(
    (notification) => {
      if (activeFilter === 'Unread') {
        return !notification.is_read
      }

      return true
    }
  )

  // Mark notification as read and open event details
  const handleNotificationClick = async (notification) => {
    if (openingId !== null) return

    const token = localStorage.getItem('token')

    if (!token) {
      setError('Please login again.')
      return
    }

    const notificationId = notification.id
    const eventId = notification.event_id

    if (!eventId) {
      setError('Event information is not available.')
      return
    }

    setOpeningId(notificationId)
    setError('')

    try {
      // Mark as read only if it is unread
      if (!notification.is_read) {
        const response = await fetch(
          `${API_URL}/api/notifications/${notificationId}/read`,
          {
            method: 'PATCH',
            headers: {
              Authorization: `Bearer ${token}`,
            },
          }
        )

        const data = await response.json()

        if (!response.ok || !data.success) {
          throw new Error(
            data.message || 'Failed to mark notification as read.'
          )
        }

        setNotifications((previous) =>
          previous.map((item) =>
            item.id === notificationId
              ? { ...item, is_read: true }
              : item
          )
        )

        // Update unread count in StudentLayout
        window.dispatchEvent(
          new Event('notifications:updated')
        )
      }

      navigate(`/student/events/${eventId}`)
    } catch (err) {
      setError(err.message || 'Something went wrong.')
    } finally {
      setOpeningId(null)
    }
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

      {/* Error Message */}
      {error && (
        <div className='mb-4 rounded-lg border border-red-200 bg-red-50 p-3 text-sm text-red-700'>
          {error}
        </div>
      )}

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

        {/* Loading */}
        {isLoading ? (
          <div className='py-16 text-center text-sm text-gray-500'>
            Loading notifications...
          </div>
        ) : filteredNotifications.length > 0 ? (
          <div className='divide-y divide-gray-100'>

            {filteredNotifications.map((notification) => {
              const isRead = notification.is_read

              return (
                <button
                  key={notification.id}
                  type='button'
                  disabled={openingId !== null}
                  onClick={() =>
                    handleNotificationClick(notification)
                  }
                  className={`group flex w-full items-start gap-4 p-5 text-left transition hover:bg-blue-50 disabled:cursor-wait ${
                    !isRead ? 'bg-blue-50/50' : 'bg-white'
                  }`}
                >

                  {/* Icon */}
                  <div
                    className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-full ${
                      isRead ? 'bg-gray-100' : 'bg-blue-100'
                    }`}
                  >
                    <CalendarDays
                      className={`h-6 w-6 ${
                        isRead
                          ? 'text-gray-500'
                          : 'text-blue-600'
                      }`}
                    />
                  </div>

                  {/* Content */}
                  <div className='min-w-0 flex-1'>

                    <div className='mb-1 flex flex-wrap items-center gap-2'>
                      <h3 className='font-semibold text-gray-900'>
                        Event Approved
                      </h3>

                      {!isRead && (
                        <span className='h-2 w-2 rounded-full bg-blue-600' />
                      )}
                    </div>

                    <h4 className='mb-1 font-semibold text-blue-700'>
                      {notification.event_title}
                    </h4>

                    <p className='mb-2 text-sm text-gray-600'>
                      A new event has been approved by an admin.
                    </p>

                    <div className='flex flex-wrap items-center gap-3 text-xs text-gray-500'>
                      <span className='flex items-center gap-1'>
                        <Clock className='h-3.5 w-3.5' />
                        {formatRelativeTime(notification.created_at)}
                      </span>

                      {notification.event_date && (
                        <span className='flex items-center gap-1'>
                          <CalendarDays className='h-3.5 w-3.5' />
                          Event date: {formatEventDate(notification.event_date)}
                        </span>
                      )}
                    </div>

                    {openingId === notification.id && (
                      <p className='mt-2 text-xs text-blue-600'>
                        Opening event...
                      </p>
                    )}
                  </div>
                </button>
              )
            })}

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
