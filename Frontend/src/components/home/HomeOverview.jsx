
import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import {
    CalendarDays,
    Users,
    Building2,
    Search,
    Send,
    Bell,
    ArrowRight
} from 'lucide-react'

const API_URL = import.meta.env.VITE_API_URL

const features = [
    {
        icon: Search,
        title: 'Discover Events',
        description: 'Find university contests, hackathons and workshops in one place.'
    },
    {
        icon: Bell,
        title: 'Stay Updated',
        description: 'Get notified about approved events and important updates.'
    },
    {
        icon: Send,
        title: 'Submit Events',
        description: 'Share your university events with students across Bangladesh.'
    }
]

function HomeOverview() {
    const [stats, setStats] = useState({
        total_events: 0,
        total_universities: 0,
        total_students: 0
    })

    const [loading, setLoading] = useState(true)

    useEffect(() => {
        const fetchStats = async () => {
            try {
                const response = await fetch(`${API_URL}/api/events/home-stats`)
                const data = await response.json()

                if (!response.ok || !data.success) {
                    throw new Error(data.message || 'Failed to load statistics.')
                }

                setStats(data.stats)
            } catch (error) {
                console.error('Homepage statistics error:', error)
            } finally {
                setLoading(false)
            }
        }

        fetchStats()
    }, [])

    const statItems = [
        {
            icon: CalendarDays,
            label: 'Approved Events',
            value: stats.total_events
        },
        {
            icon: Building2,
            label: 'Universities',
            value: stats.total_universities
        },
        {
            icon: Users,
            label: 'Students',
            value: stats.total_students
        }
    ]

    return (
        <section className='px-5 py-10 sm:px-6'>
            <div className='mx-auto max-w-5xl'>

                {/* Platform Statistics */}
                <div className='grid grid-cols-3 gap-3 border-y border-gray-200 py-5'>
                    {statItems.map(({ icon: Icon, label, value }) => (
                        <div
                            key={label}
                            className='flex flex-col items-center gap-2 text-center'
                        >
                            <Icon size={20} className='text-blue-600' />

                            <p className='text-lg font-bold text-gray-900'>
                                {loading ? '...' : value.toLocaleString()}
                            </p>

                            <p className='text-xs font-medium text-gray-600 sm:text-sm'>
                                {label}
                            </p>
                        </div>
                    ))}
                </div>

                {/* Why UniCompBD */}
                <div className='py-8 text-center'>
                    <h2 className='text-xl font-bold text-gray-900 sm:text-2xl'>
                        Everything University Events, In One Place
                    </h2>

                    <p className='mx-auto mt-2 max-w-2xl text-sm text-gray-600'>
                        UniCompBD helps students discover opportunities, stay informed
                        and participate in university events without missing updates.
                    </p>
                </div>

                {/* How It Works */}
                <div className='grid gap-4 sm:grid-cols-3'>
                    {features.map(({ icon: Icon, title, description }) => (
                        <div
                            key={title}
                            className='rounded-xl border border-gray-200 p-4'
                        >
                            <Icon size={21} className='text-blue-600' />

                            <h3 className='mt-3 text-sm font-semibold text-gray-900'>
                                {title}
                            </h3>

                            <p className='mt-1 text-xs leading-5 text-gray-600'>
                                {description}
                            </p>
                        </div>
                    ))}
                </div>

                {/* Home CTA */}
                <div className='mt-8 flex flex-col items-center justify-between gap-4 rounded-xl bg-blue-50 p-5 sm:flex-row'>
                    <div>
                        <h2 className='text-base font-bold text-gray-900'>
                            Ready to explore opportunities?
                        </h2>

                        <p className='mt-1 text-xs text-gray-600'>
                            Discover events or share your own university event.
                        </p>
                    </div>

                    <div className='flex gap-2'>
                        <Link
                            to='/events'
                            className='rounded-lg border border-blue-600 px-3 py-2 text-xs font-semibold text-blue-600 transition hover:bg-blue-100'
                        >
                            Explore Events
                        </Link>

                        <Link
                            to='/submit-event'
                            className='flex items-center gap-1 rounded-lg bg-blue-600 px-3 py-2 text-xs font-semibold text-white transition hover:bg-blue-700'
                        >
                            Submit Event
                            <ArrowRight size={14} />
                        </Link>
                    </div>
                </div>

            </div>
        </section>
    )
}

export default HomeOverview
