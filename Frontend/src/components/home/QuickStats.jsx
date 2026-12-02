function QuickStats() {
  return (
    <section className="border-y border-gray-200 bg-white">

      <div className="mx-auto grid max-w-6xl grid-cols-2 divide-x divide-gray-200 sm:grid-cols-4">

        <Stat number="100+" label="Events" />

        <Stat number="20+" label="Universities" />

        <Stat number="10+" label="Categories" />

        <Stat number="500+" label="Students" />

      </div>

    </section>
  )
}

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

export default QuickStats