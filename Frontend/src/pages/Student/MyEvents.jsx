
import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import {
    CalendarDays,
    Clock,
    MapPin,
    Plus,
    Pencil,
    Trash2,
    LoaderCircle
} from 'lucide-react'

const API_URL = import.meta.env.VITE_API_URL

const getDate = (value) => {
    if (!value) return 'Not specified'

    const [year, month, day] = String(value).slice(0, 10).split('-')
    return `${day}-${month}-${year}`
}

const getStatusStyle = (status) => {
    const styles = {
        approved: 'bg-green-100 text-green-700',
        pending: 'bg-amber-100 text-amber-700',
        rejected: 'bg-red-100 text-red-700'
    }

    return styles[status] || 'bg-gray-100 text-gray-700'
}

function MyEvents() {
    const [events, setEvents] = useState([])
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState('')
    const [deletingId, setDeletingId] = useState(null)

    const fetchMyEvents = async () => {
        try {
            setLoading(true)
            setError('')

            const token = localStorage.getItem('token')

            const response = await fetch(
                `${API_URL}/api/events/my-events`,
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
        fetchMyEvents()
    }, [])

    const handleDelete = async (eventId) => {
        const confirmed = window.confirm(
            'Are you sure you want to delete this event?'
        )

        if (!confirmed) return

        try {
            setDeletingId(eventId)
            setError('')

            const token = localStorage.getItem('token')

            const response = await fetch(
                `${API_URL}/api/events/${eventId}`,
                {
                    method: 'DELETE',
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                }
            )

            const data = await response.json()

            if (!response.ok) {
                throw new Error(data.message || 'Failed to delete event.')
            }

            setEvents((previous) =>
                previous.filter((event) => event.id !== eventId)
            )
        } catch (err) {
            setError(err.message)
        } finally {
            setDeletingId(null)
        }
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
            <div className='mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-center'>
                <div>
                    <h1 className='text-3xl font-bold text-gray-900'>
                        My Events
                    </h1>
                    <p className='mt-2 text-gray-500'>
                        Manage the events you have submitted.
                    </p>
                </div>

                <Link
                    to='/student/submit-event'
                    className='inline-flex items-center justify-center gap-2 rounded-lg bg-blue-600 px-5 py-3 text-sm font-semibold text-white hover:bg-blue-700'
                >
                    <Plus size={18} />
                    Submit New Event
                </Link>
            </div>

            {error && (
                <div className='mb-6 rounded-lg bg-red-50 p-4 text-sm text-red-700'>
                    {error}
                </div>
            )}

            {events.length === 0 ? (
                <div className='rounded-2xl border border-dashed border-gray-300 bg-white px-6 py-16 text-center'>
                    <CalendarDays className='mx-auto h-12 w-12 text-gray-400' />

                    <h2 className='mt-4 text-xl font-semibold text-gray-800'>
                        No Events Yet
                    </h2>

                    <p className='mt-2 text-gray-500'>
                        You have not submitted any events.
                    </p>

                    <Link
                        to='/student/submit-event'
                        className='mt-6 inline-flex items-center gap-2 rounded-lg bg-blue-600 px-5 py-3 text-sm font-semibold text-white hover:bg-blue-700'
                    >
                        <Plus size={18} />
                        Submit Event
                    </Link>
                </div>
            ) : (
                <div className='grid gap-6 md:grid-cols-2 xl:grid-cols-3'>
                    {events.map((event) => (
                        <div
                            key={event.id}
                            className='overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm'
                        >
                            {event.poster_url ? (
                                <img
                                    src={`${API_URL}${event.poster_url}`}
                                    alt={event.title}
                                    className='h-48 w-full object-cover'
                                />
                            ) : (
                                <div className='flex h-48 items-center justify-center bg-gray-100'>
                                    <CalendarDays className='h-12 w-12 text-gray-400' />
                                </div>
                            )}

                            <div className='p-5'>
                                <div className='mb-3 flex items-center justify-between gap-2'>
                                    <span className='rounded-full bg-blue-50 px-3 py-1 text-xs font-semibold text-blue-700'>
                                        {event.category || 'Event'}
                                    </span>

                                    <span className={`rounded-full px-3 py-1 text-xs font-semibold capitalize ${getStatusStyle(event.status)}`}>
                                        {event.status}
                                    </span>
                                </div>

                                <h2 className='line-clamp-2 text-lg font-bold text-gray-900'>
                                    {event.title}
                                </h2>

                                <p className='mt-2 text-sm text-gray-500'>
                                    {event.university || event.university_name || ''}
                                </p>

                                <div className='mt-5 space-y-3 text-sm text-gray-600'>
                                    <div className='flex items-center gap-2'>
                                        <CalendarDays size={16} />
                                        {getDate(event.event_date)}
                                    </div>

                                    <div className='flex items-center gap-2'>
                                        <Clock size={16} />
                                        Deadline: {getDate(event.registration_deadline)}
                                    </div>

                                    <div className='flex items-center gap-2'>
                                        <MapPin size={16} />
                                        {event.venue || 'Not specified'}
                                    </div>
                                </div>

                                <div className='mt-5 grid grid-cols-2 gap-3 border-t border-gray-100 pt-4'>
                                    <Link
                                        to={`/student/submit-event?edit=${event.id}`}
                                        className='flex items-center justify-center gap-2 rounded-lg bg-blue-50 px-3 py-2.5 text-sm font-semibold text-blue-700 hover:bg-blue-100'
                                    >
                                        <Pencil size={16} />
                                        Edit
                                    </Link>

                                    <button
                                        type='button'
                                        disabled={deletingId === event.id}
                                        onClick={() => handleDelete(event.id)}
                                        className='flex items-center justify-center gap-2 rounded-lg bg-red-50 px-3 py-2.5 text-sm font-semibold text-red-700 hover:bg-red-100 disabled:opacity-50'
                                    >
                                        {deletingId === event.id ? (
                                            <LoaderCircle size={16} className='animate-spin' />
                                        ) : (
                                            <Trash2 size={16} />
                                        )}
                                        Delete
                                    </button>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            )}
        </div>
    )
}

export default MyEvents
