
import { Link } from 'react-router-dom'
import {
  CalendarDays,
  CheckCircle,
  Clock,
  XCircle,
  Users,
  ArrowRight,
} from 'lucide-react'
import events from '../../Data/events.json'

function AdminDashboard() {
  const totalEvents = events.length

  const pendingEvents = events.filter(
    (event) => event.status === 'Pending'
  ).length

  const rejectedEvents = events.filter(
    (event) => event.status === 'Rejected'
  ).length

  const approvedEvents = events.filter(
    (event) =>
      ['Upcoming', 'Ongoing', 'Past', 'Approved'].includes(event.status)
  ).length

  // Temporary demo value. Later get this from the backend.
  const totalUsers = 25

  const stats = [
    {
      title: 'Total Events',
      value: totalEvents,
      icon: CalendarDays,
      color: 'bg-blue-100 text-blue-600',
    },
    {
      title: 'Approved Events',
      value: approvedEvents,
      icon: CheckCircle,
      color: 'bg-green-100 text-green-600',
    },
    {
      title: 'Pending Events',
      value: pendingEvents,
      icon: Clock,
      color: 'bg-yellow-100 text-yellow-600',
    },
    {
      title: 'Rejected Events',
      value: rejectedEvents,
      icon: XCircle,
      color: 'bg-red-100 text-red-600',
    },
    {
      title: 'Total Users',
      value: totalUsers,
      icon: Users,
      color: 'bg-purple-100 text-purple-600',
    },
  ]

  const recentEvents = [...events].slice(-5).reverse()

  const getStatusStyle = (status) => {
    if (status === 'Pending') {
      return 'bg-yellow-100 text-yellow-700'
    }

    if (status === 'Rejected') {
      return 'bg-red-100 text-red-700'
    }

    return 'bg-green-100 text-green-700'
  }

  return (
    <div className="space-y-8">

      {/* Heading */}
      <div>
        <h1 className="text-2xl font-bold text-gray-900">
          Admin Dashboard
        </h1>
        <p className="mt-1 text-sm text-gray-500">
          Monitor and manage the UniCompBD platform.
        </p>
      </div>

      {/* Statistics */}
      <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
        {stats.map((stat) => {
          const Icon = stat.icon

          return (
            <div
              key={stat.title}
              className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm"
            >
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-500">
                    {stat.title}
                  </p>
                  <h2 className="mt-2 text-3xl font-bold text-gray-900">
                    {stat.value}
                  </h2>
                </div>

                <div className={`rounded-xl p-3 ${stat.color}`}>
                  <Icon className="h-6 w-6" />
                </div>
              </div>
            </div>
          )
        })}
      </div>

      {/* Quick Actions */}
      <section className="grid gap-4 sm:grid-cols-2">
        <Link
          to="/admin/events"
          className="flex items-center justify-between rounded-xl border border-gray-200 bg-white p-5 transition hover:border-green-300 hover:shadow-sm"
        >
          <div>
            <h3 className="font-bold text-gray-900">
              Review Events
            </h3>
            <p className="mt-1 text-sm text-gray-500">
              Check submitted events and manage their status.
            </p>
          </div>
          <ArrowRight className="h-5 w-5 text-green-600" />
        </Link>

        <Link
          to="/admin/users"
          className="flex items-center justify-between rounded-xl border border-gray-200 bg-white p-5 transition hover:border-green-300 hover:shadow-sm"
        >
          <div>
            <h3 className="font-bold text-gray-900">
              Manage Students
            </h3>
            <p className="mt-1 text-sm text-gray-500">
              View registered users on the platform.
            </p>
          </div>
          <ArrowRight className="h-5 w-5 text-green-600" />
        </Link>
      </section>

      {/* Recent Events */}
      <section className="overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm">
        <div className="flex items-center justify-between border-b border-gray-200 p-5">
          <div>
            <h2 className="text-lg font-bold text-gray-900">
              Recent Events
            </h2>
            <p className="mt-1 text-sm text-gray-500">
              Recently added events
            </p>
          </div>

          <Link
            to="/admin/events"
            className="inline-flex items-center gap-2 text-sm font-semibold text-green-700 hover:text-green-800"
          >
            View All
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        {recentEvents.length > 0 ? (
          <div className="overflow-x-auto">
            <table className="w-full min-w-[650px] text-left">
              <thead className="bg-gray-50 text-xs uppercase text-gray-500">
                <tr>
                  <th className="px-5 py-4 font-semibold">Event</th>
                  <th className="px-5 py-4 font-semibold">University</th>
                  <th className="px-5 py-4 font-semibold">Category</th>
                  <th className="px-5 py-4 font-semibold">Status</th>
                </tr>
              </thead>

              <tbody className="divide-y divide-gray-100">
                {recentEvents.map((event) => (
                  <tr key={event.id} className="hover:bg-gray-50">
                    <td className="px-5 py-4">
                      <p className="font-semibold text-gray-800">
                        {event.title}
                      </p>
                      <p className="mt-1 text-xs text-gray-500">
                        {event.date}
                      </p>
                    </td>

                    <td className="px-5 py-4 text-sm text-gray-600">
                      {event.university}
                    </td>

                    <td className="px-5 py-4 text-sm text-gray-600">
                      {event.category}
                    </td>

                    <td className="px-5 py-4">
                      <span
                        className={`rounded-full px-3 py-1 text-xs font-semibold ${getStatusStyle(event.status)}`}
                      >
                        {event.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <p className="p-8 text-center text-sm text-gray-500">
            No events available.
          </p>
        )}
      </section>

    </div>
  )
}

export default AdminDashboard
