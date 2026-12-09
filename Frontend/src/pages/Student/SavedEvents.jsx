
import { Link } from 'react-router-dom'
import {
  Bookmark,
  CalendarDays,
  Clock,
  MapPin,
  Trash2,
} from 'lucide-react'

import events from '../../Data/events.json'
import { useBookmark } from '../../context/BookmarkContext'

function SavedEvents() {
  const { savedEventIds, removeBookmark } = useBookmark()

  const savedEvents = events.filter((event) =>
    savedEventIds.includes(String(event.id))
  )

  return (
    <div className="min-h-screen bg-gray-50">

      {/* Header */}
      <section className="border-b bg-white">
        <div className="mx-auto max-w-7xl px-6 py-8">
          <div className="flex items-center gap-3">
            <div className="rounded-xl bg-blue-50 p-3">
              <Bookmark className="h-6 w-6 text-blue-600" />
            </div>

            <div>
              <h1 className="text-2xl font-bold text-gray-900">
                Saved Events
              </h1>

              <p className="mt-1 text-sm text-gray-500">
                Events you have bookmarked.
              </p>
            </div>
          </div>
        </div>
      </section>

      <main className="mx-auto max-w-7xl px-6 py-8">

        <div className="mb-6 flex items-center justify-between">
          <h2 className="text-xl font-semibold text-gray-900">
            My Bookmarks
          </h2>

          <span className="text-sm text-gray-500">
            {savedEvents.length} saved events
          </span>
        </div>

        {savedEvents.length > 0 ? (
          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">

            {savedEvents.map((event) => (
              <article
                key={event.id}
                className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm transition hover:shadow-md"
              >

                <div className="mb-4 flex items-center justify-between">
                  <span className="rounded-full bg-blue-50 px-3 py-1 text-xs font-medium text-blue-600">
                    {event.category}
                  </span>

                  <button
                    type="button"
                    onClick={() => removeBookmark(event.id)}
                    title="Remove bookmark"
                    aria-label="Remove bookmark"
                    className="rounded-lg p-2 text-red-500 transition hover:bg-red-50"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>

                <Link
                  to={`/student/events/${event.id}`}
                  className="block text-lg font-bold text-gray-900 transition hover:text-blue-600"
                >
                  {event.title}
                </Link>

                <div className="mt-4 space-y-3 text-sm text-gray-600">

                  <div className="flex items-center gap-2">
                    <CalendarDays className="h-4 w-4 text-blue-600" />
                    <span>{event.date || event.eventDate}</span>
                  </div>

                  <div className="flex items-center gap-2">
                    <Clock className="h-4 w-4 text-blue-600" />
                    <span>{event.time || 'Time not specified'}</span>
                  </div>

                  <div className="flex items-center gap-2">
                    <MapPin className="h-4 w-4 text-blue-600" />
                    <span>{event.university}</span>
                  </div>

                </div>

                <Link
                  to={`/student/events/${event.id}`}
                  className="mt-5 inline-block text-sm font-semibold text-blue-600 hover:underline"
                >
                  View Details →
                </Link>

              </article>
            ))}

          </div>
        ) : (
          <div className="rounded-xl bg-white px-6 py-16 text-center shadow-sm">
            <Bookmark className="mx-auto h-12 w-12 text-gray-300" />

            <h3 className="mt-4 text-lg font-semibold text-gray-800">
              No Saved Events
            </h3>

            <p className="mt-2 text-sm text-gray-500">
              You have not bookmarked any events yet.
            </p>

            <Link
              to="/student/events"
              className="mt-5 inline-flex rounded-lg bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-blue-700"
            >
              Explore Events
            </Link>
          </div>
        )}

      </main>
    </div>
  )
}

export default SavedEvents
