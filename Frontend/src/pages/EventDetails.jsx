
import { Link, useParams, useLocation } from 'react-router-dom'
import { FaFacebook } from 'react-icons/fa'
import events from '../Data/events.json'
import { useBookmark } from '../context/BookmarkContext'
import {
  ArrowLeft,
  CalendarDays,
  Clock,
  ExternalLink,
  MapPin,
  Trophy,
  UserRound,
  Bookmark,
} from 'lucide-react'

function EventDetails() {
  const { id } = useParams()
  const location = useLocation()

  const { isSaved, toggleBookmark } = useBookmark()

  const role = localStorage.getItem('role')
  const token = localStorage.getItem('token')
  const isStudent = token && role === 'Student'

  const basePath = location.pathname.startsWith('/student/')
    ? '/student'
    : location.pathname.startsWith('/admin/')
      ? '/admin'
      : ''


  const event = events.find(
    (item) => String(item.id) === id
  )

  if (!event) {
    return (
      <div className="flex min-h-[70vh] items-center justify-center bg-gray-50 px-6">
        <div className="text-center">
          <h1 className="text-3xl font-bold text-gray-900">
            Event Not Found
          </h1>

          <p className="mt-3 text-gray-600">
            The event you are looking for does not exist.
          </p>

          <Link
            to={`${basePath}/events`}
            className="mt-6 inline-flex items-center gap-2 rounded-lg bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-blue-700"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to Events
          </Link>
        </div>
      </div>
    )
  }

  const statusColor =
    event.status === 'Ongoing'
      ? 'bg-green-100 text-green-700'
      : event.status === 'Upcoming'
        ? 'bg-blue-100 text-blue-700'
        : 'bg-gray-100 text-gray-700'

  return (
    <div className="min-h-screen bg-gray-50">
      <main className="mx-auto max-w-6xl px-4 py-8 sm:px-6 lg:px-8">

        {/* Back Button */}
        <Link
          to={`${basePath}/events`}
          className="mb-6 inline-flex items-center gap-2 text-sm font-medium text-gray-600 transition hover:text-blue-600"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to Events
        </Link>

        <article className="overflow-hidden rounded-2xl bg-white shadow-sm">

          {/* Event Poster */}
          <div className="w-full bg-gray-100">
            {event.poster ? (
              <img
                src={event.poster}
                alt={event.title}
                className="h-64 w-full object-cover sm:h-80 lg:h-120"
              />
            ) : (
              <div className="flex h-64 items-center justify-center text-gray-400">
                No Poster Available
              </div>
            )}
          </div>

          <div className="p-6 sm:p-8 lg:p-10">

            {/* Status and Category */}
            <div className="mb-5 flex flex-wrap items-center gap-3">
              <span
                className={`rounded-full px-3 py-1 text-xs font-semibold ${statusColor}`}
              >
                {event.status}
              </span>

              <span className="rounded-full bg-gray-100 px-3 py-1 text-xs font-semibold text-gray-700">
                {event.category}
              </span>
            </div>

            {/* Event Title */}
            <h1 className="text-3xl font-bold leading-tight text-gray-900 sm:text-4xl">
              {event.title}
            </h1>

            <p className="mt-3 text-base font-medium text-gray-600">
              {event.university}
            </p>

            {isStudent && (
  <button
    type="button"
    onClick={() => toggleBookmark(event.id)}
    className={`mt-5 inline-flex items-center gap-2 rounded-lg px-5 py-2.5 text-sm font-semibold transition ${
      isSaved(event.id)
        ? 'bg-blue-600 text-white hover:bg-blue-700'
        : 'border border-gray-300 bg-white text-gray-700 hover:bg-blue-50 hover:text-blue-600'
    }`}
  >
    <Bookmark
      className="h-4 w-4"
      fill={isSaved(event.id) ? 'currentColor' : 'none'}
    />

    {isSaved(event.id) ? 'Saved Event' : 'Save Event'}
  </button>
)}

            {/* Event Information */}
            <div className="mt-8 grid gap-3 border-y border-gray-200 py-6 sm:grid-cols-2 lg:grid-cols-5">

              <InfoItem
                icon={<CalendarDays className="h-5 w-5 text-blue-600" />}
                label="Event Date"
                value={event.date}
              />

              <InfoItem
                icon={<Clock className="h-5 w-5 text-blue-600" />}
                label="Time"
                value={event.time}
              />

              <InfoItem
                icon={<MapPin className="h-5 w-5 text-blue-600" />}
                label="Venue"
                value={event.venue}
              />

              <InfoItem
                icon={<CalendarDays className="h-5 w-5 text-red-500" />}
                label="Registration StartDate"
                value={event.registrationStartDate}
              />

              <InfoItem
                icon={<CalendarDays className="h-5 w-5 text-red-500" />}
                label="Registration Deadline"
                value={event.registrationDeadline}
              />

            </div>

            {/* Description */}
            <section className="mt-8">
              <h2 className="text-xl font-bold text-gray-900">
                About the Event
              </h2>

              <p className="mt-4 whitespace-pre-line leading-7 text-gray-600">
                {event.description || 'No description available.'}
              </p>
            </section>

            {/* Additional Information */}
            <section className="mt-10">
              <h2 className="text-xl font-bold text-gray-900">
                Event Information
              </h2>

              <div className="mt-5 grid gap-4 sm:grid-cols-2">

                <InfoCard
                  title="Eligibility"
                  value={event.eligibility}
                />

                <div className="rounded-xl bg-gray-50 p-5">
                  <div className="flex items-center gap-2">
                    <Trophy className="h-5 w-5 text-yellow-600" />
                    <h3 className="text-sm font-semibold text-gray-500">
                      Prize Pool
                    </h3>
                  </div>

                  <p className="mt-2 text-lg font-bold text-gray-900">
                    {event.prizePool || 'Not specified'}
                  </p>
                </div>

                <div className="rounded-xl bg-gray-50 p-5">
                  <div className="flex items-center gap-2">
                    <UserRound className="h-5 w-5 text-gray-500" />
                    <h3 className="text-sm font-semibold text-gray-500">
                      Organizer
                    </h3>
                  </div>

                  <p className="mt-2 text-sm font-semibold text-gray-800">
                    {event.organizer || 'Not specified'}
                  </p>
                </div>

                <InfoCard
                  title="Contact"
                  value={event.contact}
                />

              </div>
            </section>

            {/* Registration */}
            <section className="mt-10 rounded-xl bg-blue-50 p-6">
              <h2 className="text-xl font-bold text-gray-900">
                Registration
              </h2>

              <div className="mt-4 space-y-3 text-sm text-gray-700">
                <p>
                  Registration Starts:{' '}
                  <span className="font-semibold">
                    {event.registrationStartDate || 'Not specified'}
                  </span>
                </p>

                <p>
                  Registration Deadline:{' '}
                  <span className="font-semibold">
                    {event.registrationDeadline || 'Not specified'}
                  </span>
                </p>
              </div>

              {event.registrationLink ? (
                <a
                  href={event.registrationLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-5 inline-flex items-center gap-2 rounded-lg bg-blue-600 px-6 py-3 text-sm font-semibold text-white transition hover:bg-blue-700"
                >
                  Register Now
                  <ExternalLink className="h-4 w-4" />
                </a>
              ) : (
                <p className="mt-5 text-sm font-medium text-gray-500">
                  Registration link is not available.
                </p>
              )}
            </section>

            {/* Facebook Link */}
            {event.facebookLink && (
              <section className="mt-8 border-t border-gray-200 pt-8">
                <h2 className="text-lg font-bold text-gray-900">
                  Event Social Link
                </h2>

                <a
                  href={event.facebookLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-4 inline-flex items-center gap-2 rounded-lg border border-gray-200 px-4 py-2.5 text-sm font-medium text-gray-700 transition hover:border-blue-300 hover:bg-blue-50 hover:text-blue-600"
                >
                  <FaFacebook className="h-4 w-4" />
                  Facebook Page
                  <ExternalLink className="h-4 w-4" />
                </a>
              </section>
            )}

          </div>
        </article>
      </main>
    </div>
  )
}

// Reusable Information Item
function InfoItem({ icon, label, value }) {
  return (
    <div className="flex items-start gap-3">
      <div className="rounded-lg bg-blue-50 p-2">
        {icon}
      </div>

      <div>
        <p className="text-xs text-gray-500">{label}</p>
        <p className="mt-1 text-sm font-semibold text-gray-800">
          {value || 'Not specified'}
        </p>
      </div>
    </div>
  )
}

// Reusable Information Card
function InfoCard({ title, value }) {
  return (
    <div className="rounded-xl bg-gray-50 p-5">
      <h3 className="text-sm font-semibold text-gray-500">
        {title}
      </h3>

      <p className="mt-2 break-all text-sm leading-6 text-gray-700">
        {value || 'Not specified'}
      </p>
    </div>
  )
}

export default EventDetails
