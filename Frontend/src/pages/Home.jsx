import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import {
  ArrowRight,
  Bell,
  CalendarDays,
  ChevronRight,
  Clock,
  Code2,
  Database,
  FlaskConical,
  GraduationCap,
  Lightbulb,
  MapPin,
  Search,
  ShieldCheck,
  Trophy,
  Users,
} from 'lucide-react'

const upcomingEvents = [
  {
    id: 1,
    title: 'SUST CSE Fest 2026',
    category: 'Hackathon',
    university: 'SUST',
    date: '18 Aug 2026',
    time: '10:00 AM',
  },
  {
    id: 2,
    title: 'ICPC Dhaka Regional 2026',
    category: 'Programming Contest',
    university: 'DU',
    date: '20 Aug 2026',
    time: '09:00 AM',
  },
  {
    id: 3,
    title: 'BUET Datathon 2026',
    category: 'Datathon',
    university: 'BUET',
    date: '22 Aug 2026',
    time: '10:00 AM',
  },
]

const categories = [
  {
    name: 'Programming',
    icon: Code2,
    color: 'blue',
  },
  {
    name: 'Hackathon',
    icon: Trophy,
    color: 'purple',
  },
  {
    name: 'Datathon',
    icon: Database,
    color: 'green',
  },
  {
    name: 'Research',
    icon: FlaskConical,
    color: 'orange',
  },
  {
    name: 'Olympiad',
    icon: GraduationCap,
    color: 'red',
  },
  {
    name: 'Workshop',
    icon: Lightbulb,
    color: 'yellow',
  },
]

function Home() {
  const navigate = useNavigate()

  const [search, setSearch] = useState('')

  const handleSearch = (e) => {
    e.preventDefault()

    if (!search.trim()) {
      navigate('/events')
      return
    }

    // Later this can be connected with backend search
    navigate(`/events?search=${encodeURIComponent(search.trim())}`)
  }

  return (
    <div className="min-h-screen bg-gray-50">

      {/* ================================================== */}
      {/* HERO SECTION */}
      {/* ================================================== */}

      <section className="relative overflow-hidden bg-white">

        {/* Background decoration */}
        <div className="pointer-events-none absolute -left-32 -top-32 h-80 w-80 rounded-full bg-blue-100 opacity-50 blur-3xl" />

        <div className="pointer-events-none absolute -right-32 top-20 h-96 w-96 rounded-full bg-indigo-100 opacity-50 blur-3xl" />

        <div className="relative mx-auto max-w-7xl px-6 py-20 sm:py-24 lg:py-28">

          <div className="mx-auto max-w-4xl text-center">

            {/* Small badge */}
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-blue-100 bg-blue-50 px-4 py-2 text-sm font-medium text-blue-700">

              <span className="h-2 w-2 animate-pulse rounded-full bg-blue-600" />

              Discover university opportunities across Bangladesh

            </div>

            {/* Heading */}
            <h1 className="text-4xl font-extrabold tracking-tight text-gray-900 sm:text-5xl lg:text-6xl">

              Discover Every

              <span className="block text-blue-600">
                University Event
              </span>

            </h1>

            <p className="mx-auto mt-6 max-w-2xl text-base leading-7 text-gray-600 sm:text-lg">
              Find hackathons, programming contests, datathons,
              workshops, olympiads, research competitions and more —
              all in one place.
            </p>

            {/* Search */}
            <form
              onSubmit={handleSearch}
              className="mx-auto mt-9 flex max-w-2xl flex-col gap-3 sm:flex-row"
            >

              <div className="relative flex-1">

                <Search className="absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-gray-400" />

                <input
                  type="text"
                  placeholder="Search events, competitions..."
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  className="h-13 w-full rounded-xl border border-gray-200 bg-white pl-12 pr-4 text-sm text-gray-800 shadow-sm outline-none transition focus:border-blue-500 focus:ring-4 focus:ring-blue-100"
                />

              </div>

              <button
                type="submit"
                className="h-13 rounded-xl bg-blue-600 px-7 text-sm font-semibold text-white shadow-sm transition hover:bg-blue-700 hover:shadow-md"
              >
                Search Events
              </button>

            </form>

            {/* Hero buttons */}
            <div className="mt-6 flex flex-wrap justify-center gap-3">

              <Link
                to="/events"
                className="inline-flex items-center gap-2 rounded-xl bg-gray-900 px-6 py-3 text-sm font-semibold text-white transition hover:bg-gray-800"
              >
                Browse All Events
                <ArrowRight className="h-4 w-4" />
              </Link>

              <Link
                to="/submit-event"
                className="inline-flex items-center gap-2 rounded-xl border border-gray-200 bg-white px-6 py-3 text-sm font-semibold text-gray-700 transition hover:bg-gray-50"
              >
                Submit an Event
              </Link>

            </div>

          </div>

        </div>

      </section>


      {/* ================================================== */}
      {/* QUICK STATS */}
      {/* ================================================== */}

      <section className="border-y border-gray-200 bg-white">

        <div className="mx-auto grid max-w-6xl grid-cols-2 divide-x divide-gray-200 sm:grid-cols-4">

          <Stat
            number="100+"
            label="Events"
          />

          <Stat
            number="20+"
            label="Universities"
          />

          <Stat
            number="10+"
            label="Categories"
          />

          <Stat
            number="500+"
            label="Students"
          />

        </div>

      </section>


      {/* ================================================== */}
      {/* UPCOMING EVENTS */}
      {/* ================================================== */}

      <section className="bg-gray-50">

        <div className="mx-auto max-w-7xl px-6 py-16 lg:py-20">

          {/* Section Header */}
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
              className="hidden items-center gap-1 text-sm font-semibold text-blue-600 transition hover:text-blue-700 sm:flex"
            >
              See All
              <ChevronRight className="h-4 w-4" />
            </Link>

          </div>


          {/* Event Cards */}
          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">

            {upcomingEvents.map((event) => (

              <Link
                key={event.id}
                to={`/events/${event.id}`}
                className="group rounded-2xl border border-gray-200 bg-white p-5 shadow-sm transition duration-300 hover:-translate-y-1 hover:border-blue-200 hover:shadow-lg"
              >

                {/* Date */}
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


                {/* Bottom info */}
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


          {/* Mobile See All */}
          <div className="mt-6 text-center sm:hidden">

            <Link
              to="/events"
              className="inline-flex items-center gap-1 text-sm font-semibold text-blue-600"
            >
              See All Events
              <ArrowRight className="h-4 w-4" />
            </Link>

          </div>

        </div>

      </section>


      {/* ================================================== */}
      {/* CATEGORIES */}
      {/* ================================================== */}

      <section className="bg-white">

        <div className="mx-auto max-w-7xl px-6 py-16 lg:py-20">

          <div className="text-center">

            <p className="text-sm font-semibold uppercase tracking-wider text-blue-600">
              Explore
            </p>

            <h2 className="mt-2 text-3xl font-bold text-gray-900">
              Browse by Category
            </h2>

            <p className="mx-auto mt-3 max-w-2xl text-gray-600">
              Find opportunities based on your interests.
            </p>

          </div>


          <div className="mt-10 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">

            {categories.map((category) => {

              const Icon = category.icon

              return (
                <Link
                  key={category.name}
                  to="/events"
                  className="group rounded-2xl border border-gray-200 bg-white p-5 text-center shadow-sm transition duration-300 hover:-translate-y-1 hover:border-blue-200 hover:shadow-md"
                >

                  <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-xl bg-blue-50 transition group-hover:bg-blue-100">

                    <Icon className="h-6 w-6 text-blue-600" />

                  </div>

                  <p className="mt-4 text-sm font-semibold text-gray-800 group-hover:text-blue-600">
                    {category.name}
                  </p>

                </Link>
              )
            })}

          </div>

        </div>

      </section>


      {/* ================================================== */}
      {/* WHY UNICOMPBD */}
      {/* ================================================== */}

      <section className="bg-gray-50">

        <div className="mx-auto max-w-7xl px-6 py-16 lg:py-20">

          <div className="grid gap-12 lg:grid-cols-2 lg:items-center">

            {/* Left */}
            <div>

              <p className="text-sm font-semibold uppercase tracking-wider text-blue-600">
                Why UniCompBD?
              </p>

              <h2 className="mt-3 text-3xl font-bold leading-tight text-gray-900 sm:text-4xl">
                Stop searching everywhere.
                <span className="block text-blue-600">
                  Start discovering.
                </span>
              </h2>

              <p className="mt-5 max-w-xl leading-7 text-gray-600">
                UniCompBD brings scattered university event information
                into one organized platform, making it easier for students
                to discover and participate in valuable opportunities.
              </p>

              <Link
                to="/about"
                className="mt-7 inline-flex items-center gap-2 font-semibold text-blue-600 hover:text-blue-700"
              >
                Learn more about UniCompBD
                <ArrowRight className="h-4 w-4" />
              </Link>

            </div>


            {/* Right */}
            <div className="grid gap-4 sm:grid-cols-2">

              <WhyCard
                icon={<Search className="h-6 w-6 text-blue-600" />}
                title="Easy Discovery"
                text="Find events from different universities in one place."
              />

              <WhyCard
                icon={<Bell className="h-6 w-6 text-blue-600" />}
                title="Deadline Awareness"
                text="Keep track of important registration deadlines."
              />

              <WhyCard
                icon={<ShieldCheck className="h-6 w-6 text-blue-600" />}
                title="Verified Events"
                text="Events are reviewed before being published."
              />

              <WhyCard
                icon={<Users className="h-6 w-6 text-blue-600" />}
                title="Student Community"
                text="Connect students with opportunities beyond their campus."
              />

            </div>

          </div>

        </div>

      </section>


      {/* ================================================== */}
      {/* HOW IT WORKS */}
      {/* ================================================== */}

      <section className="bg-white">

        <div className="mx-auto max-w-6xl px-6 py-16 lg:py-20">

          <div className="text-center">

            <p className="text-sm font-semibold uppercase tracking-wider text-blue-600">
              Simple Process
            </p>

            <h2 className="mt-2 text-3xl font-bold text-gray-900">
              How UniCompBD Works
            </h2>

          </div>


          <div className="relative mt-12 grid gap-8 md:grid-cols-3">

            <HowItWorks
              number="01"
              title="Discover"
              text="Browse upcoming and ongoing university events."
            />

            <HowItWorks
              number="02"
              title="Explore"
              text="Open an event to see its complete information and deadline."
            />

            <HowItWorks
              number="03"
              title="Participate"
              text="Visit the official registration link and join the event."
            />

          </div>

        </div>

      </section>


      {/* ================================================== */}
      {/* FINAL CTA */}
      {/* ================================================== */}

      <section className="bg-blue-600">

        <div className="mx-auto max-w-4xl px-6 py-16 text-center sm:py-20">

          <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-white/10">

            <CalendarDays className="h-7 w-7 text-white" />

          </div>

          <h2 className="mt-6 text-3xl font-bold text-white sm:text-4xl">
            Your next opportunity is waiting.
          </h2>

          <p className="mx-auto mt-4 max-w-2xl leading-7 text-blue-100">
            Explore competitions, hackathons, workshops and other
            university events across Bangladesh.
          </p>

          <Link
            to="/events"
            className="mt-7 inline-flex items-center gap-2 rounded-xl bg-white px-7 py-3.5 text-sm font-semibold text-blue-600 transition hover:bg-gray-100"
          >
            Explore Events
            <ArrowRight className="h-4 w-4" />
          </Link>

        </div>

      </section>

    </div>
  )
}


/* ================================================== */
/* STAT COMPONENT */
/* ================================================== */

function Stat({ number, label }) {
  return (
    <div className="px-4 py-7 text-center">

      <p className="text-2xl font-bold text-gray-900 sm:text-3xl">
        {number}
      </p>

      <p className="mt-1 text-sm text-gray-500">
        {label}
      </p>

    </div>
  )
}


/* ================================================== */
/* WHY CARD */
/* ================================================== */

function WhyCard({ icon, title, text }) {
  return (
    <div className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-md">

      <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-50">
        {icon}
      </div>

      <h3 className="mt-4 font-bold text-gray-900">
        {title}
      </h3>

      <p className="mt-2 text-sm leading-6 text-gray-600">
        {text}
      </p>

    </div>
  )
}


/* ================================================== */
/* HOW IT WORKS */
/* ================================================== */

function HowItWorks({ number, title, text }) {
  return (
    <div className="relative rounded-2xl border border-gray-200 bg-gray-50 p-7 text-center">

      <span className="text-sm font-bold text-blue-600">
        {number}
      </span>

      <h3 className="mt-3 text-xl font-bold text-gray-900">
        {title}
      </h3>

      <p className="mt-3 text-sm leading-6 text-gray-600">
        {text}
      </p>

    </div>
  )
}

export default Home