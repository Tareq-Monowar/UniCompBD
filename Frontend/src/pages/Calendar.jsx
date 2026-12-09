
import { useMemo, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import {
  CalendarDays,
  ChevronLeft,
  ChevronRight,
} from 'lucide-react'

import events from '../Data/events.json'

const weekDays = [
  'Sun',
  'Mon',
  'Tue',
  'Wed',
  'Thu',
  'Fri',
  'Sat',
]

function getEventDate(event) {
  const value = event.eventDate || event.date

  if (!value) return null

  // Handle YYYY-MM-DD without timezone shifting
  const isoMatch = String(value).match(
    /^(\d{4})-(\d{1,2})-(\d{1,2})/
  )

  if (isoMatch) {
    const [, year, month, day] = isoMatch

    const date = new Date(
      Number(year),
      Number(month) - 1,
      Number(day)
    )

    return Number.isNaN(date.getTime()) ? null : date
  }

  // Handle other parseable date strings
  const parsed = new Date(value)

  if (Number.isNaN(parsed.getTime())) return null

  return new Date(
    parsed.getFullYear(),
    parsed.getMonth(),
    parsed.getDate()
  )
}

function getStatusColor(status) {
  const normalized = status?.toLowerCase()

  if (normalized === 'ongoing') {
    return 'bg-green-100 text-green-700 border-green-200'
  }

  if (normalized === 'past') {
    return 'bg-gray-100 text-gray-600 border-gray-200'
  }

  return 'bg-blue-100 text-blue-700 border-blue-200'
}

function Calendar() {
  const location = useLocation()

  const basePath = location.pathname.startsWith('/student/')
    ? '/student'
    : location.pathname.startsWith('/admin/')
      ? '/admin'
      : ''

  const today = new Date()

  const [currentMonth, setCurrentMonth] = useState(
    new Date(today.getFullYear(), today.getMonth(), 1)
  )

  const year = currentMonth.getFullYear()
  const month = currentMonth.getMonth()

  const monthName = currentMonth.toLocaleString('en-US', {
    month: 'long',
  })

  const calendarDays = useMemo(() => {
    const firstDay = new Date(year, month, 1).getDay()
    const totalDays = new Date(year, month + 1, 0).getDate()

    const days = []

    for (let i = 0; i < firstDay; i++) {
      days.push(null)
    }

    for (let day = 1; day <= totalDays; day++) {
      days.push(day)
    }

    return days
  }, [year, month])

  const eventsByDate = useMemo(() => {
    const grouped = {}

    events.forEach((event) => {
      const date = getEventDate(event)

      if (!date) return

      if (
        date.getFullYear() !== year ||
        date.getMonth() !== month
      ) {
        return
      }

      const day = date.getDate()

      if (!grouped[day]) {
        grouped[day] = []
      }

      grouped[day].push(event)
    })

    return grouped
  }, [year, month])

  const goToPreviousMonth = () => {
    setCurrentMonth(
      new Date(year, month - 1, 1)
    )
  }

  const goToNextMonth = () => {
    setCurrentMonth(
      new Date(year, month + 1, 1)
    )
  }

  const goToToday = () => {
    setCurrentMonth(
      new Date(today.getFullYear(), today.getMonth(), 1)
    )
  }

  const isToday = (day) => {
    return (
      day === today.getDate() &&
      month === today.getMonth() &&
      year === today.getFullYear()
    )
  }

  const monthEvents = Object.values(eventsByDate).flat()

  return (
    <div className="min-h-screen bg-gray-50">

      {/* Header */}
      <section className="border-b bg-white">
        <div className="mx-auto max-w-7xl px-6 py-8">
          <div className="flex items-center gap-3">
            <div className="rounded-xl bg-blue-50 p-3">
              <CalendarDays className="h-6 w-6 text-blue-600" />
            </div>

            <div>
              <h1 className="text-2xl font-bold text-gray-900">
                Event Calendar
              </h1>

              <p className="mt-1 text-sm text-gray-500">
                Explore university events by date.
              </p>
            </div>
          </div>
        </div>
      </section>

      <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6">

        {/* Calendar Controls */}
        <div className="mb-6 flex flex-wrap items-center justify-between gap-4 rounded-xl bg-white p-5 shadow-sm">

          <div>
            <h2 className="text-xl font-bold text-gray-900">
              {monthName} {year}
            </h2>

            <p className="mt-1 text-sm text-gray-500">
              {monthEvents.length} events this month
            </p>
          </div>

          <div className="flex items-center gap-2">

            <button
              type="button"
              onClick={goToToday}
              className="rounded-lg border border-gray-300 px-4 py-2 text-sm font-medium text-gray-700 transition hover:bg-gray-50"
            >
              Today
            </button>

            <button
              type="button"
              onClick={goToPreviousMonth}
              aria-label="Previous month"
              className="rounded-lg border border-gray-300 p-2 text-gray-600 transition hover:bg-gray-50"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>

            <button
              type="button"
              onClick={goToNextMonth}
              aria-label="Next month"
              className="rounded-lg border border-gray-300 p-2 text-gray-600 transition hover:bg-gray-50"
            >
              <ChevronRight className="h-5 w-5" />
            </button>

          </div>
        </div>

        {/* Calendar Grid */}
        <div className="overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm">

          <div className="grid grid-cols-7 border-b border-gray-200 bg-gray-50">
            {weekDays.map((day) => (
              <div
                key={day}
                className="py-3 text-center text-xs font-semibold text-gray-600 sm:text-sm"
              >
                {day}
              </div>
            ))}
          </div>

          <div className="grid grid-cols-7">
            {calendarDays.map((day, index) => (
              <div
                key={`${year}-${month}-${index}`}
                className="min-h-28 border-b border-r border-gray-100 p-1.5 sm:min-h-36 sm:p-2"
              >
                {day && (
                  <>
                    <div className="mb-2">
                      <span
                        className={`inline-flex h-7 w-7 items-center justify-center rounded-full text-xs font-medium sm:text-sm ${
                          isToday(day)
                            ? 'bg-blue-600 text-white'
                            : 'text-gray-700'
                        }`}
                      >
                        {day}
                      </span>
                    </div>

                    <div className="space-y-1">
                      {(eventsByDate[day] || []).map((event) => (
                        <Link
                          key={event.id}
                          to={`${basePath}/events/${event.id}`}
                          title={event.title}
                          className={`block truncate rounded-md border px-1.5 py-1 text-[10px] font-medium transition hover:opacity-75 sm:text-xs ${getStatusColor(event.status)}`}
                        >
                          {event.title}
                        </Link>
                      ))}
                    </div>
                  </>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Legend */}
        <div className="mt-5 flex flex-wrap gap-4 rounded-xl bg-white p-4 text-xs text-gray-600 shadow-sm">
          <div className="flex items-center gap-2">
            <span className="h-3 w-3 rounded bg-blue-200" />
            Upcoming
          </div>

          <div className="flex items-center gap-2">
            <span className="h-3 w-3 rounded bg-green-200" />
            Ongoing
          </div>

          <div className="flex items-center gap-2">
            <span className="h-3 w-3 rounded bg-gray-200" />
            Past
          </div>
        </div>

        {/* Monthly Event List */}
        <section className="mt-8">
          <h2 className="mb-4 text-xl font-bold text-gray-900">
            Events in {monthName}
          </h2>

          {monthEvents.length > 0 ? (
            <div className="space-y-3">
              {monthEvents
                .slice()
                .sort((a, b) => getEventDate(a) - getEventDate(b))
                .map((event) => {
                  const eventDate = getEventDate(event)

                  return (
                    <Link
                      key={event.id}
                      to={`${basePath}/events/${event.id}`}
                      className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-gray-200 bg-white p-4 transition hover:border-blue-300 hover:shadow-sm"
                    >
                      <div>
                        <h3 className="font-semibold text-gray-900">
                          {event.title}
                        </h3>

                        <p className="mt-1 text-sm text-gray-500">
                          {event.university} • {event.category}
                        </p>
                      </div>

                      <div className="text-right">
                        <p className="text-sm font-semibold text-gray-800">
                          {eventDate.toLocaleDateString('en-US', {
                            day: 'numeric',
                            month: 'short',
                            year: 'numeric',
                          })}
                        </p>

                        <span className="text-xs text-gray-500">
                          {event.status}
                        </span>
                      </div>
                    </Link>
                  )
                })}
            </div>
          ) : (
            <div className="rounded-xl bg-white py-12 text-center shadow-sm">
              <CalendarDays className="mx-auto h-10 w-10 text-gray-300" />

              <p className="mt-3 text-sm text-gray-500">
                No events scheduled for this month.
              </p>
            </div>
          )}
        </section>

      </main>
    </div>
  )
}

export default Calendar
