import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { CalendarDays, Clock, MapPin, Search } from 'lucide-react'

const events = [
  {
    id: 1,
    title: 'SUST CSE Fest 2026',
    category: 'Hackathon',
    university: 'SUST',
    date: '2026-08-18',
    time: '10:00 AM',
    status: 'upcoming',
  },
  {
    id: 2,
    title: 'ICPC Dhaka Regional 2026',
    category: 'Programming Contest',
    university: 'DU',
    date: '2026-08-20',
    time: '09:00 AM',
    status: 'upcoming',
  },
  {
    id: 3,
    title: 'BUET Datathon 2026',
    category: 'Datathon',
    university: 'BUET',
    date: '2026-08-22',
    time: '10:00 AM',
    status: 'upcoming',
  },
  {
    id: 4,
    title: 'National AI Competition',
    category: 'AI Competition',
    university: 'KUET',
    date: '2026-08-25',
    time: '11:00 AM',
    status: 'upcoming',
  },
  {
    id: 5,
    title: 'SUST Programming Contest',
    category: 'Programming Contest',
    university: 'SUST',
    date: '2026-08-10',
    time: '02:00 PM',
    status: 'ongoing',
  },
  {
    id: 6,
    title: 'DU Research Workshop',
    category: 'Workshop',
    university: 'DU',
    date: '2026-08-09',
    time: '11:00 AM',
    status: 'ongoing',
  },
  {
    id: 7,
    title: 'National Math Olympiad 2026',
    category: 'Olympiad',
    university: 'RUET',
    date: '2026-07-20',
    time: '09:00 AM',
    status: 'past',
  },
  {
    id: 8,
    title: 'SUST Innovation Fest 2026',
    category: 'Festival',
    university: 'SUST',
    date: '2026-07-15',
    time: '10:00 AM',
    status: 'past',
  },
]

const categories = [
  'All Categories',
  'Programming Contest',
  'Hackathon',
  'Datathon',
  'AI Competition',
  'Olympiad',
  'Workshop',
  'Festival',
]

const universities = [
  'All Universities',
  'SUST',
  'DU',
  'BUET',
  'KUET',
  'RUET',
]

function Events() {
  const [eventType, setEventType] = useState('present')
  const [presentType, setPresentType] = useState('upcoming')

  const [category, setCategory] = useState('All Categories')
  const [university, setUniversity] = useState('All Universities')

  const filteredEvents = useMemo(() => {
    let filtered = events

    // Present / Past
    if (eventType === 'present') {
      filtered = filtered.filter(
        (event) =>
          event.status === presentType
      )
    } else {
      filtered = filtered.filter(
        (event) => event.status === 'past'
      )
    }

    // Category
    if (category !== 'All Categories') {
      filtered = filtered.filter(
        (event) => event.category === category
      )
    }

    // University
    if (university !== 'All Universities') {
      filtered = filtered.filter(
        (event) => event.university === university
      )
    }

    return filtered
  }, [
    eventType,
    presentType,
    category,
    university,
  ])

  return (
    <div className="min-h-screen bg-gray-50">

      {/* Page Header */}
      <section className="border-b bg-white">

        <div className="mx-auto max-w-7xl px-6 py-10">

          <h1 className="text-3xl font-bold text-gray-900 sm:text-4xl">
            Events
          </h1>

          <p className="mt-2 text-gray-600">
            Discover contests, hackathons, workshops and
            other university events.
          </p>

        </div>

      </section>

      <main className="mx-auto max-w-7xl px-6 py-8">

        {/* Present / Past Tabs */}
        <div className="mb-8 border-b border-gray-200">

          <div className="flex gap-8">

            <button
              type="button"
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
              type="button"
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
          <div className="mb-8 flex gap-3">

            <button
              type="button"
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
              type="button"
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
        <div className="mb-8 rounded-xl bg-white p-5 shadow-sm">

          <div className="mb-4 flex items-center gap-2">

            <Search className="h-5 w-5 text-gray-500" />

            <h2 className="font-semibold text-gray-900">
              Find Events
            </h2>

          </div>

          <div className="grid gap-4 md:grid-cols-2">

            {/* Category */}
            <div>

              <label
                htmlFor="category"
                className="mb-2 block text-sm font-medium text-gray-700"
              >
                Search by Category
              </label>

              <select
                id="category"
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                className="w-full rounded-lg border border-gray-300 bg-white px-4 py-2.5 text-sm outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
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
                htmlFor="university"
                className="mb-2 block text-sm font-medium text-gray-700"
              >
                Search by University
              </label>

              <select
                id="university"
                value={university}
                onChange={(e) => setUniversity(e.target.value)}
                className="w-full rounded-lg border border-gray-300 bg-white px-4 py-2.5 text-sm outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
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
        <div className="mb-5 flex items-center justify-between">

          <h2 className="text-xl font-semibold text-gray-900">
            {eventType === 'past'
              ? 'Past Events'
              : presentType === 'ongoing'
                ? 'Ongoing Events'
                : 'Upcoming Events'}
          </h2>

          <span className="text-sm text-gray-500">
            {filteredEvents.length} events
          </span>

        </div>

        {/* Event Cards */}
        {filteredEvents.length > 0 ? (

          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">

            {filteredEvents.map((event) => (

              <article
                key={event.id}
                className="group rounded-xl border border-gray-200 bg-white p-5 shadow-sm transition hover:-translate-y-1 hover:shadow-md"
              >

                {/* Date & Time */}
                <div className="mb-4 flex items-center gap-2 text-sm text-gray-500">

                  <CalendarDays className="h-4 w-4" />

                  <span>
                    {event.date}
                  </span>

                  <span>•</span>

                  <Clock className="h-4 w-4" />

                  <span>
                    {event.time}
                  </span>

                </div>

                {/* Title */}
                <Link
                  to={`/events/${event.id}`}
                  className="mb-3 block text-lg font-bold text-gray-900 transition group-hover:text-blue-600"
                >
                  {event.title}
                </Link>

                {/* Category */}
                <div className="mb-2">

                  <span className="inline-block rounded-full bg-blue-50 px-3 py-1 text-xs font-medium text-blue-600">
                    {event.category}
                  </span>

                </div>

                {/* University */}
                <div className="flex items-center gap-2 text-sm text-gray-600">

                  <MapPin className="h-4 w-4" />

                  <span>
                    {event.university}
                  </span>

                </div>

              </article>

            ))}

          </div>

        ) : (

          /* No Events */
          <div className="rounded-xl bg-white py-16 text-center">

            <p className="text-gray-500">
              No events found.
            </p>

            <button
              type="button"
              onClick={() => {
                setCategory('All Categories')
                setUniversity('All Universities')
              }}
              className="mt-3 text-sm font-medium text-blue-600 hover:underline"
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