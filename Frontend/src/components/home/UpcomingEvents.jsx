import {
  CalendarDays,
  ChevronRight,
  Clock,
  MapPin,
} from 'lucide-react'

import { Link } from 'react-router-dom'

import events from '../../Data/events.json'

function UpcomingEvents() {

  const upcomingEvents = events
    .filter((event) => event.status === 'Upcoming')
    .slice(0, 3)

  return (
    <section className="bg-gray-50">

      <div className="mx-auto max-w-7xl px-6 py-16 lg:py-20">

        {/* Header */}
        <div className="mb-8 flex items-end justify-between">

          <div>

            <div className="mb-2 flex items-center gap-2 text-sm font-semibold text-blue-600">

              <CalendarDays className="h-4 w-4" />

              Don't miss out

            </div>

            <h2 className="text-3xl font-bold text-gray-900">
              Upcoming Events
            </h2>

            <p className="mt-2 text-gray-600">
              Explore events that are coming soon.
            </p>

          </div>

          <Link
            to="/events"
            className="hidden items-center gap-1 text-sm font-semibold text-blue-600 hover:text-blue-700 sm:flex"
          >
            See All

            <ChevronRight className="h-4 w-4" />

          </Link>

        </div>

        {/* Cards */}
        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">

          {upcomingEvents.map((event) => (

            <Link
              key={event.id}
              to={`/events/${event.id}`}
              className="group rounded-2xl border border-gray-200 bg-white p-5 shadow-sm transition duration-300 hover:-translate-y-1 hover:border-blue-200 hover:shadow-lg"
            >

              {/* Date + status */}
              <div className="mb-5 flex items-center justify-between">

                <div className="flex items-center gap-2 text-sm text-gray-500">

                  <CalendarDays className="h-4 w-4 text-blue-600" />

                  {event.date}

                </div>

                <span className="rounded-full bg-blue-50 px-3 py-1 text-xs font-semibold text-blue-600">
                  Upcoming
                </span>

              </div>

              {/* Title */}
              <h3 className="text-xl font-bold leading-7 text-gray-900 transition group-hover:text-blue-600">
                {event.title}
              </h3>

              {/* Category */}
              <div className="mt-4">

                <span className="inline-flex rounded-full bg-gray-100 px-3 py-1.5 text-xs font-medium text-gray-700">
                  {event.category}
                </span>

              </div>

              {/* Information */}
              <div className="mt-6 flex flex-col gap-2 border-t border-gray-100 pt-4">

                <div className="flex items-center gap-2 text-sm text-gray-500">

                  <Clock className="h-4 w-4" />

                  {event.time}

                </div>

                <div className="flex items-center gap-2 text-sm text-gray-500">

                  <MapPin className="h-4 w-4" />

                  {event.university}

                </div>

              </div>

            </Link>

          ))}

        </div>

        {/* Mobile */}
        <div className="mt-6 text-center sm:hidden">

          <Link
            to="/events"
            className="inline-flex items-center gap-1 text-sm font-semibold text-blue-600"
          >
            See All Events

            <ChevronRight className="h-4 w-4" />

          </Link>

        </div>

      </div>

    </section>
  )
}

export default UpcomingEvents