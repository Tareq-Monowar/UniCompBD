
import { useEffect, useState } from 'react'
import { Link, useLocation, useParams } from 'react-router-dom'
import {
    ArrowLeft,
    CalendarDays,
    Clock,
    MapPin,
    University,
    ExternalLink,
    User,
    LoaderCircle
} from 'lucide-react'

const API_URL = import.meta.env.VITE_API_URL

const formatDate = (value) => {
    if (!value) return 'Not specified'

    const [year, month, day] = String(value).slice(0, 10).split('-')
    return `${day}-${month}-${year}`
}

function EventDetails() {
    const { id } = useParams()
    const location = useLocation()

    const isAdmin = location.pathname.startsWith('/admin/')

    const [event, setEvent] = useState(null)
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState('')

    useEffect(() => {
        const fetchEvent = async () => {
            try {
                setLoading(true)
                setError('')

                const token = localStorage.getItem('token')

                const endpoint = isAdmin
                    ? `${API_URL}/api/events/admin/${id}`
                    : `${API_URL}/api/events/${id}`

                const response = await fetch(endpoint, {
                    headers: isAdmin
                        ? {
                            Authorization: `Bearer ${token}`
                        }
                        : {}
                })

                const data = await response.json()

                if (!response.ok) {
                    throw new Error(data.message || 'Event not found.')
                }

                setEvent(data.event || data.data?.event || null)
            } catch (err) {
                setError(err.message)
            } finally {
                setLoading(false)
            }
        }

        fetchEvent()
    }, [id, isAdmin])

    if (loading) {
        return (
            <div className='flex min-h-112.5 items-center justify-center'>
                <LoaderCircle className='h-9 w-9 animate-spin text-blue-600' />
            </div>
        )
    }

    if (error || !event) {
        return (
            <div className='mx-auto max-w-3xl px-4 py-20 text-center'>
                <h1 className='text-2xl font-bold text-gray-900'>
                    Event Not Found
                </h1>

                <p className='mt-3 text-gray-500'>
                    {error || 'The requested event could not be found.'}
                </p>

                <Link
                    to={isAdmin ? '/admin/events' : '/events'}
                    className='mt-6 inline-flex rounded-lg bg-blue-600 px-5 py-3 text-sm font-semibold text-white hover:bg-blue-700'
                >
                    Back to Events
                </Link>
            </div>
        )
    }

    const statusStyle = {
        approved: 'bg-green-100 text-green-700',
        pending: 'bg-amber-100 text-amber-700',
        rejected: 'bg-red-100 text-red-700'
    }

    const backLink = isAdmin
        ? '/admin/events'
        : location.pathname.startsWith('/student/')
            ? '/student/events'
            : '/events'

    return (
        <div className='mx-auto max-w-5xl px-4 py-8 sm:px-6 lg:px-8'>
            <Link
                to={backLink}
                className='mb-6 inline-flex items-center gap-2 text-sm font-medium text-gray-600 hover:text-blue-600'
            >
                <ArrowLeft size={18} />
                Back to Events
            </Link>

            {isAdmin && (
                <div className='mb-5'>
                    <span className={`rounded-full px-4 py-2 text-sm font-semibold capitalize ${statusStyle[event.status] || 'bg-gray-100 text-gray-700'}`}>
                        {event.status}
                    </span>
                </div>
            )}

            <article className='overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm'>
                {event.poster_url && (
                    <img
                        src={`${API_URL}${event.poster_url}`}
                        alt={event.title}
                        className='max-h-112.5 w-full bg-gray-50 object-contain'
                    />
                )}

                <div className='p-5 sm:p-8'>
                    <div className='mb-4 flex flex-wrap items-center gap-3'>
                        <span className='rounded-full bg-blue-50 px-3 py-1 text-xs font-semibold text-blue-700'>
                            {event.category || 'Event'}
                        </span>

                        <span className='rounded-full bg-gray-100 px-3 py-1 text-xs font-semibold text-gray-700'>
                            {event.university || 'University'}
                        </span>
                    </div>

                    <h1 className='text-3xl font-bold text-gray-900 sm:text-4xl'>
                        {event.title}
                    </h1>

                    <div className='mt-6 grid gap-4 sm:grid-cols-2'>
                        <div className='flex items-center gap-3 rounded-lg bg-gray-50 p-4'>
                            <CalendarDays className='text-blue-600' />

                            <div>
                                <p className='text-xs text-gray-500'>Event Date</p>
                                <p className='mt-1 text-sm font-semibold text-gray-800'>
                                    {formatDate(event.event_date)}
                                </p>
                            </div>
                        </div>

                        <div className='flex items-center gap-3 rounded-lg bg-gray-50 p-4'>
                            <Clock className='text-blue-600' />

                            <div>
                                <p className='text-xs text-gray-500'>
                                    Registration Deadline
                                </p>
                                <p className='mt-1 text-sm font-semibold text-gray-800'>
                                    {formatDate(event.registration_deadline)}
                                </p>
                            </div>
                        </div>

                        <div className='flex items-center gap-3 rounded-lg bg-gray-50 p-4'>
                            <MapPin className='text-blue-600' />

                            <div>
                                <p className='text-xs text-gray-500'>Venue</p>
                                <p className='mt-1 text-sm font-semibold text-gray-800'>
                                    {event.venue || 'Not specified'}
                                </p>
                            </div>
                        </div>

                        <div className='flex items-center gap-3 rounded-lg bg-gray-50 p-4'>
                            <University className='text-blue-600' />

                            <div>
                                <p className='text-xs text-gray-500'>University</p>
                                <p className='mt-1 text-sm font-semibold text-gray-800'>
                                    {event.university || 'Not specified'}
                                </p>
                            </div>
                        </div>

                        <div className='flex items-center gap-3 rounded-lg bg-gray-50 p-4'>
                            <User className='text-blue-600' />

                            <div>
                                <p className='text-xs text-gray-500'>Organizer</p>
                                <p className='mt-1 text-sm font-semibold text-gray-800'>
                                    {event.organizer || 'Not specified'}
                                </p>
                            </div>
                        </div>
                    </div>

                    <div className='mt-8 border-t border-gray-100 pt-7'>
                        <h2 className='text-xl font-bold text-gray-900'>
                            About This Event
                        </h2>

                        <p className='mt-4 whitespace-pre-line text-sm leading-7 text-gray-600'>
                            {event.description || 'No description available.'}
                        </p>
                    </div>

                    <div className='mt-8 border-t border-gray-100 pt-7'>
                        <h2 className='text-xl font-bold text-gray-900'>
                            Registration Information
                        </h2>

                        <div className='mt-4 space-y-3 text-sm text-gray-600'>
                            <p>
                                <strong>Registration Starts:</strong>{' '}
                                {formatDate(event.registration_start_date)}
                            </p>

                            <p>
                                <strong>Registration Deadline:</strong>{' '}
                                {formatDate(event.registration_deadline)}
                            </p>

                            {event.contact && (
                                <p>
                                    <strong>Contact:</strong> {event.contact}
                                </p>
                            )}
                        </div>

                        <div className='mt-6 flex flex-wrap gap-3'>
                            {event.registration_link && (
                                <a
                                    href={event.registration_link}
                                    target='_blank'
                                    rel='noopener noreferrer'
                                    className='inline-flex items-center gap-2 rounded-lg bg-blue-600 px-5 py-3 text-sm font-semibold text-white hover:bg-blue-700'
                                >
                                    Register Now
                                    <ExternalLink size={16} />
                                </a>
                            )}

                            {event.facebook_link && (
                                <a
                                    href={event.facebook_link}
                                    target='_blank'
                                    rel='noopener noreferrer'
                                    className='inline-flex items-center gap-2 rounded-lg border border-gray-300 px-5 py-3 text-sm font-semibold text-gray-700 hover:bg-gray-50'
                                >
                                    Facebook Page
                                    <ExternalLink size={16} />
                                </a>
                            )}
                        </div>
                    </div>
                </div>
            </article>
        </div>
    )
}

export default EventDetails
