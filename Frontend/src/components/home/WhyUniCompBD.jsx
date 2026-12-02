import {
  ArrowRight,
  Bell,
  Search,
  ShieldCheck,
  Users,
} from 'lucide-react'

import { Link } from 'react-router-dom'

function WhyUniCompBD() {
  return (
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
  )
}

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

export default WhyUniCompBD