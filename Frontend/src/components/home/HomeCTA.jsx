import { ArrowRight, CalendarDays } from 'lucide-react'
import { Link } from 'react-router-dom'

function HomeCTA() {
  return (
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
  )
}

export default HomeCTA