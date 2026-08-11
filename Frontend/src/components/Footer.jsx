function Footer() {
  return (
    <footer className="border-t border-gray-200 bg-gray-950 text-white">
      <div className="mx-auto max-w-7xl px-6 py-10">

        <div className="grid gap-8 md:grid-cols-4">

          {/* Brand */}
          <div>
            <h2 className="text-2xl font-bold">
              UniComp<span className="text-blue-400">BD</span>
            </h2>

            <p className="mt-3 text-sm leading-6 text-gray-400">
              Discover university contests, hackathons, workshops,
              seminars, fests and other events across Bangladesh.
            </p>
          </div>

          {/* Platform */}
          <div>
            <h3 className="font-semibold">
              Platform
            </h3>

            <ul className="mt-4 space-y-2 text-sm text-gray-400">
              <li>Upcoming Events</li>
              <li>Categories</li>
              <li>Universities</li>
              <li>Calendar</li>
            </ul>
          </div>

          {/* Community */}
          <div>
            <h3 className="font-semibold">
              Community
            </h3>

            <ul className="mt-4 space-y-2 text-sm text-gray-400">
              <li>Submit Event</li>
              <li>Student Dashboard</li>
              <li>Notifications</li>
              <li>About Us</li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="font-semibold">
              UniCompBD
            </h3>

            <p className="mt-4 text-sm leading-6 text-gray-400">
              One platform for every university event.
            </p>
          </div>

        </div>

        <div className="mt-10 border-t border-gray-800 pt-6 text-center text-sm text-gray-500">
          © 2026 UniCompBD. All rights reserved.
        </div>

      </div>
    </footer>
  )
}

export default Footer