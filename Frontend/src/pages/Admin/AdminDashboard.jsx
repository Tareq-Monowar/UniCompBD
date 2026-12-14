
import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import {
    CalendarDays,
    CheckCircle,
    Clock,
    XCircle,
    Users,
    ArrowRight
} from 'lucide-react'

const API_URL = import.meta.env.VITE_API_URL

function AdminDashboard() {
    const [stats, setStats] = useState({
        total_events: 0,
        approved_events: 0,
        pending_events: 0,
        rejected_events: 0,
        total_users: 0
    })

    const [recentEvents, setRecentEvents] = useState([])
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState('')

    useEffect(() => {
        const fetchDashboard = async () => {
            try {
                const token = localStorage.getItem('token')

                const response = await fetch(
                    `${API_URL}/api/admin/dashboard`,
                    {
                        headers: {
                            Authorization: `Bearer ${token}`
                        }
                    }
                )

                const data = await response.json()

                if (!response.ok) {
                    throw new Error(
                        data.message || 'Failed to load dashboard'
                    )
                }

                setStats(data.stats)
                setRecentEvents(data.recentEvents || [])

            } catch (error) {
                setError(error.message)
            } finally {
                setLoading(false)
            }
        }

        fetchDashboard()
    }, [])

    const formatDate = (dateString) => {
        if (!dateString) return 'N/A'

        const [year, month, day] = dateString.split('T')[0].split('-')

        return `${day}-${month}-${year}`
    }

    const getStatusStyle = (status) => {
        switch (status) {
            case 'pending':
                return 'bg-yellow-100 text-yellow-700'

            case 'rejected':
                return 'bg-red-100 text-red-700'

            case 'approved':
                return 'bg-green-100 text-green-700'

            default:
                return 'bg-gray-100 text-gray-700'
        }
    }

    const statCards = [
        {
            title: 'Total Events',
            value: stats.total_events,
            icon: CalendarDays,
            color: 'bg-blue-100 text-blue-600'
        },
        {
            title: 'Approved Events',
            value: stats.approved_events,
            icon: CheckCircle,
            color: 'bg-green-100 text-green-600'
        },
        {
            title: 'Pending Events',
            value: stats.pending_events,
            icon: Clock,
            color: 'bg-yellow-100 text-yellow-600'
        },
        {
            title: 'Rejected Events',
            value: stats.rejected_events,
            icon: XCircle,
            color: 'bg-red-100 text-red-600'
        },
        {
            title: 'Total Users',
            value: stats.total_users,
            icon: Users,
            color: 'bg-purple-100 text-purple-600'
        }
    ]

    if (loading) {
        return (
            <div className="py-16 text-center text-gray-500">
                Loading dashboard...
            </div>
        )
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

            {/* Error */}
            {error && (
                <div className="rounded-lg bg-red-50 p-4 text-sm text-red-600">
                    {error}
                </div>
            )}

            {/* Statistics */}
            <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
                {statCards.map((stat) => {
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
                            Recently submitted events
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
                        <table className="w-full min-w-162.5 text-left">

                            <thead className="bg-gray-50 text-xs uppercase text-gray-500">
                                <tr>
                                    <th className="px-5 py-4 font-semibold">
                                        Event
                                    </th>

                                    <th className="px-5 py-4 font-semibold">
                                        University
                                    </th>

                                    <th className="px-5 py-4 font-semibold">
                                        Category
                                    </th>

                                    <th className="px-5 py-4 font-semibold">
                                        Status
                                    </th>
                                </tr>
                            </thead>

                            <tbody className="divide-y divide-gray-100">
                                {recentEvents.map((event) => (
                                    <tr
                                        key={event.id}
                                        className="hover:bg-gray-50"
                                    >
                                        <td className="px-5 py-4">
                                            <p className="font-semibold text-gray-800">
                                                {event.title}
                                            </p>

                                            <p className="mt-1 text-xs text-gray-500">
                                                {formatDate(event.event_date)}
                                            </p>
                                        </td>

                                        <td className="px-5 py-4 text-sm text-gray-600">
                                            {event.university || 'N/A'}
                                        </td>

                                        <td className="px-5 py-4 text-sm text-gray-600">
                                            {event.category || 'N/A'}
                                        </td>

                                        <td className="px-5 py-4">
                                            <span
                                                className={`rounded-full px-3 py-1 text-xs font-semibold capitalize ${getStatusStyle(event.status)}`}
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
