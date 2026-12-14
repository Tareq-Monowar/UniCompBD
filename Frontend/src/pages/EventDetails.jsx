
import { Link, useParams } from 'react-router-dom'
import { FaFacebook } from 'react-icons/fa'
import events from '../Data/events.json'
import {
  ArrowLeft,
  CalendarDays,
  ExternalLink,
  MapPin,
  UserRound,
} from 'lucide-react'

// Format date
function formatDate(date) {
  if (!date) return 'Not specified'

  const parsedDate = new Date(`${date}T00:00:00`)

  if (Number.isNaN(parsedDate.getTime())) return date

  return parsedDate.toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  })
}

// Reusable Information Item
function InfoItem({ icon, label, value }) {
  return (
    <div className='flex items-start gap-3'>
      <div className='rounded-lg bg-blue-50 p-2'>
        {icon}
      </div>

      <div>
        <p className='text-xs text-gray-500'>{label}</p>
        <p className='mt-1 text-sm font-semibold text-gray-800'>
          {value || 'Not specified'}
        </p>
      </div>
    </div>
  )
}

// Reusable Information Card
function InfoCard({ title, value }) {
  return (
    <div className='rounded-xl bg-gray-50 p-5'>
      <h3 className='text-sm font-semibold text-gray-500'>
        {title}
      </h3>

      <p className='mt-2 break-all text-sm leading-6 text-gray-700'>
        {value || 'Not specified'}
      </p>
    </div>
  )
}

function EventDetails() {
  const { id } = useParams()

  // Read temporarily stored submitted events, if available.
  const submittedEvents = (() => {
    try {
      return JSON.parse(
        localStorage.getItem('submittedEvents') || '[]'
      )
    } catch {
      return []
    }
  })()

  // Combine submitted events with sample events.
  const allEvents = [
    ...events,
    ...submittedEvents,
  ]

  const event = allEvents.find(
    (item) => String(item.id) === String(id)
  )

  if (!event) {
    return (
      <div className='flex min-h-[70vh] items-center justify-center bg-gray-50 px-6'>
        <div className='text-center'>
          <h1 className='text-3xl font-bold text-gray-900'>
            Event Not Found
          </h1>

          <p className='mt-3 text-gray-600'>
            The event you are looking for does not exist.
          </p>

          <Link
            to='/events'
            className='mt-6 inline-flex items-center gap-2 rounded-lg bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-blue-700'
          >
            <ArrowLeft className='h-4 w-4' />
            Back to Events
          </Link>
        </div>
      </div>
    )
  }

  const statusStyles = {
    Upcoming: 'bg-blue-100 text-blue-700',
    Ongoing: 'bg-green-100 text-green-700',
    Past: 'bg-gray-100 text-gray-700',
    Pending: 'bg-yellow-100 text-yellow-700',
    Rejected: 'bg-red-100 text-red-700',
  }

  const statusColor =
    statusStyles[event.status] || 'bg-gray-100 text-gray-700'

  // Support both old and new date property names.
  const eventDate = event.eventDate || event.date

  // Support a poster URL.
  const posterUrl =
    typeof event.poster === 'string' ? event.poster : null

  return (
    <div className='min-h-screen bg-gray-50'>
      <main className='mx-auto max-w-6xl px-4 py-8 sm:px-6 lg:px-8'>

        {/* Back Button */}
        <Link
          to='/events'
          className='mb-6 inline-flex items-center gap-2 text-sm font-medium text-gray-600 transition hover:text-blue-600'
        >
          <ArrowLeft className='h-4 w-4' />
          Back to Events
        </Link>

        <article className='overflow-hidden rounded-2xl bg-white shadow-sm'>

          {/* Event Poster */}
          <div className='w-full bg-gray-100'>
            {posterUrl ? (
              <img
                src={posterUrl}
                alt={event.title}
                className='h-64 w-full object-cover sm:h-80 lg:h-120'
              />
            ) : (
              <div className='flex h-64 items-center justify-center text-gray-400'>
                No Poster Available
              </div>
            )}
          </div>

          <div className='p-6 sm:p-8 lg:p-10'>

            {/* Status and Category */}
            <div className='mb-5 flex flex-wrap items-center gap-3'>
              <span
                className={`rounded-full px-3 py-1 text-xs font-semibold ${statusColor}`}
              >
                {event.status || 'Not specified'}
              </span>

              <span className='rounded-full bg-gray-100 px-3 py-1 text-xs font-semibold text-gray-700'>
                {event.category || 'Not specified'}
              </span>
            </div>

            {/* Event Title */}
            <h1 className='text-3xl font-bold leading-tight text-gray-900 sm:text-4xl'>
              {event.title}
            </h1>

            <p className='mt-3 text-base font-medium text-gray-600'>
              {event.university || 'Not specified'}
            </p>

            {/* Event Information */}
            <div className='mt-8 grid gap-5 border-y border-gray-200 py-6 sm:grid-cols-2 lg:grid-cols-4'>

              <InfoItem
                icon={<CalendarDays className='h-5 w-5 text-blue-600' />}
                label='Event Date'
                value={formatDate(eventDate)}
              />

              <InfoItem
                icon={<MapPin className='h-5 w-5 text-blue-600' />}
                label='Venue'
                value={event.venue}
              />

              <InfoItem
                icon={<CalendarDays className='h-5 w-5 text-red-500' />}
                label='Registration Start Date'
                value={formatDate(event.registrationStartDate)}
              />

              <InfoItem
                icon={<CalendarDays className='h-5 w-5 text-red-500' />}
                label='Registration Deadline'
                value={formatDate(event.registrationDeadline)}
              />

            </div>

            {/* Description */}
            <section className='mt-8'>
              <h2 className='text-xl font-bold text-gray-900'>
                About the Event
              </h2>

              <p className='mt-4 whitespace-pre-line leading-7 text-gray-600'>
                {event.description || 'No description available.'}
              </p>
            </section>

            {/* Additional Information */}
            <section className='mt-10'>
              <h2 className='text-xl font-bold text-gray-900'>
                Event Information
              </h2>

              <div className='mt-5 grid gap-4 sm:grid-cols-2'>

                <div className='rounded-xl bg-gray-50 p-5'>
                  <div className='flex items-center gap-2'>
                    <UserRound className='h-5 w-5 text-gray-500' />

                    <h3 className='text-sm font-semibold text-gray-500'>
                      Organizer
                    </h3>
                  </div>

                  <p className='mt-2 text-sm font-semibold text-gray-800'>
                    {event.organizer || 'Not specified'}
                  </p>
                </div>

                <InfoCard
                  title='Contact Information'
                  value={event.contact}
                />

              </div>
            </section>

            {/* Registration */}
            <section className='mt-10 rounded-xl bg-blue-50 p-6'>
              <h2 className='text-xl font-bold text-gray-900'>
                Registration
              </h2>

              <div className='mt-4 space-y-3 text-sm text-gray-700'>
                <p>
                  Registration Starts:{' '}
                  <span className='font-semibold'>
                    {formatDate(event.registrationStartDate)}
                  </span>
                </p>

                <p>
                  Registration Deadline:{' '}
                  <span className='font-semibold'>
                    {formatDate(event.registrationDeadline)}
                  </span>
                </p>
              </div>

              {event.registrationLink ? (
                <a
                  href={event.registrationLink}
                  target='_blank'
                  rel='noopener noreferrer'
                  className='mt-5 inline-flex items-center gap-2 rounded-lg bg-blue-600 px-6 py-3 text-sm font-semibold text-white transition hover:bg-blue-700'
                >
                  Register Now
                  <ExternalLink className='h-4 w-4' />
                </a>
              ) : (
                <p className='mt-5 text-sm font-medium text-gray-500'>
                  Registration link is not available.
                </p>
              )}
            </section>

            {/* Facebook Link */}
            {event.facebookLink && (
              <section className='mt-8 border-t border-gray-200 pt-8'>
                <h2 className='text-lg font-bold text-gray-900'>
                  Event Social Link
                </h2>

                <a
                  href={event.facebookLink}
                  target='_blank'
                  rel='noopener noreferrer'
                  className='mt-4 inline-flex items-center gap-2 rounded-lg border border-gray-200 px-4 py-2.5 text-sm font-medium text-gray-700 transition hover:border-blue-300 hover:bg-blue-50 hover:text-blue-600'
                >
                  <FaFacebook className='h-4 w-4' />
                  Facebook Page
                  <ExternalLink className='h-4 w-4' />
                </a>
              </section>
            )}

          </div>
        </article>
      </main>
    </div>
  )
}

export default EventDetails
