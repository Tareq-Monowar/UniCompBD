import { Link, useParams } from 'react-router-dom'
import { FaFacebook } from 'react-icons/fa'
import {
  ArrowLeft,
  CalendarDays,
  Clock,
  ExternalLink,
  Globe,
  MapPin,
  Trophy,
  UserRound,
} from 'lucide-react'

const events = [
  {
    id: 1,
    title: 'SUST CSE Fest 2026',
    description:
      'SUST CSE Fest 2026 is a university-level technology festival featuring programming contests, hackathons, workshops and other exciting activities for students. Participants will get the opportunity to test their technical skills, solve real-world problems and connect with other university students.',

    category: 'Hackathon',
    university: 'SUST',

    venue: 'SUST Campus, Sylhet',

    date: 'August 18, 2026',
    time: '10:00 AM',

    registrationDeadline: 'August 15, 2026',

    status: 'Upcoming',

    eligibility:
      'University students from Bangladesh are eligible to participate.',

    prizePool: 'BDT 50,000',

    organizer: 'SUST CSE Society',

    contact: 'cse.society@sust.edu',

    registrationLink: 'https://example.com/register',

    officialWebsite: 'https://example.com',

    facebookLink: 'https://facebook.com',

    poster:
      'https://images.unsplash.com/photo-1540575467063-178a50c2df87?auto=format&fit=crop&w=1200&q=80',
  },

  {
    id: 2,
    title: 'ICPC Dhaka Regional 2026',
    description:
      'The ICPC Dhaka Regional is a competitive programming contest where university teams compete to solve challenging algorithmic problems within a limited time.',

    category: 'Programming Contest',
    university: 'DU',

    venue: 'University of Dhaka',

    date: 'August 20, 2026',
    time: '09:00 AM',

    registrationDeadline: 'August 17, 2026',

    status: 'Upcoming',

    eligibility:
      'University students participating as eligible ICPC teams.',

    prizePool: 'BDT 100,000',

    organizer: 'ICPC Dhaka Regional Committee',

    contact: 'icpc@example.com',

    registrationLink: 'https://example.com/icpc-register',

    officialWebsite: 'https://example.com/icpc',

    facebookLink: 'https://facebook.com',

    poster:
      'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=1200&q=80',
  },

  {
    id: 3,
    title: 'BUET Datathon 2026',
    description:
      'BUET Datathon 2026 is a data-focused competition where participants analyze datasets and develop data-driven solutions to real-world problems.',

    category: 'Datathon',
    university: 'BUET',

    venue: 'BUET Campus, Dhaka',

    date: 'August 22, 2026',
    time: '10:00 AM',

    registrationDeadline: 'August 19, 2026',

    status: 'Upcoming',

    eligibility:
      'Students interested in data science, machine learning and analytics.',

    prizePool: 'BDT 75,000',

    organizer: 'BUET Data Science Club',

    contact: 'datathon@example.com',

    registrationLink: 'https://example.com/datathon',

    officialWebsite: 'https://example.com',

    facebookLink: 'https://facebook.com',

    poster:
      'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=1200&q=80',
  },
]

function EventDetails() {
  const { id } = useParams()

  const event = events.find(
    (event) => event.id === Number(id)
  )

  // Event not found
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
            to="/events"
            className="mt-6 inline-flex items-center gap-2 rounded-lg bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-blue-700"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to Events
          </Link>

        </div>

      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50">

      {/* Main Container */}
      <main className="mx-auto max-w-6xl px-4 py-8 sm:px-6 lg:px-8">

        {/* Back Button */}
        <Link
          to="/events"
          className="mb-6 inline-flex items-center gap-2 text-sm font-medium text-gray-600 transition hover:text-blue-600"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to Events
        </Link>

        {/* Event Card */}
        <article className="overflow-hidden rounded-2xl bg-white shadow-sm">

          {/* Poster */}
          <div className="w-full bg-gray-100">

            <img
              src={event.poster}
              alt={event.title}
              className="h-64 w-full object-cover sm:h-80 lg:h-[420px]"
            />

          </div>

          {/* Content */}
          <div className="p-6 sm:p-8 lg:p-10">

            {/* Status + Category */}
            <div className="mb-5 flex flex-wrap items-center gap-3">

              <span
                className={`rounded-full px-3 py-1 text-xs font-semibold ${
                  event.status === 'Ongoing'
                    ? 'bg-green-100 text-green-700'
                    : event.status === 'Upcoming'
                      ? 'bg-blue-100 text-blue-700'
                      : 'bg-gray-100 text-gray-700'
                }`}
              >
                {event.status}
              </span>

              <span className="rounded-full bg-gray-100 px-3 py-1 text-xs font-semibold text-gray-700">
                {event.category}
              </span>

            </div>

            {/* Title */}
            <h1 className="text-3xl font-bold leading-tight text-gray-900 sm:text-4xl">
              {event.title}
            </h1>

            {/* University */}
            <p className="mt-3 text-base font-medium text-gray-600">
              {event.university}
            </p>

            {/* Event Information */}
            <div className="mt-8 grid gap-4 border-y border-gray-200 py-6 sm:grid-cols-2 lg:grid-cols-4">

              {/* Date */}
              <div className="flex items-start gap-3">

                <div className="rounded-lg bg-blue-50 p-2">
                  <CalendarDays className="h-5 w-5 text-blue-600" />
                </div>

                <div>
                  <p className="text-xs text-gray-500">
                    Event Date
                  </p>

                  <p className="mt-1 text-sm font-semibold text-gray-800">
                    {event.date}
                  </p>
                </div>

              </div>

              {/* Time */}
              <div className="flex items-start gap-3">

                <div className="rounded-lg bg-blue-50 p-2">
                  <Clock className="h-5 w-5 text-blue-600" />
                </div>

                <div>
                  <p className="text-xs text-gray-500">
                    Time
                  </p>

                  <p className="mt-1 text-sm font-semibold text-gray-800">
                    {event.time}
                  </p>
                </div>

              </div>

              {/* Venue */}
              <div className="flex items-start gap-3">

                <div className="rounded-lg bg-blue-50 p-2">
                  <MapPin className="h-5 w-5 text-blue-600" />
                </div>

                <div>
                  <p className="text-xs text-gray-500">
                    Venue
                  </p>

                  <p className="mt-1 text-sm font-semibold text-gray-800">
                    {event.venue}
                  </p>
                </div>

              </div>

              {/* Deadline */}
              <div className="flex items-start gap-3">

                <div className="rounded-lg bg-red-50 p-2">
                  <CalendarDays className="h-5 w-5 text-red-500" />
                </div>

                <div>
                  <p className="text-xs text-gray-500">
                    Registration Deadline
                  </p>

                  <p className="mt-1 text-sm font-semibold text-gray-800">
                    {event.registrationDeadline}
                  </p>
                </div>

              </div>

            </div>

            {/* Description */}
            <section className="mt-8">

              <h2 className="text-xl font-bold text-gray-900">
                About the Event
              </h2>

              <p className="mt-4 leading-7 text-gray-600">
                {event.description}
              </p>

            </section>

            {/* Additional Information */}
            <section className="mt-10">

              <h2 className="text-xl font-bold text-gray-900">
                Event Information
              </h2>

              <div className="mt-5 grid gap-4 sm:grid-cols-2">

                {/* Eligibility */}
                <div className="rounded-xl bg-gray-50 p-5">

                  <h3 className="text-sm font-semibold text-gray-500">
                    Eligibility
                  </h3>

                  <p className="mt-2 text-sm leading-6 text-gray-700">
                    {event.eligibility}
                  </p>

                </div>

                {/* Prize */}
                <div className="rounded-xl bg-gray-50 p-5">

                  <div className="flex items-center gap-2">

                    <Trophy className="h-5 w-5 text-yellow-600" />

                    <h3 className="text-sm font-semibold text-gray-500">
                      Prize Pool
                    </h3>

                  </div>

                  <p className="mt-2 text-lg font-bold text-gray-900">
                    {event.prizePool}
                  </p>

                </div>

                {/* Organizer */}
                <div className="rounded-xl bg-gray-50 p-5">

                  <div className="flex items-center gap-2">

                    <UserRound className="h-5 w-5 text-gray-500" />

                    <h3 className="text-sm font-semibold text-gray-500">
                      Organizer
                    </h3>

                  </div>

                  <p className="mt-2 text-sm font-semibold text-gray-800">
                    {event.organizer}
                  </p>

                </div>

                {/* Contact */}
                <div className="rounded-xl bg-gray-50 p-5">

                  <h3 className="text-sm font-semibold text-gray-500">
                    Contact
                  </h3>

                  <p className="mt-2 break-all text-sm font-medium text-gray-800">
                    {event.contact}
                  </p>

                </div>

              </div>

            </section>

            {/* Registration */}
            <section className="mt-10 rounded-xl bg-blue-50 p-6">

              <h2 className="text-xl font-bold text-gray-900">
                Registration
              </h2>

              <p className="mt-2 text-sm text-gray-600">
                Registration closes on{' '}
                <span className="font-semibold">
                  {event.registrationDeadline}
                </span>
                .
              </p>

              <a
                href={event.registrationLink}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-5 inline-flex items-center gap-2 rounded-lg bg-blue-600 px-6 py-3 text-sm font-semibold text-white transition hover:bg-blue-700"
              >
                Register Now
                <ExternalLink className="h-4 w-4" />
              </a>

            </section>

            {/* External Links */}
            <section className="mt-8 border-t border-gray-200 pt-8">

              <h2 className="text-lg font-bold text-gray-900">
                Official Links
              </h2>

              <div className="mt-4 flex flex-wrap gap-3">

                {/* Website */}
                {event.officialWebsite && (
                  <a
                    href={event.officialWebsite}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-lg border border-gray-200 px-4 py-2.5 text-sm font-medium text-gray-700 transition hover:border-blue-300 hover:bg-blue-50 hover:text-blue-600"
                  >
                    <Globe className="h-4 w-4" />
                    Official Website
                  </a>
                )}

                {/* Facebook */}
                {event.facebookLink && (
                  <a
                    href={event.facebookLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-lg border border-gray-200 px-4 py-2.5 text-sm font-medium text-gray-700 transition hover:border-blue-300 hover:bg-blue-50 hover:text-blue-600"
                  >
                    <FaFacebook className="h-4 w-4" />
                    Facebook Page
                  </a>
                )}

              </div>

            </section>

          </div>

        </article>

      </main>

    </div>
  )
}

export default EventDetails