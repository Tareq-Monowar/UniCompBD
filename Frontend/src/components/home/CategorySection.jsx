
import { useEffect, useState } from 'react'
import {
    Code2,
    Database,
    FlaskConical,
    GraduationCap,
    Lightbulb,
    Trophy,
    Tag
} from 'lucide-react'

import { Link } from 'react-router-dom'

const API_URL = import.meta.env.VITE_API_URL

const categoryIcons = {
    programming: Code2,
    hackathon: Trophy,
    datathon: Database,
    research: FlaskConical,
    olympiad: GraduationCap,
    workshop: Lightbulb
}

function CategorySection() {
    const [categories, setCategories] = useState([])
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState('')

    useEffect(() => {
        const fetchCategories = async () => {
            try {
                const response = await fetch(`${API_URL}/api/categories`)
                const data = await response.json()

                if (!response.ok || !data.success) {
                    throw new Error(data.message || 'Failed to load categories.')
                }

                setCategories(data.categories || [])
            } catch (err) {
                setError(err.message)
            } finally {
                setLoading(false)
            }
        }

        fetchCategories()
    }, [])

    return (
        <section className='bg-white'>
            <div className='mx-auto max-w-7xl px-5 py-10 sm:px-6 sm:py-12'>

                <div className='mb-6 text-center'>
                    <p className='text-xs font-semibold uppercase tracking-wider text-blue-600'>
                        Explore
                    </p>

                    <h2 className='mt-1 text-2xl font-bold text-gray-900'>
                        Browse by Category
                    </h2>

                    <p className='mt-1 text-sm text-gray-500'>
                        Find opportunities based on your interests.
                    </p>
                </div>

                {loading ? (
                    <p className='py-6 text-center text-sm text-gray-500'>
                        Loading categories...
                    </p>
                ) : error ? (
                    <p className='py-6 text-center text-sm text-red-500'>
                        {error}
                    </p>
                ) : categories.length > 0 ? (
                    <div className='grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6'>
                        {categories.map((category) => {
                            const Icon =
                                categoryIcons[category.name.toLowerCase()] || Tag

                            return (
                                <Link
                                    key={category.id}
                                    to={`/events?category_id=${category.id}`}
                                    className='group flex items-center gap-3 rounded-xl border border-gray-200 p-3 transition hover:border-blue-200 hover:bg-blue-50'
                                >
                                    <div className='flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-blue-50 transition group-hover:bg-white'>
                                        <Icon className='h-5 w-5 text-blue-600' />
                                    </div>

                                    <span className='text-sm font-medium text-gray-700 group-hover:text-blue-600'>
                                        {category.name}
                                    </span>
                                </Link>
                            )
                        })}
                    </div>
                ) : (
                    <p className='py-6 text-center text-sm text-gray-500'>
                        No categories available.
                    </p>
                )}

            </div>
        </section>
    )
}

export default CategorySection
