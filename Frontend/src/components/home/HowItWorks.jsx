function HowItWorks() {
  return (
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

        <div className="mt-12 grid gap-8 md:grid-cols-3">

          <Step
            number="01"
            title="Discover"
            text="Browse upcoming and ongoing university events."
          />

          <Step
            number="02"
            title="Explore"
            text="Open an event to see its complete information and deadline."
          />

          <Step
            number="03"
            title="Participate"
            text="Visit the official registration link and join the event."
          />

        </div>

      </div>

    </section>
  )
}

function Step({ number, title, text }) {
  return (
    <div className="rounded-2xl border border-gray-200 bg-gray-50 p-7 text-center">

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

export default HowItWorks