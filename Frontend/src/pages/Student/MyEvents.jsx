import {
  CalendarDays,
  Clock,
  Edit3,
  MapPin,
  Plus,
  Search,
} from 'lucide-react'

import { Link } from 'react-router-dom'
import events from '../../Data/events.json'

function MyEvents() {

  /*
    Temporary demo user.

    Later this will come from:
    AuthContext / JWT / Backend
  */
  const currentUserId = 1

  /*
    Only events submitted by current user
    will be displayed.
  */
  const myEvents = events.filter(
    (event) => event.submittedBy === currentUserId
  )

  return (
    <div className="min-h-screen bg-gray-50">

      <div className="mx-auto max-w-7xl px-6 py-10">

        {/* ========================================= */}
        {/* PAGE HEADER */}
        {/* ========================================= */}

        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">

          <div>

            <p className="text-sm font-semibold text-blue-600">
              Student Dashboard
            </p>

            <h1 className="mt-1 text-3xl font-bold text-gray-900">
              My Events
            </h1>

            <p className="mt-2 text-gray-600">
              Manage the events you have submitted.
            </p>

          </div>

          <Link
            to="/submit-event"
            className="inline-flex w-fit items-center gap-2 rounded-xl bg-blue-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-blue-700"
          >
            <Plus className="h-4 w-4" />

            Submit New Event
          </Link>

        </div>


        {/* ========================================= */}
        {/* EVENT COUNT */}
        {/* ========================================= */}

        <div className="mt-8 rounded-xl border border-gray-200 bg-white p-5 shadow-sm">

          <p className="text-sm text-gray-500">
            Total Submitted Events
          </p>

          <p className="mt-1 text-3xl font-bold text-gray-900">
            {myEvents.length}
          </p>

        </div>


        {/* ========================================= */}
        {/* EVENTS */}
        {/* ========================================= */}

        <div className="mt-8">

          {myEvents.length === 0 ? (

            /* ===================================== */
            /* NO EVENTS */
            /* ===================================== */

            <div className="rounded-2xl border border-dashed border-gray-300 bg-white px-6 py-16 text-center">

              <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-gray-100">

                <CalendarDays className="h-7 w-7 text-gray-400" />

              </div>

              <h2 className="mt-5 text-xl font-bold text-gray-900">
                You haven't submitted any events yet
              </h2>

              <p className="mx-auto mt-2 max-w-md text-sm text-gray-500">
                Have an interesting university event?
                Submit it to UniCompBD and help other students
                discover it.
              </p>

              <Link
                to="/submit-event"
                className="mt-6 inline-flex items-center gap-2 rounded-xl bg-blue-600 px-5 py-3 text-sm font-semibold text-white hover:bg-blue-700"
              >
                <Plus className="h-4 w-4" />

                Submit Event
              </Link>

            </div>

          ) : (

            /* ===================================== */
            /* EVENT LIST */
            /* ===================================== */

            <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">

              {myEvents.map((event) => (

                <MyEventCard
                  key={event.id}
                  event={event}
                />

              ))}

            </div>

          )}

        </div>

      </div>

    </div>
  )
}


/* ================================================= */
/* EVENT CARD */
/* ================================================= */

function MyEventCard({ event }) {

  const statusStyle = {
    Pending: 'bg-yellow-50 text-yellow-700',
    Approved: 'bg-green-50 text-green-700',
    Rejected: 'bg-red-50 text-red-700',
  }

  return (
    <div className="overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm transition hover:shadow-md">

      {/* Poster */}

      {event.poster ? (

        <img
          src={event.poster}
          alt={event.title}
          className="h-44 w-full object-cover"
        />

      ) : (

        <div className="flex h-44 items-center justify-center bg-gray-100">

          <CalendarDays className="h-10 w-10 text-gray-400" />

        </div>

      )}


      {/* Content */}

      <div className="p-5">

        {/* Status */}

        <div className="flex items-center justify-between">

          <span className="rounded-full bg-blue-50 px-3 py-1 text-xs font-semibold text-blue-600">
            {event.category}
          </span>

          <span
            className={`rounded-full px-3 py-1 text-xs font-semibold ${
              statusStyle[event.status] ||
              'bg-gray-100 text-gray-600'
            }`}
          >
            {event.status}
          </span>

        </div>


        {/* Title */}

        <h2 className="mt-4 text-xl font-bold leading-7 text-gray-900">
          {event.title}
        </h2>


        {/* Information */}

        <div className="mt-4 space-y-2">

          <div className="flex items-center gap-2 text-sm text-gray-500">

            <CalendarDays className="h-4 w-4" />

            {event.date}

          </div>


          <div className="flex items-center gap-2 text-sm text-gray-500">

            <Clock className="h-4 w-4" />

            {event.time}

          </div>


          <div className="flex items-center gap-2 text-sm text-gray-500">

            <MapPin className="h-4 w-4" />

            {event.university}

          </div>

        </div>


        {/* Actions */}

        <div className="mt-5 flex gap-3 border-t border-gray-100 pt-4">

          <Link
            to={`/events/${event.id}`}
            className="flex-1 rounded-lg border border-gray-200 px-4 py-2 text-center text-sm font-medium text-gray-700 transition hover:bg-gray-50"
          >
            View
          </Link>

          <Link
            to={`/edit-event/${event.id}`}
            className="flex flex-1 items-center justify-center gap-2 rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium text-white transition hover:bg-blue-700"
          >
            <Edit3 className="h-4 w-4" />

            Edit
          </Link>

        </div>

      </div>

    </div>
  )
}

export default MyEvents