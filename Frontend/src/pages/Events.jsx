
import { useMemo, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import {
  CalendarDays,
  Clock,
  MapPin,
  Search,
} from 'lucide-react'
import events from '../Data/events.json'

const categories = [
  'All Categories',
  'Programming Contest',
  'Hackathon',
  'Datathon',
  'CTF',
  'AI Competition',
  'Olympiad',
  'Workshop',
  'Seminar',
  'Conference',
  'Research Competition',
  'Festival',
  'Other',
]

const universities = [
  'All Universities',
  'SUST',
  'DU',
  'BUET',
  'KUET',
  'RUET',
  'CUET',
  'Other',
]

// Convert event date into timestamp
const getEventTimestamp = (event) => {
  const date = event.eventDate || event.date

  if (!date) return NaN

  const timestamp = new Date(date).getTime()

  return Number.isNaN(timestamp) ? NaN : timestamp
}

// Sort events by date
const sortEventsByDate = (eventList, isPast = false) => {
  return [...eventList].sort((a, b) => {
    const dateA = getEventTimestamp(a)
    const dateB = getEventTimestamp(b)

    // Events without valid dates go last
    if (Number.isNaN(dateA) && Number.isNaN(dateB)) return 0
    if (Number.isNaN(dateA)) return 1
    if (Number.isNaN(dateB)) return -1

    // Past: latest date first
    if (isPast) {
      return dateB - dateA
    }

    // Upcoming and ongoing: nearest date first
    return dateA - dateB
  })
}

function Events() {
  const location = useLocation()

  const [eventType, setEventType] = useState('present')
  const [presentType, setPresentType] = useState('upcoming')

  const [category, setCategory] = useState('All Categories')
  const [university, setUniversity] = useState('All Universities')
  const [search, setSearch] = useState('')

  // Determine current layout route
  const basePath = location.pathname.startsWith('/student/')
    ? '/student'
    : location.pathname.startsWith('/admin/')
      ? '/admin'
      : ''

  // Filter and sort events
  const filteredEvents = useMemo(() => {
    let filtered = [...events]

    // Present / Past filter
    if (eventType === 'present') {
      filtered = filtered.filter(
        (event) =>
          event.status?.toLowerCase() === presentType
      )
    } else {
      filtered = filtered.filter(
        (event) => event.status?.toLowerCase() === 'past'
      )
    }

    // Category filter
    if (category !== 'All Categories') {
      filtered = filtered.filter(
        (event) => event.category === category
      )
    }

    // University filter
    if (university !== 'All Universities') {
      filtered = filtered.filter(
        (event) => event.university === university
      )
    }

    // Search by title, category and university
    if (search.trim()) {
      const searchTerm = search.trim().toLowerCase()

      filtered = filtered.filter((event) => {
        return (
          event.title?.toLowerCase().includes(searchTerm) ||
          event.category?.toLowerCase().includes(searchTerm) ||
          event.university?.toLowerCase().includes(searchTerm)
        )
      })
    }

    // Sort events by date
    filtered = sortEventsByDate(
      filtered,
      eventType === 'past'
    )

    return filtered
  }, [eventType, presentType, category, university, search])

  // Clear filters
  const clearFilters = () => {
    setCategory('All Categories')
    setUniversity('All Universities')
    setSearch('')
    setEventType('present')
    setPresentType('upcoming')
  }

  return (
    <div className='min-h-screen bg-gray-50'>

      {/* Page Header */}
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

        {/* Present / Past Tabs */}
        <div className='mb-8 border-b border-gray-200'>
          <div className='flex gap-8'>
            <button
              type='button'
              onClick={() => setEventType('present')}
              className={`pb-4 text-sm font-semibold transition ${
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
              className={`pb-4 text-sm font-semibold transition ${
                eventType === 'past'
                  ? 'border-b-2 border-blue-600 text-blue-600'
                  : 'text-gray-500 hover:text-gray-800'
              }`}
            >
              Past Events
            </button>
          </div>
        </div>

        {/* Ongoing / Upcoming */}
        {eventType === 'present' && (
          <div className='mb-8 flex gap-3'>
            <button
              type='button'
              onClick={() => setPresentType('ongoing')}
              className={`rounded-lg px-5 py-2.5 text-sm font-medium transition ${
                presentType === 'ongoing'
                  ? 'bg-blue-600 text-white'
                  : 'bg-white text-gray-600 ring-1 ring-gray-200 hover:bg-gray-50'
              }`}
            >
              Ongoing
            </button>

            <button
              type='button'
              onClick={() => setPresentType('upcoming')}
              className={`rounded-lg px-5 py-2.5 text-sm font-medium transition ${
                presentType === 'upcoming'
                  ? 'bg-blue-600 text-white'
                  : 'bg-white text-gray-600 ring-1 ring-gray-200 hover:bg-gray-50'
              }`}
            >
              Upcoming
            </button>
          </div>
        )}

        {/* Search / Filters */}
        <div className='mb-8 rounded-xl bg-white p-5 shadow-sm'>
          <div className='mb-4 flex items-center gap-2'>
            <Search className='h-5 w-5 text-gray-500' />

            <h2 className='font-semibold text-gray-900'>
              Find Events
            </h2>
          </div>

          <div className='grid gap-4 md:grid-cols-3'>

            {/* Search */}
            <div>
              <label
                htmlFor='event-search'
                className='mb-2 block text-sm font-medium text-gray-700'
              >
                Search Event
              </label>

              <input
                id='event-search'
                type='text'
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder='Enter event name...'
                className='w-full rounded-lg border border-gray-300 px-4 py-2.5 text-sm outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100'
              />
            </div>

            {/* Category */}
            <div>
              <label
                htmlFor='event-category'
                className='mb-2 block text-sm font-medium text-gray-700'
              >
                Search by Category
              </label>

              <select
                id='event-category'
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                className='w-full rounded-lg border border-gray-300 bg-white px-4 py-2.5 text-sm outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100'
              >
                {categories.map((item) => (
                  <option key={item} value={item}>
                    {item}
                  </option>
                ))}
              </select>
            </div>

            {/* University */}
            <div>
              <label
                htmlFor='event-university'
                className='mb-2 block text-sm font-medium text-gray-700'
              >
                Search by University
              </label>

              <select
                id='event-university'
                value={university}
                onChange={(e) => setUniversity(e.target.value)}
                className='w-full rounded-lg border border-gray-300 bg-white px-4 py-2.5 text-sm outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100'
              >
                {universities.map((item) => (
                  <option key={item} value={item}>
                    {item}
                  </option>
                ))}
              </select>
            </div>

          </div>
        </div>

        {/* Result Count */}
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

        {/* Event Cards */}
        {filteredEvents.length > 0 ? (
          <div className='grid gap-5 md:grid-cols-2 lg:grid-cols-3'>
            {filteredEvents.map((event) => (
              <article
                key={event.id}
                className='group rounded-xl border border-gray-200 bg-white p-5 shadow-sm transition hover:-translate-y-1 hover:shadow-md'
              >

                {/* Date and Time */}
                <div className='mb-4 flex flex-wrap items-center gap-2 text-sm text-gray-500'>
                  <CalendarDays className='h-4 w-4 shrink-0' />

                  <span>
                    {event.date || event.eventDate || 'Date not specified'}
                  </span>

                  {event.time && (
                    <>
                      <span>•</span>
                      <Clock className='h-4 w-4 shrink-0' />
                      <span>{event.time}</span>
                    </>
                  )}
                </div>

                {/* Title */}
                <Link
                  to={`${basePath}/events/${event.id}`}
                  className='mb-3 block text-lg font-bold text-gray-900 transition group-hover:text-blue-600'
                >
                  {event.title}
                </Link>

                {/* Category */}
                <div className='mb-3'>
                  <span className='inline-block rounded-full bg-blue-50 px-3 py-1 text-xs font-medium text-blue-600'>
                    {event.category}
                  </span>
                </div>

                {/* University */}
                <div className='flex items-center gap-2 text-sm text-gray-600'>
                  <MapPin className='h-4 w-4 shrink-0' />
                  <span>{event.university}</span>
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
