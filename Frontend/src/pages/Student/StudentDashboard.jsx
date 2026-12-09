
import { Link } from 'react-router-dom'
import {
  CalendarDays,
  CheckCircle,
  Clock,
  XCircle,
  PlusCircle,
  ArrowRight,
  Bookmark,
} from 'lucide-react'
import events from '../../Data/events.json'
import { useBookmark } from '../../context/BookmarkContext'

function StudentDashboard() {
  // Temporary demo user ID
  const currentUserId = 1

  const { savedEventIds } = useBookmark()

  // Get events submitted by the current student
  const myEvents = events.filter(
    (event) => String(event.submittedBy) === String(currentUserId)
  )

  const totalEvents = myEvents.length

  const pendingEvents = myEvents.filter(
    (event) => event.status === 'Pending'
  ).length

  const approvedEvents = myEvents.filter(
    (event) =>
      event.status === 'Upcoming' || event.status === 'Ongoing'
  ).length

  const rejectedEvents = myEvents.filter(
    (event) => event.status === 'Rejected'
  ).length

  const recentEvents = [...myEvents].reverse().slice(0, 5)

  const stats = [
    {
      title: 'Total Submitted',
      value: totalEvents,
      icon: CalendarDays,
      color: 'bg-blue-100 text-blue-600',
    },
    {
      title: 'Approved',
      value: approvedEvents,
      icon: CheckCircle,
      color: 'bg-green-100 text-green-600',
    },
    {
      title: 'Pending',
      value: pendingEvents,
      icon: Clock,
      color: 'bg-yellow-100 text-yellow-600',
    },
    {
      title: 'Rejected',
      value: rejectedEvents,
      icon: XCircle,
      color: 'bg-red-100 text-red-600',
    },
  ]

  const getStatusStyle = (status) => {
    switch (status) {
      case 'Upcoming':
      case 'Ongoing':
        return 'bg-green-100 text-green-700'
      case 'Pending':
        return 'bg-yellow-100 text-yellow-700'
      case 'Rejected':
        return 'bg-red-100 text-red-700'
      case 'Past':
        return 'bg-gray-100 text-gray-700'
      default:
        return 'bg-gray-100 text-gray-700'
    }
  }

  return (
    <div className='space-y-8'>
      {/* Welcome Section */}
      <div className='flex flex-col justify-between gap-4 sm:flex-row sm:items-center'>
        <div>
          <h1 className='text-2xl font-bold text-gray-900'>
            Student Dashboard
          </h1>

          <p className='mt-1 text-sm text-gray-500'>
            Welcome back! Manage your university event submissions here.
          </p>
        </div>

        <Link
          to='/student/submit-event'
          className='inline-flex items-center justify-center gap-2 rounded-lg bg-blue-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-blue-700'
        >
          <PlusCircle className='h-5 w-5' />
          Submit New Event
        </Link>
      </div>

      {/* Quick Access */}
      <div className='grid gap-4 sm:grid-cols-2'>
        <Link
          to='/student/saved-events'
          className='flex items-center justify-between rounded-xl border border-gray-200 bg-white p-5 shadow-sm transition hover:border-blue-300 hover:shadow-md'
        >
          <div className='flex items-center gap-3'>
            <div className='rounded-xl bg-blue-100 p-3 text-blue-600'>
              <Bookmark className='h-6 w-6' />
            </div>

            <div>
              <h3 className='font-semibold text-gray-900'>
                Saved Events
              </h3>
              <p className='text-sm text-gray-500'>
                {savedEventIds.length} saved events
              </p>
            </div>
          </div>

          <ArrowRight className='h-5 w-5 text-gray-400' />
        </Link>

        <Link
          to='/student/calendar'
          className='flex items-center justify-between rounded-xl border border-gray-200 bg-white p-5 shadow-sm transition hover:border-blue-300 hover:shadow-md'
        >
          <div className='flex items-center gap-3'>
            <div className='rounded-xl bg-purple-100 p-3 text-purple-600'>
              <CalendarDays className='h-6 w-6' />
            </div>

            <div>
              <h3 className='font-semibold text-gray-900'>
                Event Calendar
              </h3>
              <p className='text-sm text-gray-500'>
                View events by date
              </p>
            </div>
          </div>

          <ArrowRight className='h-5 w-5 text-gray-400' />
        </Link>
      </div>

      {/* Statistics */}
      <div className='grid gap-5 sm:grid-cols-2 xl:grid-cols-4'>
        {stats.map((stat) => {
          const Icon = stat.icon

          return (
            <div
              key={stat.title}
              className='rounded-xl border border-gray-200 bg-white p-5 shadow-sm'
            >
              <div className='flex items-center justify-between'>
                <div>
                  <p className='text-sm font-medium text-gray-500'>
                    {stat.title}
                  </p>

                  <h2 className='mt-2 text-3xl font-bold text-gray-900'>
                    {stat.value}
                  </h2>
                </div>

                <div className={`rounded-xl p-3 ${stat.color}`}>
                  <Icon className='h-6 w-6' />
                </div>
              </div>
            </div>
          )
        })}
      </div>

      {/* Recent Events */}
      <section className='overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm'>
        <div className='flex flex-col justify-between gap-3 border-b border-gray-200 p-5 sm:flex-row sm:items-center'>
          <div>
            <h2 className='text-lg font-bold text-gray-900'>
              Recent Submissions
            </h2>

            <p className='mt-1 text-sm text-gray-500'>
              Your recently submitted events
            </p>
          </div>

          <Link
            to='/student/my-events'
            className='inline-flex items-center gap-2 text-sm font-semibold text-blue-600 hover:text-blue-700'
          >
            View All
            <ArrowRight className='h-4 w-4' />
          </Link>
        </div>

        {recentEvents.length > 0 ? (
          <div className='overflow-x-auto'>
            <table className='w-full min-w-162.5 text-left'>
              <thead className='bg-gray-50 text-xs uppercase text-gray-500'>
                <tr>
                  <th className='px-5 py-4 font-semibold'>Event</th>
                  <th className='px-5 py-4 font-semibold'>Category</th>
                  <th className='px-5 py-4 font-semibold'>Date</th>
                  <th className='px-5 py-4 font-semibold'>Status</th>
                  <th className='px-5 py-4 font-semibold'>Action</th>
                </tr>
              </thead>

              <tbody className='divide-y divide-gray-100'>
                {recentEvents.map((event) => (
                  <tr key={event.id} className='hover:bg-gray-50'>
                    <td className='px-5 py-4'>
                      <p className='font-semibold text-gray-800'>
                        {event.title}
                      </p>

                      <p className='mt-1 text-xs text-gray-500'>
                        {event.university}
                      </p>
                    </td>

                    <td className='px-5 py-4 text-sm text-gray-600'>
                      {event.category}
                    </td>

                    <td className='px-5 py-4 text-sm text-gray-600'>
                      {event.date || event.eventDate || 'Not specified'}
                    </td>

                    <td className='px-5 py-4'>
                      <span
                        className={`rounded-full px-3 py-1 text-xs font-semibold ${getStatusStyle(event.status)}`}
                      >
                        {event.status}
                      </span>
                    </td>

                    <td className='px-5 py-4'>
                      <Link
                        to={`/student/events/${event.id}`}
                        className='text-sm font-semibold text-blue-600 hover:underline'
                      >
                        View
                      </Link>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <div className='p-10 text-center'>
            <CalendarDays className='mx-auto h-10 w-10 text-gray-300' />

            <h3 className='mt-3 font-semibold text-gray-800'>
              No events submitted yet
            </h3>

            <p className='mt-1 text-sm text-gray-500'>
              Submit your first university event to get started.
            </p>

            <Link
              to='/student/submit-event'
              className='mt-5 inline-flex items-center gap-2 rounded-lg bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-blue-700'
            >
              <PlusCircle className='h-4 w-4' />
              Submit Event
            </Link>
          </div>
        )}
      </section>
    </div>
  )
}

export default StudentDashboard
