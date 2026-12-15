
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
    <section className='relative overflow-hidden bg-white'>
      {/* Background */}
      <div className='pointer-events-none absolute -left-32 -top-32 h-72 w-72 rounded-full bg-blue-100/60 blur-3xl' />

      <div className='relative mx-auto max-w-7xl px-5 py-12 sm:px-6 sm:py-16'>
        <div className='mx-auto max-w-3xl text-center'>

          {/* Badge */}
          <div className='mb-4 inline-flex items-center gap-2 rounded-full border border-blue-100 bg-blue-50 px-3 py-1.5 text-xs font-medium text-blue-700'>
            <span className='h-1.5 w-1.5 rounded-full bg-blue-600' />
            University opportunities across Bangladesh
          </div>

          {/* Heading */}
          <h1 className='text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl'>
            Discover University
            <span className='text-blue-600'> Events & Competitions</span>
          </h1>

          {/* Description */}
          <p className='mx-auto mt-4 max-w-xl text-sm leading-6 text-gray-600 sm:text-base'>
            Find hackathons, programming contests, workshops,
            olympiads and more — all in one place.
          </p>

          {/* Search */}
          <form
            onSubmit={handleSearch}
            className='mx-auto mt-7 flex max-w-xl flex-col gap-2 sm:flex-row'
          >
            <div className='relative flex-1'>
              <Search className='absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400' />

              <input
                type='text'
                placeholder='Search events and competitions...'
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className='h-11 w-full rounded-lg border border-gray-200 bg-white pl-10 pr-4 text-sm text-gray-800 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100'
              />
            </div>

            <button
              type='submit'
              className='h-11 rounded-lg bg-blue-600 px-6 text-sm font-semibold text-white transition hover:bg-blue-700'
            >
              Search
            </button>
          </form>

          {/* Actions */}
          <div className='mt-4 flex flex-wrap justify-center gap-3'>
            <Link
              to='/events'
              className='inline-flex items-center gap-2 rounded-lg bg-gray-900 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-gray-800'
            >
              Browse Events
              <ArrowRight className='h-4 w-4' />
            </Link>

            <Link
              to='/submit-event'
              className='rounded-lg border border-gray-200 bg-white px-5 py-2.5 text-sm font-semibold text-gray-700 transition hover:bg-gray-50'
            >
              Submit Event
            </Link>
          </div>

        </div>
      </div>
    </section>
  )
}

export default Hero
