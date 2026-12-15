
import { useEffect, useMemo, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { CalendarDays, MapPin, Search } from 'lucide-react'

import { formatDate, getDateString } from '../utils/dateUtils'

const API_URL = import.meta.env.VITE_API_URL

const getToday = () => {
    const date = new Date()
    const year = date.getFullYear()
    const month = String(date.getMonth() + 1).padStart(2, '0')
    const day = String(date.getDate()).padStart(2, '0')

    return `${year}-${month}-${day}`
}

function Events() {
    const location = useLocation()

    const [events, setEvents] = useState([])
    const [categories, setCategories] = useState([])
    const [universities, setUniversities] = useState([])

    const [eventType, setEventType] = useState('present')
    const [presentType, setPresentType] = useState('upcoming')
    const [categoryId, setCategoryId] = useState('')
    const [universityId, setUniversityId] = useState('')
    const [search, setSearch] = useState('')

    const [loading, setLoading] = useState(true)
    const [error, setError] = useState('')

    const basePath = location.pathname.startsWith('/student/')
        ? '/student'
        : location.pathname.startsWith('/admin/')
            ? '/admin'
            : ''

    useEffect(() => {
        const fetchData = async () => {
            try {
                setLoading(true)
                setError('')

                const [
                    eventResponse,
                    categoryResponse,
                    universityResponse
                ] = await Promise.all([
                    fetch(`${API_URL}/api/events`),
                    fetch(`${API_URL}/api/categories`),
                    fetch(`${API_URL}/api/universities`)
                ])

                const [
                    eventData,
                    categoryData,
                    universityData
                ] = await Promise.all([
                    eventResponse.json(),
                    categoryResponse.json(),
                    universityResponse.json()
                ])

                if (!eventResponse.ok) {
                    throw new Error(eventData.message || 'Failed to load events.')
                }

                if (!categoryResponse.ok) {
                    throw new Error(categoryData.message || 'Failed to load categories.')
                }

                if (!universityResponse.ok) {
                    throw new Error(universityData.message || 'Failed to load universities.')
                }

                setEvents(eventData.events || [])
                setCategories(categoryData.categories || [])
                setUniversities(universityData.universities || [])
            } catch (err) {
                setError(err.message || 'Could not load events.')
            } finally {
                setLoading(false)
            }
        }

        fetchData()
    }, [])

    const filteredEvents = useMemo(() => {
        const today = getToday()
        const searchTerm = search.trim().toLowerCase()

        return events
            .filter((event) => {
                const date = getDateString(event.event_date)

                if (!date) return false

                if (eventType === 'past' && date >= today) {
                    return false
                }

                if (eventType === 'present') {
                    if (presentType === 'upcoming' && date <= today) {
                        return false
                    }

                    if (presentType === 'ongoing' && date !== today) {
                        return false
                    }
                }

                if (
                    categoryId &&
                    String(event.category_id) !== categoryId
                ) {
                    return false
                }

                if (
                    universityId &&
                    String(event.uni_id) !== universityId
                ) {
                    return false
                }

                if (searchTerm) {
                    const matches =
                        event.title?.toLowerCase().includes(searchTerm) ||
                        event.description?.toLowerCase().includes(searchTerm) ||
                        event.category?.toLowerCase().includes(searchTerm) ||
                        event.university?.toLowerCase().includes(searchTerm)

                    if (!matches) return false
                }

                return true
            })
            .sort((a, b) => {
                const dateA = getDateString(a.event_date)
                const dateB = getDateString(b.event_date)

                return eventType === 'past'
                    ? dateB.localeCompare(dateA)
                    : dateA.localeCompare(dateB)
            })
    }, [
        events,
        eventType,
        presentType,
        categoryId,
        universityId,
        search
    ])

    const clearFilters = () => {
        setCategoryId('')
        setUniversityId('')
        setSearch('')
        setEventType('present')
        setPresentType('upcoming')
    }

    return (
        <div className='min-h-screen bg-gray-50'>
            <section className='border-b bg-white'>
                <div className='mx-auto max-w-7xl px-6 py-10'>
                    <h1 className='text-3xl font-bold text-gray-900 sm:text-4xl'>
                        Explore Events
                    </h1>

                    <p className='mt-2 text-gray-600'>
                        Discover contests, hackathons, workshops and other university events.
                    </p>
                </div>
            </section>

            <main className='mx-auto max-w-7xl px-6 py-8'>
                <div className='mb-8 border-b border-gray-200'>
                    <div className='flex gap-8'>
                        <button
                            type='button'
                            onClick={() => setEventType('present')}
                            className={`pb-4 text-sm font-semibold ${
                                eventType === 'present'
                                    ? 'border-b-2 border-blue-600 text-blue-600'
                                    : 'text-gray-500 hover:text-gray-800'
                            }`}
                        >
                            Present Events
                        </button>

                        <button
                            type='button'
                            onClick={() => setEventType('past')}
                            className={`pb-4 text-sm font-semibold ${
                                eventType === 'past'
                                    ? 'border-b-2 border-blue-600 text-blue-600'
                                    : 'text-gray-500 hover:text-gray-800'
                            }`}
                        >
                            Past Events
                        </button>
                    </div>
                </div>

                {eventType === 'present' && (
                    <div className='mb-8 flex gap-3'>
                        <button
                            type='button'
                            onClick={() => setPresentType('ongoing')}
                            className={`rounded-lg px-5 py-2.5 text-sm font-medium ${
                                presentType === 'ongoing'
                                    ? 'bg-blue-600 text-white'
                                    : 'bg-white text-gray-600 ring-1 ring-gray-200'
                            }`}
                        >
                            Ongoing
                        </button>

                        <button
                            type='button'
                            onClick={() => setPresentType('upcoming')}
                            className={`rounded-lg px-5 py-2.5 text-sm font-medium ${
                                presentType === 'upcoming'
                                    ? 'bg-blue-600 text-white'
                                    : 'bg-white text-gray-600 ring-1 ring-gray-200'
                            }`}
                        >
                            Upcoming
                        </button>
                    </div>
                )}

                <div className='mb-8 rounded-xl bg-white p-5 shadow-sm'>
                    <div className='mb-4 flex items-center gap-2'>
                        <Search className='h-5 w-5 text-gray-500' />
                        <h2 className='font-semibold text-gray-900'>
                            Find Events
                        </h2>
                    </div>

                    <div className='grid gap-4 md:grid-cols-3'>
                        <div>
                            <label
                                htmlFor='event-search'
                                className='mb-2 block text-sm font-medium text-gray-700'
                            >
                                Search Event
                            </label>

                            <input
                                id='event-search'
                                value={search}
                                onChange={(e) => setSearch(e.target.value)}
                                placeholder='Enter event name...'
                                className='w-full rounded-lg border border-gray-300 px-4 py-2.5 text-sm outline-none focus:border-blue-500'
                            />
                        </div>

                        <div>
                            <label
                                htmlFor='event-category'
                                className='mb-2 block text-sm font-medium text-gray-700'
                            >
                                Search by Category
                            </label>

                            <select
                                id='event-category'
                                value={categoryId}
                                onChange={(e) => setCategoryId(e.target.value)}
                                className='w-full rounded-lg border border-gray-300 bg-white px-4 py-2.5 text-sm'
                            >
                                <option value=''>All Categories</option>

                                {categories.map((item) => (
                                    <option key={item.id} value={item.id}>
                                        {item.name}
                                    </option>
                                ))}
                            </select>
                        </div>

                        <div>
                            <label
                                htmlFor='event-university'
                                className='mb-2 block text-sm font-medium text-gray-700'
                            >
                                Search by University
                            </label>

                            <select
                                id='event-university'
                                value={universityId}
                                onChange={(e) => setUniversityId(e.target.value)}
                                className='w-full rounded-lg border border-gray-300 bg-white px-4 py-2.5 text-sm'
                            >
                                <option value=''>All Universities</option>

                                {universities.map((item) => (
                                    <option key={item.id} value={item.id}>
                                        {item.short_name || item.name}
                                    </option>
                                ))}
                            </select>
                        </div>
                    </div>
                </div>

                <div className='mb-5 flex items-center justify-between'>
                    <h2 className='text-xl font-semibold text-gray-900'>
                        {eventType === 'past'
                            ? 'Past Events'
                            : presentType === 'ongoing'
                                ? 'Ongoing Events'
                                : 'Upcoming Events'}
                    </h2>

                    <span className='text-sm text-gray-500'>
                        {filteredEvents.length} events
                    </span>
                </div>

                {loading ? (
                    <p className='rounded-xl bg-white py-16 text-center text-gray-500'>
                        Loading events...
                    </p>
                ) : error ? (
                    <p className='rounded-xl bg-red-50 p-6 text-center text-red-700'>
                        {error}
                    </p>
                ) : filteredEvents.length > 0 ? (
                    <div className='grid gap-5 md:grid-cols-2 lg:grid-cols-3'>
                        {filteredEvents.map((event) => (
                            <article
                                key={event.id}
                                className='group rounded-xl border border-gray-200 bg-white p-5 shadow-sm transition hover:-translate-y-1 hover:shadow-md'
                            >
                                <div className='mb-4 flex items-center gap-2 text-sm text-gray-500'>
                                    <CalendarDays className='h-4 w-4' />
                                    <span>
                                        {formatDate(event.event_date, 'Date not specified')}
                                    </span>
                                </div>

                                <Link
                                    to={`${basePath}/events/${event.id}`}
                                    className='mb-3 block text-lg font-bold text-gray-900 transition group-hover:text-blue-600'
                                >
                                    {event.title}
                                </Link>

                                <div className='mb-3'>
                                    <span className='inline-block rounded-full bg-blue-50 px-3 py-1 text-xs font-medium text-blue-600'>
                                        {event.category || 'Uncategorized'}
                                    </span>
                                </div>

                                <div className='flex items-center gap-2 text-sm text-gray-600'>
                                    <MapPin className='h-4 w-4 shrink-0' />
                                    <span>
                                        {event.university || 'University not specified'}
                                    </span>
                                </div>
                            </article>
                        ))}
                    </div>
                ) : (
                    <div className='rounded-xl bg-white py-16 text-center'>
                        <Search className='mx-auto h-10 w-10 text-gray-300' />

                        <p className='mt-3 text-gray-500'>
                            No events found.
                        </p>

                        <button
                            type='button'
                            onClick={clearFilters}
                            className='mt-3 text-sm font-medium text-blue-600 hover:underline'
                        >
                            Clear filters
                        </button>
                    </div>
                )}
            </main>
        </div>
    )
}

export default Events
