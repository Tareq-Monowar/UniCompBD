
import { useEffect, useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import {
  Search,
  Check,
  X,
  Trash2,
  ExternalLink,
  UserRound,
  CalendarDays,
} from 'lucide-react'
import initialEvents from '../../Data/events.json'

const STORAGE_KEY = 'unicom_events'

function getInitialEvents() {
  try {
    const savedEvents = localStorage.getItem(STORAGE_KEY)

    const events = savedEvents
      ? JSON.parse(savedEvents)
      : initialEvents

    return events.map((event) => ({
      ...event,
      // Never use event.status for reviewStatus
      reviewStatus: event.reviewStatus || 'Pending',
    }))
  } catch (error) {
    console.error('Failed to load events:', error)
    return initialEvents.map((event) => ({
      ...event,
      reviewStatus: event.reviewStatus || 'Pending',
    }))
  }
}

function ManageEvents() {
  const [events, setEvents] = useState(getInitialEvents)
  const [search, setSearch] = useState('')
  const [filter, setFilter] = useState('All')

  // Save events whenever they change
  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(events))
  }, [events])

  // Search and filter
  const filteredEvents = useMemo(() => {
    return events.filter((event) => {
      const searchText = search.toLowerCase()

      const matchesSearch =
        event.title?.toLowerCase().includes(searchText) ||
        event.university?.toLowerCase().includes(searchText) ||
        event.submittedByName?.toLowerCase().includes(searchText) ||
        event.submittedByEmail?.toLowerCase().includes(searchText) ||
        event.category?.toLowerCase().includes(searchText)

      const matchesFilter =
        filter === 'All' || event.reviewStatus === filter

      return matchesSearch && matchesFilter
    })
  }, [events, search, filter])

  // Accept or Reject an event
  const updateStatus = (id, newStatus) => {
    setEvents((prev) =>
      prev.map((event) =>
        event.id === id
          ? { ...event, reviewStatus: newStatus }
          : event
      )
    )
  }

  // Delete event
  const deleteEvent = (id) => {
    const shouldDelete = window.confirm(
      'Are you sure you want to delete this event?'
    )

    if (!shouldDelete) return

    setEvents((prev) => prev.filter((event) => event.id !== id))
  }

  // Status styles
  const getStatusStyle = (status) => {
    switch (status) {
      case 'Approved':
        return 'bg-green-50 text-green-700 ring-1 ring-green-200'

      case 'Pending':
        return 'bg-amber-50 text-amber-700 ring-1 ring-amber-200'

      case 'Rejected':
        return 'bg-red-50 text-red-700 ring-1 ring-red-200'

      default:
        return 'bg-gray-50 text-gray-600 ring-1 ring-gray-200'
    }
  }

  // Status counts
  const statusCounts = {
    All: events.length,
    Pending: events.filter(
      (event) => event.reviewStatus === 'Pending'
    ).length,
    Approved: events.filter(
      (event) => event.reviewStatus === 'Approved'
    ).length,
    Rejected: events.filter(
      (event) => event.reviewStatus === 'Rejected'
    ).length,
  }

  return (
    <div className="space-y-6">

      {/* Heading */}
      <div>
        <h1 className="text-2xl font-bold text-gray-900">
          Manage Events
        </h1>

        <p className="mt-1 text-sm text-gray-500">
          Review submitted events and manage their approval status.
        </p>
      </div>

      {/* Status Overview */}
      <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
        {[
          { label: 'All Events', value: statusCounts.All },
          { label: 'Pending', value: statusCounts.Pending },
          { label: 'Approved', value: statusCounts.Approved },
          { label: 'Rejected', value: statusCounts.Rejected },
        ].map((item) => (
          <div
            key={item.label}
            className="rounded-xl border border-gray-200 bg-white p-4"
          >
            <p className="text-sm text-gray-500">
              {item.label}
            </p>

            <p className="mt-2 text-2xl font-bold text-gray-900">
              {item.value}
            </p>
          </div>
        ))}
      </div>

      {/* Search and Filter */}
      <div className="flex flex-col gap-4 rounded-xl border border-gray-200 bg-white p-4 sm:flex-row">

        <div className="relative flex-1">
          <Search className="absolute left-3 top-3 h-5 w-5 text-gray-400" />

          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search event, university, category or student..."
            className="w-full rounded-lg border border-gray-200 py-2.5 pl-10 pr-4 text-sm outline-none focus:border-green-500 focus:ring-2 focus:ring-green-100"
          />
        </div>

        <select
          value={filter}
          onChange={(e) => setFilter(e.target.value)}
          className="rounded-lg border border-gray-200 px-4 py-2.5 text-sm outline-none focus:border-green-500"
        >
          <option value="All">All Events ({statusCounts.All})</option>
          <option value="Pending">Pending ({statusCounts.Pending})</option>
          <option value="Approved">Approved ({statusCounts.Approved})</option>
          <option value="Rejected">Rejected ({statusCounts.Rejected})</option>
        </select>
      </div>

      {/* Events Table */}
      <section className="overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm">

        <div className="flex items-center justify-between border-b border-gray-200 p-5">
          <div>
            <h2 className="font-bold text-gray-900">
              Submitted Events
            </h2>

            <p className="mt-1 text-xs text-gray-500">
              {filteredEvents.length} events found
            </p>
          </div>
        </div>

        {filteredEvents.length > 0 ? (
          <div className="overflow-x-auto">
            <table className="w-full min-w-250 text-left">

              <thead className="bg-gray-50 text-xs uppercase text-gray-500">
                <tr>
                  <th className="px-5 py-4 font-semibold">
                    Event Details
                  </th>

                  <th className="px-5 py-4 font-semibold">
                    Submitted By
                  </th>

                  <th className="px-5 py-4 font-semibold">
                    Event Date
                  </th>

                  <th className="px-5 py-4 font-semibold">
                    Review Status
                  </th>

                  <th className="px-5 py-4 text-center font-semibold">
                    Actions
                  </th>
                </tr>
              </thead>

              <tbody className="divide-y divide-gray-100">
                {filteredEvents.map((event) => (
                  <tr
                    key={event.id}
                    className="transition hover:bg-gray-50"
                  >

                    {/* Event Details */}
                    <td className="px-5 py-4">
                      <p className="font-semibold text-gray-800">
                        {event.title}
                      </p>

                      <p className="mt-1 text-xs text-gray-500">
                        {event.category} · {event.university}
                      </p>
                    </td>

                    {/* Submitted By */}
                    <td className="px-5 py-4">
                      <div className="flex items-center gap-2.5">

                        <div className="flex h-9 w-9 items-center justify-center rounded-full bg-green-50 text-green-700">
                          <UserRound className="h-4 w-4" />
                        </div>

                        <div>
                          <p className="text-sm font-semibold text-gray-800">
                            {event.submittedByName || 'Unknown Student'}
                          </p>

                          <p className="text-xs text-gray-500">
                            {event.submittedByEmail || 'Email not available'}
                          </p>
                        </div>

                      </div>
                    </td>

                    {/* Event Date */}
                    <td className="px-5 py-4">
                      <div className="flex items-center gap-2 text-sm text-gray-600">
                        <CalendarDays className="h-4 w-4 text-gray-400" />

                        {event.date || event.eventDate || 'Not specified'}
                      </div>
                    </td>

                    {/* Review Status */}
                    <td className="px-5 py-4">
                      <span
                        className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-semibold ${getStatusStyle(event.reviewStatus)}`}
                      >
                        <span className="h-1.5 w-1.5 rounded-full bg-current" />

                        {event.reviewStatus}
                      </span>
                    </td>

                    {/* Actions */}
                    <td className="px-5 py-4">
                      <div className="flex items-center justify-center gap-2">

                        {/* View */}
                        <Link
                          to={`/admin/events/${event.id}`}
                          title="View event details"
                          className="inline-flex items-center gap-1.5 rounded-lg border border-gray-200 px-3 py-2 text-xs font-medium text-gray-600 transition hover:bg-gray-100"
                        >
                          <ExternalLink className="h-3.5 w-3.5" />
                          View
                        </Link>

                        {/* Accept and Reject */}
                        {event.reviewStatus === 'Pending' && (
                          <>
                            <button
                              onClick={() =>
                                updateStatus(event.id, 'Approved')
                              }
                              title="Accept event"
                              className="inline-flex items-center gap-1.5 rounded-lg bg-green-600 px-3 py-2 text-xs font-semibold text-white transition hover:bg-green-700"
                            >
                              <Check className="h-3.5 w-3.5" />
                              Accept
                            </button>

                            <button
                              onClick={() =>
                                updateStatus(event.id, 'Rejected')
                              }
                              title="Reject event"
                              className="inline-flex items-center gap-1.5 rounded-lg border border-red-200 px-3 py-2 text-xs font-semibold text-red-600 transition hover:bg-red-50"
                            >
                              <X className="h-3.5 w-3.5" />
                              Reject
                            </button>
                          </>
                        )}

                        {/* Delete */}
                        <button
                          onClick={() => deleteEvent(event.id)}
                          title="Delete event"
                          className="rounded-lg border border-gray-200 p-2 text-gray-500 transition hover:border-red-200 hover:bg-red-50 hover:text-red-600"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>

                      </div>
                    </td>

                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <div className="p-12 text-center">
            <p className="font-medium text-gray-700">
              No events found
            </p>

            <p className="mt-1 text-sm text-gray-500">
              Try changing your search or filter.
            </p>
          </div>
        )}

      </section>
    </div>
  )
}

export default ManageEvents
