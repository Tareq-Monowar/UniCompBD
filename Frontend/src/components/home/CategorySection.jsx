import {
  Code2,
  Database,
  FlaskConical,
  GraduationCap,
  Lightbulb,
  Trophy,
} from 'lucide-react'

import { Link } from 'react-router-dom'

const categories = [
  {
    name: 'Programming',
    icon: Code2,
  },
  {
    name: 'Hackathon',
    icon: Trophy,
  },
  {
    name: 'Datathon',
    icon: Database,
  },
  {
    name: 'Research',
    icon: FlaskConical,
  },
  {
    name: 'Olympiad',
    icon: GraduationCap,
  },
  {
    name: 'Workshop',
    icon: Lightbulb,
  },
]

function CategorySection() {
  return (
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
                className="group rounded-2xl border border-gray-200 bg-white p-5 text-center shadow-sm transition hover:-translate-y-1 hover:border-blue-200 hover:shadow-md"
              >

                <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-xl bg-blue-50">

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
  )
}

export default CategorySection