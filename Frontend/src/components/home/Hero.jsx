import { useState } from 'react'
import { ArrowRight, Search } from 'lucide-react'
import { Link, useNavigate } from 'react-router-dom'

function Hero() {
  const [search, setSearch] = useState('')
  const navigate = useNavigate()

  const handleSearch = (e) => {
    e.preventDefault()

    if (!search.trim()) {
      navigate('/events')
      return
    }

    navigate(`/events?search=${encodeURIComponent(search.trim())}`)
  }

  return (
    <section className="relative overflow-hidden bg-white">

      {/* Background decoration */}
      <div className="pointer-events-none absolute -left-32 -top-32 h-80 w-80 rounded-full bg-blue-100 opacity-50 blur-3xl" />

      <div className="pointer-events-none absolute -right-32 top-20 h-96 w-96 rounded-full bg-indigo-100 opacity-50 blur-3xl" />

      <div className="relative mx-auto max-w-7xl px-6 py-20 sm:py-24 lg:py-28">

        <div className="mx-auto max-w-4xl text-center">

          {/* Badge */}
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-blue-100 bg-blue-50 px-4 py-2 text-sm font-medium text-blue-700">

            <span className="h-2 w-2 animate-pulse rounded-full bg-blue-600" />

            Discover university opportunities across Bangladesh

          </div>

          {/* Heading */}
          <h1 className="text-4xl font-extrabold tracking-tight text-gray-900 sm:text-5xl lg:text-6xl">

            Discover Every

            <span className="block text-blue-600">
              University Event
            </span>

          </h1>

          {/* Description */}
          <p className="mx-auto mt-6 max-w-2xl text-base leading-7 text-gray-600 sm:text-lg">
            Find hackathons, programming contests, datathons,
            workshops, olympiads, research competitions and more —
            all in one place.
          </p>

          {/* Search */}
          <form
            onSubmit={handleSearch}
            className="mx-auto mt-9 flex max-w-2xl flex-col gap-3 sm:flex-row"
          >

            <div className="relative flex-1">

              <Search className="absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-gray-400" />

              <input
                type="text"
                placeholder="Search events, competitions..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="h-13 w-full rounded-xl border border-gray-200 bg-white pl-12 pr-4 text-sm text-gray-800 shadow-sm outline-none transition focus:border-blue-500 focus:ring-4 focus:ring-blue-100"
              />

            </div>

            <button
              type="submit"
              className="h-13 rounded-xl bg-blue-600 px-7 text-sm font-semibold text-white transition hover:bg-blue-700"
            >
              Search Events
            </button>

          </form>

          {/* Buttons */}
          <div className="mt-6 flex flex-wrap justify-center gap-3">

            <Link
              to="/events"
              className="inline-flex items-center gap-2 rounded-xl bg-gray-900 px-6 py-3 text-sm font-semibold text-white transition hover:bg-gray-800"
            >
              Browse All Events

              <ArrowRight className="h-4 w-4" />
            </Link>

            <Link
              to="/submit-event"
              className="inline-flex items-center gap-2 rounded-xl border border-gray-200 bg-white px-6 py-3 text-sm font-semibold text-gray-700 transition hover:bg-gray-50"
            >
              Submit an Event
            </Link>

          </div>

        </div>

      </div>

    </section>
  )
}

export default Hero