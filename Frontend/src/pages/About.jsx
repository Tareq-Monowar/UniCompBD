import {
  Bell,
  CalendarDays,
  CheckCircle2,
  Search,
  ShieldCheck,
  Users,
} from 'lucide-react'

function About() {
  return (
    <div className="min-h-screen bg-gray-50">

      {/* Hero Section */}
      <section className="bg-white">

        <div className="mx-auto max-w-6xl px-6 py-20 text-center">

          <div className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-2xl bg-blue-50">
            <CalendarDays className="h-8 w-8 text-blue-600" />
          </div>

          <h1 className="text-4xl font-bold tracking-tight text-gray-900 sm:text-5xl">
            About UniComp
            <span className="text-blue-600">BD</span>
          </h1>

          <p className="mx-auto mt-6 max-w-3xl text-lg leading-8 text-gray-600">
            UniCompBD is a centralized platform designed to help university
            students in Bangladesh discover contests, hackathons, workshops,
            seminars, olympiads, research competitions and other university
            events in one place.
          </p>

        </div>

      </section>

      {/* Problem Section */}
      <section className="bg-gray-50">

        <div className="mx-auto max-w-6xl px-6 py-16">

          <div className="grid gap-12 md:grid-cols-2 md:items-center">

            <div>

              <p className="text-sm font-semibold uppercase tracking-wider text-blue-600">
                The Problem
              </p>

              <h2 className="mt-3 text-3xl font-bold text-gray-900">
                Finding university events shouldn't be difficult.
              </h2>

              <p className="mt-5 leading-7 text-gray-600">
                Students often depend on Facebook groups, pages, club posts
                and individual university websites to find competitions and
                other events. Important announcements can easily get buried,
                and registration deadlines can be missed.
              </p>

            </div>

            <div className="grid gap-4 sm:grid-cols-2">

              <ProblemCard
                title="Missed Updates"
                description="Important event announcements can get lost among many social media posts."
              />

              <ProblemCard
                title="Scattered Information"
                description="Events are published across different university pages and platforms."
              />

              <ProblemCard
                title="Missed Deadlines"
                description="Students may discover an event after its registration deadline."
              />

              <ProblemCard
                title="No Central Platform"
                description="There is no single place to discover university events across Bangladesh."
              />

            </div>

          </div>

        </div>

      </section>

      {/* Solution */}
      <section className="bg-white">

        <div className="mx-auto max-w-6xl px-6 py-16">

          <div className="mx-auto max-w-3xl text-center">

            <p className="text-sm font-semibold uppercase tracking-wider text-blue-600">
              Our Solution
            </p>

            <h2 className="mt-3 text-3xl font-bold text-gray-900">
              Everything students need, in one place.
            </h2>

            <p className="mt-5 leading-7 text-gray-600">
              UniCompBD organizes university events into categories and
              provides an easy way to search, discover and explore upcoming,
              ongoing and past events.
            </p>

          </div>

          {/* Features */}
          <div className="mt-12 grid gap-6 md:grid-cols-3">

            <FeatureCard
              icon={<Search className="h-6 w-6 text-blue-600" />}
              title="Discover Events"
              description="Find contests, hackathons, workshops, seminars and other events from different universities."
            />

            <FeatureCard
              icon={<Bell className="h-6 w-6 text-blue-600" />}
              title="Never Miss a Deadline"
              description="Students can keep track of important event registration deadlines through reminders and notifications."
            />

            <FeatureCard
              icon={<ShieldCheck className="h-6 w-6 text-blue-600" />}
              title="Verified Information"
              description="Submitted events go through an admin verification process before becoming publicly available."
            />

          </div>

        </div>

      </section>

      {/* How It Works */}
      <section className="bg-gray-50">

        <div className="mx-auto max-w-6xl px-6 py-16">

          <div className="text-center">

            <p className="text-sm font-semibold uppercase tracking-wider text-blue-600">
              How It Works
            </p>

            <h2 className="mt-3 text-3xl font-bold text-gray-900">
              Simple for everyone
            </h2>

          </div>

          <div className="mt-12 grid gap-8 md:grid-cols-3">

            <StepCard
              number="01"
              title="Discover"
              description="Browse upcoming, ongoing and past university events."
            />

            <StepCard
              number="02"
              title="Explore"
              description="Open an event to see its complete information, eligibility, deadline and registration link."
            />

            <StepCard
              number="03"
              title="Participate"
              description="Visit the official registration link and take part in events that interest you."
            />

          </div>

        </div>

      </section>

      {/* Community */}
      <section className="bg-white">

        <div className="mx-auto max-w-6xl px-6 py-16">

          <div className="grid gap-10 md:grid-cols-2 md:items-center">

            <div>

              <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-blue-50">
                <Users className="h-6 w-6 text-blue-600" />
              </div>

              <h2 className="text-3xl font-bold text-gray-900">
                Built for the university community
              </h2>

              <p className="mt-5 leading-7 text-gray-600">
                UniCompBD is designed for students, university clubs,
                departments and event organizers. The platform makes it
                easier to share opportunities and helps students discover
                events beyond their own university.
              </p>

            </div>

            <div className="rounded-2xl border border-blue-100 bg-blue-50 p-8">

              <CheckCircle2 className="h-8 w-8 text-blue-600" />

              <h3 className="mt-5 text-xl font-bold text-gray-900">
                Our Goal
              </h3>

              <p className="mt-3 leading-7 text-gray-600">
                To create a reliable and organized event discovery platform
                where students across Bangladesh can find opportunities
                without depending on scattered announcements.
              </p>

            </div>

          </div>

        </div>

      </section>

      {/* Final CTA */}
      <section className="bg-blue-600">

        <div className="mx-auto max-w-4xl px-6 py-16 text-center">

          <h2 className="text-3xl font-bold text-white sm:text-4xl">
            Discover your next opportunity.
          </h2>

          <p className="mx-auto mt-4 max-w-2xl leading-7 text-blue-100">
            Explore university events, competitions and opportunities
            available across Bangladesh.
          </p>

          <a
            href="/events"
            className="mt-7 inline-block rounded-lg bg-white px-6 py-3 text-sm font-semibold text-blue-600 transition hover:bg-gray-100"
          >
            Explore Events
          </a>

        </div>

      </section>

    </div>
  )
}


/* -------------------------------- */
/* Problem Card                     */
/* -------------------------------- */

function ProblemCard({ title, description }) {
  return (
    <div className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm">

      <h3 className="font-semibold text-gray-900">
        {title}
      </h3>

      <p className="mt-2 text-sm leading-6 text-gray-600">
        {description}
      </p>

    </div>
  )
}


/* -------------------------------- */
/* Feature Card                     */
/* -------------------------------- */

function FeatureCard({ icon, title, description }) {
  return (
    <div className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-md">

      <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-blue-50">
        {icon}
      </div>

      <h3 className="mt-5 text-lg font-bold text-gray-900">
        {title}
      </h3>

      <p className="mt-3 text-sm leading-6 text-gray-600">
        {description}
      </p>

    </div>
  )
}


/* -------------------------------- */
/* Step Card                        */
/* -------------------------------- */

function StepCard({ number, title, description }) {
  return (
    <div className="relative rounded-xl bg-white p-7 shadow-sm">

      <span className="text-sm font-bold text-blue-600">
        {number}
      </span>

      <h3 className="mt-4 text-xl font-bold text-gray-900">
        {title}
      </h3>

      <p className="mt-3 leading-6 text-gray-600">
        {description}
      </p>

    </div>
  )
}

export default About