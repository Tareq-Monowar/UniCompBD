
import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'

import {
    CalendarDays,
    CheckCircle,
    Clock,
    XCircle,
    PlusCircle,
    ArrowRight
} from 'lucide-react'

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000'

function StudentDashboard() {
    const [statsData, setStatsData] = useState({
        total_events: 0,
        approved_events: 0,
        pending_events: 0,
        rejected_events: 0
    })

    const [recentEvents, setRecentEvents] = useState([])
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState('')

    useEffect(() => {
        const fetchDashboard = async () => {
            try {
                const token = localStorage.getItem('token')

                if (!token) {
                    setError('Please login to access your dashboard.')
                    return
                }

                const response = await fetch(
                    `${API_URL}/api/student/dashboard`,
                    {
                        method: 'GET',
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

                setStatsData(data.stats)
                setRecentEvents(data.recentEvents || [])

            } catch (error) {
                setError(error.message)
            } finally {
                setLoading(false)
            }
        }

        fetchDashboard()
    }, [])

    const stats = [
        {
            title: 'Total Submitted',
            value: statsData.total_events,
            icon: CalendarDays,
            color: 'bg-blue-100 text-blue-600'
        },
        {
            title: 'Approved',
            value: statsData.approved_events,
            icon: CheckCircle,
            color: 'bg-green-100 text-green-600'
        },
        {
            title: 'Pending',
            value: statsData.pending_events,
            icon: Clock,
            color: 'bg-yellow-100 text-yellow-600'
        },
        {
            title: 'Rejected',
            value: statsData.rejected_events,
            icon: XCircle,
            color: 'bg-red-100 text-red-600'
        }
    ]

    const getStatusStyle = (status) => {
        switch (status?.toLowerCase()) {
            case 'approved':
                return 'bg-green-100 text-green-700'

            case 'pending':
                return 'bg-yellow-100 text-yellow-700'

            case 'rejected':
                return 'bg-red-100 text-red-700'

            default:
                return 'bg-gray-100 text-gray-700'
        }
    }

    const formatDate = (date) => {
        if (!date) return 'Not specified'

        return new Date(date).toLocaleDateString('en-GB', {
            day: '2-digit',
            month: 'short',
            year: 'numeric',
            timeZone: 'UTC'
        })
    }

    if (loading) {
        return (
            <div className='flex min-h-60 items-center justify-center'>
                <p className='text-sm font-medium text-gray-500'>
                    Loading dashboard...
                </p>
            </div>
        )
    }

    if (error) {
        return (
            <div className='rounded-xl border border-red-200 bg-red-50 p-6 text-center'>
                <p className='font-medium text-red-600'>{error}</p>
            </div>
        )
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
                                                {event.university || 'Not specified'}
                                            </p>
                                        </td>

                                        <td className='px-5 py-4 text-sm text-gray-600'>
                                            {event.category || 'Not specified'}
                                        </td>

                                        <td className='px-5 py-4 text-sm text-gray-600'>
                                            {formatDate(event.event_date)}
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
