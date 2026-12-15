
import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import {
    Eye,
    CheckCircle,
    XCircle,
    Search,
    LoaderCircle
} from 'lucide-react'

import { formatDate } from '../../utils/dateUtils'

const API_URL = import.meta.env.VITE_API_URL

function ManageEvents() {
    const [events, setEvents] = useState([])
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState('')
    const [search, setSearch] = useState('')
    const [statusFilter, setStatusFilter] = useState('all')
    const [processingId, setProcessingId] = useState(null)

    const fetchEvents = async () => {
        try {
            setLoading(true)
            setError('')

            const token = localStorage.getItem('token')

            const response = await fetch(
                `${API_URL}/api/events/admin/all`,
                {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                }
            )

            const data = await response.json()

            if (!response.ok) {
                throw new Error(data.message || 'Failed to load events.')
            }

            setEvents(data.events || data.data?.events || [])
        } catch (err) {
            setError(err.message)
        } finally {
            setLoading(false)
        }
    }

    useEffect(() => {
        fetchEvents()
    }, [])

    const handleReview = async (eventId, status) => {
        const action = status === 'approved' ? 'approve' : 'reject'

        if (!window.confirm(`Are you sure you want to ${action} this event?`)) {
            return
        }

        try {
            setProcessingId(eventId)
            setError('')

            const token = localStorage.getItem('token')

            const response = await fetch(
                `${API_URL}/api/events/admin/${eventId}/review`,
                {
                    method: 'PATCH',
                    headers: {
                        'Content-Type': 'application/json',
                        Authorization: `Bearer ${token}`
                    },
                    body: JSON.stringify({ status })
                }
            )

            const data = await response.json()

            if (!response.ok) {
                throw new Error(data.message || `Could not ${action} event.`)
            }

            setEvents((previous) =>
                previous.map((event) =>
                    event.id === eventId
                        ? { ...event, status }
                        : event
                )
            )
        } catch (err) {
            setError(err.message)
        } finally {
            setProcessingId(null)
        }
    }

    const filteredEvents = events.filter((event) => {
        const searchText = search.toLowerCase()

        const matchesSearch =
            event.title?.toLowerCase().includes(searchText) ||
            event.university?.toLowerCase().includes(searchText) ||
            event.category?.toLowerCase().includes(searchText) ||
            event.submitter_name?.toLowerCase().includes(searchText)

        const matchesStatus =
            statusFilter === 'all' || event.status === statusFilter

        return matchesSearch && matchesStatus
    })

    const statusClass = (status) => {
        if (status === 'approved') return 'bg-green-100 text-green-700'
        if (status === 'pending') return 'bg-amber-100 text-amber-700'
        if (status === 'rejected') return 'bg-red-100 text-red-700'

        return 'bg-gray-100 text-gray-700'
    }

    if (loading) {
        return (
            <div className='flex min-h-100 items-center justify-center'>
                <LoaderCircle className='h-8 w-8 animate-spin text-blue-600' />
            </div>
        )
    }

    return (
        <div className='mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8'>
            <div className='mb-8'>
                <h1 className='text-3xl font-bold text-gray-900'>
                    Manage Events
                </h1>

                <p className='mt-2 text-gray-500'>
                    Review and manage submitted university events.
                </p>
            </div>

            {error && (
                <div className='mb-6 rounded-lg bg-red-50 p-4 text-sm text-red-700'>
                    {error}
                </div>
            )}

            <div className='mb-6 grid gap-4 sm:grid-cols-2'>
                <div className='relative'>
                    <Search className='absolute left-3 top-1/2 h-5 w-5 -translate-y-1/2 text-gray-400' />

                    <input
                        type='text'
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                        placeholder='Search events...'
                        className='w-full rounded-lg border border-gray-300 py-3 pl-10 pr-4 text-sm outline-none focus:border-blue-500'
                    />
                </div>

                <select
                    value={statusFilter}
                    onChange={(e) => setStatusFilter(e.target.value)}
                    className='rounded-lg border border-gray-300 px-4 py-3 text-sm outline-none focus:border-blue-500'
                >
                    <option value='all'>All Events</option>
                    <option value='pending'>Pending</option>
                    <option value='approved'>Approved</option>
                    <option value='rejected'>Rejected</option>
                </select>
            </div>

            <div className='overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm'>
                <div className='overflow-x-auto'>
                    <table className='w-full min-w-212.5 text-left text-sm'>
                        <thead className='bg-gray-50 text-xs uppercase text-gray-500'>
                            <tr>
                                <th className='px-5 py-4'>Event</th>
                                <th className='px-5 py-4'>University</th>
                                <th className='px-5 py-4'>Category</th>
                                <th className='px-5 py-4'>Event Date</th>
                                <th className='px-5 py-4'>Status</th>
                                <th className='px-5 py-4'>Actions</th>
                            </tr>
                        </thead>

                        <tbody className='divide-y divide-gray-100'>
                            {filteredEvents.map((event) => (
                                <tr key={event.id} className='hover:bg-gray-50'>
                                    <td className='px-5 py-4'>
                                        <p className='font-semibold text-gray-900'>
                                            {event.title}
                                        </p>

                                        <p className='mt-1 text-xs text-gray-500'>
                                            By {event.submitter_name || 'Student'}
                                        </p>
                                    </td>

                                    <td className='px-5 py-4 text-gray-600'>
                                        {event.university || 'N/A'}
                                    </td>

                                    <td className='px-5 py-4 text-gray-600'>
                                        {event.category || 'N/A'}
                                    </td>

                                    <td className='px-5 py-4 text-gray-600'>
                                        {formatDate(event.event_date, 'N/A')}
                                    </td>

                                    <td className='px-5 py-4'>
                                        <span className={`rounded-full px-3 py-1 text-xs font-semibold capitalize ${statusClass(event.status)}`}>
                                            {event.status}
                                        </span>
                                    </td>

                                    <td className='px-5 py-4'>
                                        <div className='flex items-center gap-2'>
                                            <Link
                                                to={`/admin/events/${event.id}`}
                                                title='View event'
                                                className='rounded-lg bg-blue-50 p-2 text-blue-700 hover:bg-blue-100'
                                            >
                                                <Eye size={17} />
                                            </Link>

                                            {event.status === 'pending' && (
                                                <>
                                                    <button
                                                        type='button'
                                                        title='Approve'
                                                        disabled={processingId === event.id}
                                                        onClick={() => handleReview(event.id, 'approved')}
                                                        className='rounded-lg bg-green-50 p-2 text-green-700 hover:bg-green-100 disabled:opacity-50'
                                                    >
                                                        <CheckCircle size={17} />
                                                    </button>

                                                    <button
                                                        type='button'
                                                        title='Reject'
                                                        disabled={processingId === event.id}
                                                        onClick={() => handleReview(event.id, 'rejected')}
                                                        className='rounded-lg bg-red-50 p-2 text-red-700 hover:bg-red-100 disabled:opacity-50'
                                                    >
                                                        <XCircle size={17} />
                                                    </button>
                                                </>
                                            )}

                                            {processingId === event.id && (
                                                <LoaderCircle
                                                    size={16}
                                                    className='animate-spin text-gray-500'
                                                />
                                            )}
                                        </div>
                                    </td>
                                </tr>
                            ))}

                            {filteredEvents.length === 0 && (
                                <tr>
                                    <td
                                        colSpan='6'
                                        className='px-5 py-12 text-center text-gray-500'
                                    >
                                        No events found.
                                    </td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                </div>
            </div>

            <p className='mt-4 text-sm text-gray-500'>
                Showing {filteredEvents.length} of {events.length} events
            </p>
        </div>
    )
}

export default ManageEvents
