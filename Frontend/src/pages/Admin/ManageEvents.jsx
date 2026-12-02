
import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import {
  Search,
  CheckCircle,
  XCircle,
  Trash2,
  ExternalLink,
} from 'lucide-react'
import initialEvents from '../../Data/events.json'

function ManageEvents() {
  const [events, setEvents] = useState(() =>
    initialEvents.map((event) => ({
      ...event,
      reviewStatus:
        event.reviewStatus ||
        (event.status === 'Pending'
          ? 'Pending'
          : event.status === 'Rejected'
            ? 'Rejected'
            : 'Approved'),
    }))
  )

  const [search, setSearch] = useState('')
  const [filter, setFilter] = useState('All')

  const filteredEvents = useMemo(() => {
    return events.filter((event) => {
      const matchesSearch =
        event.title.toLowerCase().includes(search.toLowerCase()) ||
        event.university.toLowerCase().includes(search.toLowerCase())

      const matchesFilter =
        filter === 'All' || event.reviewStatus === filter

      return matchesSearch && matchesFilter
    })
  }, [events, search, filter])

  const updateStatus = (id, newStatus) => {
    setEvents((prev) =>
      prev.map((event) =>
        event.id === id
          ? { ...event, reviewStatus: newStatus }
          : event
      )
    )
  }

  const deleteEvent = (id) => {
    const shouldDelete = window.confirm(
      'Are you sure you want to delete this event?'
    )

    if (!shouldDelete) return

    setEvents((prev) => prev.filter((event) => event.id !== id))
  }

  const getStatusStyle = (status) => {
    switch (status) {
      case 'Approved':
        return 'bg-green-100 text-green-700'
      case 'Pending':
        return 'bg-yellow-100 text-yellow-700'
      case 'Rejected':
        return 'bg-red-100 text-red-700'
      default:
        return 'bg-gray-100 text-gray-700'
    }
  }

  return (
    <div className="space-y-6">

      {/* Heading */}
      <div>
        <h1 className="text-2xl font-bold text-gray-900">
          Manage Events
        </h1>
        <p className="mt-1 text-sm text-gray-500">
          Review, approve, reject, and manage submitted events.
        </p>
      </div>

      {/* Search and Filter */}
      <div className="flex flex-col gap-4 rounded-xl border border-gray-200 bg-white p-4 sm:flex-row">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-3 h-5 w-5 text-gray-400" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search by event or university..."
            className="w-full rounded-lg border border-gray-200 py-2.5 pl-10 pr-4 text-sm outline-none focus:border-green-500"
          />
        </div>

        <select
          value={filter}
          onChange={(e) => setFilter(e.target.value)}
          className="rounded-lg border border-gray-200 px-4 py-2.5 text-sm outline-none focus:border-green-500"
        >
          <option value="All">All Events</option>
          <option value="Pending">Pending</option>
          <option value="Approved">Approved</option>
          <option value="Rejected">Rejected</option>
        </select>
      </div>

      {/* Event Table */}
      <section className="overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm">
        <div className="flex items-center justify-between border-b border-gray-200 p-5">
          <h2 className="font-bold text-gray-900">
            Events ({filteredEvents.length})
          </h2>
        </div>

        {filteredEvents.length > 0 ? (
          <div className="overflow-x-auto">
            <table className="w-full min-w-[900px] text-left">
              <thead className="bg-gray-50 text-xs uppercase text-gray-500">
                <tr>
                  <th className="px-5 py-4 font-semibold">Event</th>
                  <th className="px-5 py-4 font-semibold">University</th>
                  <th className="px-5 py-4 font-semibold">Date</th>
                  <th className="px-5 py-4 font-semibold">Review Status</th>
                  <th className="px-5 py-4 font-semibold">Actions</th>
                </tr>
              </thead>

              <tbody className="divide-y divide-gray-100">
                {filteredEvents.map((event) => (
                  <tr key={event.id} className="hover:bg-gray-50">
                    <td className="px-5 py-4">
                      <p className="font-semibold text-gray-800">
                        {event.title}
                      </p>
                      <p className="mt-1 text-xs text-gray-500">
                        {event.category}
                      </p>
                    </td>

                    <td className="px-5 py-4 text-sm text-gray-600">
                      {event.university}
                    </td>

                    <td className="px-5 py-4 text-sm text-gray-600">
                      {event.date || 'Not specified'}
                    </td>

                    <td className="px-5 py-4">
                      <span
                        className={`rounded-full px-3 py-1 text-xs font-semibold ${getStatusStyle(event.reviewStatus)}`}
                      >
                        {event.reviewStatus}
                      </span>
                    </td>

                    <td className="px-5 py-4">
                      <div className="flex items-center gap-2">
                        <Link
                          to={`/events/${event.id}`}
                          title="View event"
                          className="rounded-lg border border-gray-200 p-2 text-gray-600 hover:bg-gray-100"
                        >
                          <ExternalLink className="h-4 w-4" />
                        </Link>

                        {event.reviewStatus !== 'Approved' && (
                          <button
                            onClick={() => updateStatus(event.id, 'Approved')}
                            title="Approve event"
                            className="rounded-lg border border-green-200 p-2 text-green-600 hover:bg-green-50"
                          >
                            <CheckCircle className="h-4 w-4" />
                          </button>
                        )}

                        {event.reviewStatus !== 'Rejected' && (
                          <button
                            onClick={() => updateStatus(event.id, 'Rejected')}
                            title="Reject event"
                            className="rounded-lg border border-red-200 p-2 text-red-600 hover:bg-red-50"
                          >
                            <XCircle className="h-4 w-4" />
                          </button>
                        )}

                        <button
                          onClick={() => deleteEvent(event.id)}
                          title="Delete event"
                          className="rounded-lg border border-gray-200 p-2 text-gray-500 hover:bg-red-50 hover:text-red-600"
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
          <div className="p-10 text-center text-sm text-gray-500">
            No events found.
          </div>
        )}
      </section>
    </div>
  )
}

export default ManageEvents
