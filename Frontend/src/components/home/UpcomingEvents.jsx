
import { useEffect, useState } from 'react'
import {
    CalendarDays,
    ChevronRight,
    MapPin
} from 'lucide-react'
import { Link } from 'react-router-dom'

const API_URL = import.meta.env.VITE_API_URL

function formatDate(dateString) {
    if (!dateString) return 'Date unavailable'

    const [year, month, day] = dateString.split('-')

    return new Date(
        Number(year),
        Number(month) - 1,
        Number(day)
    ).toLocaleDateString('en-GB', {
        day: 'numeric',
        month: 'short',
        year: 'numeric'
    })
}

function getToday() {
    const now = new Date()
    const year = now.getFullYear()
    const month = String(now.getMonth() + 1).padStart(2, '0')
    const day = String(now.getDate()).padStart(2, '0')

    return `${year}-${month}-${day}`
}

function UpcomingEvents() {
    const [events, setEvents] = useState([])
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState('')

    useEffect(() => {
        const fetchEvents = async () => {
            try {
                const response = await fetch(`${API_URL}/api/events`)
                const data = await response.json()

                if (!response.ok || !data.success) {
                    throw new Error(data.message || 'Failed to load events.')
                }

                const today = getToday()

                const upcoming = (data.events || [])
                    .filter((event) => event.event_date >= today)
                    .sort((a, b) =>
                        a.event_date.localeCompare(b.event_date)
                    )
                    .slice(0, 2)

                setEvents(upcoming)
            } catch (err) {
                setError(err.message)
            } finally {
                setLoading(false)
            }
        }

        fetchEvents()
    }, [])

    return (
        <section className='bg-gray-50'>
            <div className='mx-auto max-w-7xl px-5 py-10 sm:px-6 sm:py-12'>

                <div className='mb-6 flex items-end justify-between'>
                    <div>
                        <div className='mb-1 flex items-center gap-2 text-xs font-semibold text-blue-600'>
                            <CalendarDays className='h-4 w-4' />
                            Latest Opportunities
                        </div>

                        <h2 className='text-2xl font-bold text-gray-900'>
                            Upcoming Events
                        </h2>

                        <p className='mt-1 text-sm text-gray-500'>
                            Check out the latest university events.
                        </p>
                    </div>

                    <Link
                        to='/events'
                        className='hidden items-center gap-1 text-sm font-semibold text-blue-600 hover:text-blue-700 sm:flex'
                    >
                        See All
                        <ChevronRight className='h-4 w-4' />
                    </Link>
                </div>

                {loading ? (
                    <p className='py-8 text-center text-sm text-gray-500'>
                        Loading upcoming events...
                    </p>
                ) : error ? (
                    <p className='rounded-xl bg-white py-8 text-center text-sm text-red-500'>
                        {error}
                    </p>
                ) : events.length > 0 ? (
                    <div className='grid gap-4 md:grid-cols-2'>
                        {events.map((event) => (
                            <Link
                                key={event.id}
                                to={`/events/${event.id}`}
                                className='group rounded-xl border border-gray-200 bg-white p-4 transition hover:border-blue-200 hover:shadow-md'
                            >
                                <div className='mb-3 flex items-center justify-between gap-2'>
                                    <div className='flex items-center gap-2 text-xs text-gray-500'>
                                        <CalendarDays className='h-4 w-4 text-blue-600' />
                                        {formatDate(event.event_date)}
                                    </div>

                                    <span className='rounded-full bg-blue-50 px-2.5 py-1 text-xs font-medium text-blue-600'>
                                        Upcoming
                                    </span>
                                </div>

                                <h3 className='text-lg font-semibold leading-6 text-gray-900 transition group-hover:text-blue-600'>
                                    {event.title}
                                </h3>

                                <div className='mt-3'>
                                    <span className='rounded-full bg-gray-100 px-2.5 py-1 text-xs font-medium text-gray-600'>
                                        {event.category || 'General'}
                                    </span>
                                </div>

                                <div className='mt-4 flex flex-wrap gap-x-5 gap-y-2 border-t border-gray-100 pt-3'>
                                    <div className='flex items-center gap-1.5 text-xs text-gray-500'>
                                        <MapPin className='h-3.5 w-3.5' />
                                        {event.university || 'University unavailable'}
                                    </div>
                                </div>
                            </Link>
                        ))}
                    </div>
                ) : (
                    <div className='rounded-xl border border-gray-200 bg-white py-10 text-center'>
                        <p className='text-sm text-gray-500'>
                            No upcoming events available right now.
                        </p>
                    </div>
                )}

                <div className='mt-5 text-center sm:hidden'>
                    <Link
                        to='/events'
                        className='inline-flex items-center gap-1 text-sm font-semibold text-blue-600'
                    >
                        See All Events
                        <ChevronRight className='h-4 w-4' />
                    </Link>
                </div>

            </div>
        </section>
    )
}

export default UpcomingEvents
