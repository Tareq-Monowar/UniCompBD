
import { useEffect, useState } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { ArrowLeft, Upload, X, LoaderCircle } from 'lucide-react'

const API_URL = import.meta.env.VITE_API_URL

const initialFormData = {
    title: '',
    description: '',
    uni_id: '',
    category_id: '',
    venue: '',
    organizer: '',
    event_date: '',
    registration_start_date: '',
    registration_deadline: '',
    registration_link: '',
    contact: '',
    facebook_link: ''
}

// Keep PostgreSQL DATE values as YYYY-MM-DD strings
const getDateString = (value) => {
    if (!value) return ''

    return String(value).slice(0, 10)
}

function getList(data, key) {
    return data[key] || data.data?.[key] || data.data || []
}

function SubmitEvent() {
    const navigate = useNavigate()
    const location = useLocation()

    const editId = new URLSearchParams(location.search).get('edit')
    const isEditMode = Boolean(editId)

    const [formData, setFormData] = useState(initialFormData)
    const [universities, setUniversities] = useState([])
    const [categories, setCategories] = useState([])
    const [poster, setPoster] = useState(null)
    const [existingPoster, setExistingPoster] = useState('')
    const [loading, setLoading] = useState(false)
    const [pageLoading, setPageLoading] = useState(true)
    const [error, setError] = useState('')
    const [success, setSuccess] = useState('')

    // ==========================================
    // Load Universities, Categories and Event Data
    // ==========================================

    useEffect(() => {
        const loadData = async () => {
            try {
                setPageLoading(true)
                setError('')

                const token = localStorage.getItem('token')

                if (!token) {
                    navigate('/login')
                    return
                }

                const [
                    universityResponse,
                    categoryResponse
                ] = await Promise.all([
                    fetch(`${API_URL}/api/universities`),
                    fetch(`${API_URL}/api/categories`)
                ])

                const universityData = await universityResponse.json()
                const categoryData = await categoryResponse.json()

                if (!universityResponse.ok) {
                    throw new Error(
                        universityData.message ||
                        'Could not load universities.'
                    )
                }

                if (!categoryResponse.ok) {
                    throw new Error(
                        categoryData.message ||
                        'Could not load categories.'
                    )
                }

                setUniversities(
                    getList(universityData, 'universities')
                )

                setCategories(
                    getList(categoryData, 'categories')
                )

                // Load existing event in edit mode
                if (editId) {
                    const myEventsResponse = await fetch(
                        `${API_URL}/api/events/my-events`,
                        {
                            headers: {
                                Authorization: `Bearer ${token}`
                            }
                        }
                    )

                    const myEventsData = await myEventsResponse.json()

                    if (!myEventsResponse.ok) {
                        throw new Error(
                            myEventsData.message ||
                            'Could not load your events.'
                        )
                    }

                    const myEvents =
                        myEventsData.events ||
                        myEventsData.data?.events ||
                        []

                    const selectedEvent = myEvents.find(
                        (event) =>
                            String(event.id) === String(editId)
                    )

                    if (!selectedEvent) {
                        throw new Error(
                            'Event not found or you are not allowed to edit it.'
                        )
                    }

                    setFormData({
                        title: selectedEvent.title || '',
                        description: selectedEvent.description || '',
                        uni_id: String(selectedEvent.uni_id || ''),
                        category_id: String(selectedEvent.category_id || ''),
                        venue: selectedEvent.venue || '',
                        organizer: selectedEvent.organizer || '',

                        // Keep date values as YYYY-MM-DD
                        event_date: getDateString(
                            selectedEvent.event_date
                        ),

                        registration_start_date: getDateString(
                            selectedEvent.registration_start_date
                        ),

                        registration_deadline: getDateString(
                            selectedEvent.registration_deadline
                        ),

                        registration_link:
                            selectedEvent.registration_link || '',

                        contact: selectedEvent.contact || '',

                        facebook_link:
                            selectedEvent.facebook_link || ''
                    })

                    setExistingPoster(
                        selectedEvent.poster_url || ''
                    )
                }
            } catch (err) {
                setError(err.message)
            } finally {
                setPageLoading(false)
            }
        }

        loadData()
    }, [editId, navigate])

    // ==========================================
    // Handle Input Changes
    // ==========================================

    const handleChange = (e) => {
        const { name, value } = e.target

        setFormData((previous) => ({
            ...previous,
            [name]: value
        }))
    }

    // ==========================================
    // Handle Poster Upload
    // ==========================================

    const handlePosterChange = (e) => {
        const file = e.target.files?.[0]

        if (!file) return

        if (!['image/jpeg', 'image/png'].includes(file.type)) {
            setError('Only JPG and PNG images are allowed.')
            e.target.value = ''
            return
        }

        if (file.size > 5 * 1024 * 1024) {
            setError('Poster size must be less than 5 MB.')
            e.target.value = ''
            return
        }

        setError('')
        setPoster(file)
    }

    // ==========================================
    // Handle Form Submission
    // ==========================================

    const handleSubmit = async (e) => {
        e.preventDefault()

        setError('')
        setSuccess('')

        // Validate required dates
        if (
            !formData.event_date ||
            !formData.registration_start_date ||
            !formData.registration_deadline
        ) {
            setError('Please provide all required dates.')
            return
        }

        // Validate date order
        // YYYY-MM-DD string comparison is safe here
        if (
            formData.registration_start_date >
                formData.registration_deadline ||
            formData.registration_deadline >
                formData.event_date
        ) {
            setError(
                'Date order must be: Registration Start, Registration Deadline, Event Date.'
            )
            return
        }

        try {
            setLoading(true)

            const token = localStorage.getItem('token')

            if (!token) {
                navigate('/login')
                return
            }

            const body = new FormData()

            Object.entries(formData).forEach(([key, value]) => {
                // Date values are appended directly as YYYY-MM-DD
                body.append(key, value)
            })

            if (poster) {
                body.append('poster', poster)
            }

            const response = await fetch(
                isEditMode
                    ? `${API_URL}/api/events/${editId}`
                    : `${API_URL}/api/events`,
                {
                    method: isEditMode ? 'PUT' : 'POST',
                    headers: {
                        Authorization: `Bearer ${token}`
                    },
                    body
                }
            )

            const data = await response.json()

            if (!response.ok) {
                throw new Error(
                    data.message || 'Could not save event.'
                )
            }

            setSuccess(
                isEditMode
                    ? 'Event updated successfully. It is waiting for admin approval.'
                    : 'Event submitted successfully. It is waiting for admin approval.'
            )

            if (isEditMode) {
                setTimeout(() => {
                    navigate('/student/my-events')
                }, 1200)
            } else {
                setFormData(initialFormData)
                setPoster(null)
                setExistingPoster('')
            }
        } catch (err) {
            setError(err.message)
        } finally {
            setLoading(false)
        }
    }

    // ==========================================
    // Page Loading
    // ==========================================

    if (pageLoading) {
        return (
            <div className='flex min-h-100 items-center justify-center'>
                <LoaderCircle className='h-8 w-8 animate-spin text-blue-600' />
            </div>
        )
    }

    const inputClass =
        'mt-2 w-full rounded-lg border border-gray-300 px-4 py-3 text-sm outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100'

    // ==========================================
    // Main UI
    // ==========================================

    return (
        <div className='mx-auto max-w-4xl px-4 py-8 sm:px-6'>
            <Link
                to='/student/my-events'
                className='mb-6 inline-flex items-center gap-2 text-sm font-medium text-gray-600 hover:text-blue-600'
            >
                <ArrowLeft size={18} />
                Back to My Events
            </Link>

            <div className='mb-8'>
                <h1 className='text-3xl font-bold text-gray-900'>
                    {isEditMode ? 'Edit Event' : 'Submit an Event'}
                </h1>

                <p className='mt-2 text-gray-500'>
                    {isEditMode
                        ? 'Update your event information.'
                        : 'Share your university event with students across Bangladesh.'}
                </p>
            </div>

            {error && (
                <div className='mb-5 rounded-lg bg-red-50 p-4 text-sm text-red-700'>
                    {error}
                </div>
            )}

            {success && (
                <div className='mb-5 rounded-lg bg-green-50 p-4 text-sm text-green-700'>
                    {success}
                </div>
            )}

            <form
                onSubmit={handleSubmit}
                className='space-y-6 rounded-2xl border border-gray-200 bg-white p-5 shadow-sm sm:p-8'
            >
                {/* Event Title */}

                <div>
                    <label className='text-sm font-semibold text-gray-700'>
                        Event Title *
                    </label>

                    <input
                        name='title'
                        value={formData.title}
                        onChange={handleChange}
                        className={inputClass}
                        placeholder='Enter event title'
                        required
                    />
                </div>

                {/* Description */}

                <div>
                    <label className='text-sm font-semibold text-gray-700'>
                        Description *
                    </label>

                    <textarea
                        name='description'
                        value={formData.description}
                        onChange={handleChange}
                        rows={5}
                        className={inputClass}
                        placeholder='Describe your event'
                        required
                    />
                </div>

                {/* University and Category */}

                <div className='grid gap-5 sm:grid-cols-2'>
                    <div>
                        <label className='text-sm font-semibold text-gray-700'>
                            University *
                        </label>

                        <select
                            name='uni_id'
                            value={formData.uni_id}
                            onChange={handleChange}
                            className={inputClass}
                            required
                        >
                            <option value=''>Select University</option>

                            {universities.map((university) => (
                                <option
                                    key={university.id}
                                    value={university.id}
                                >
                                    {university.name}
                                </option>
                            ))}
                        </select>
                    </div>

                    <div>
                        <label className='text-sm font-semibold text-gray-700'>
                            Category *
                        </label>

                        <select
                            name='category_id'
                            value={formData.category_id}
                            onChange={handleChange}
                            className={inputClass}
                            required
                        >
                            <option value=''>Select Category</option>

                            {categories.map((category) => (
                                <option
                                    key={category.id}
                                    value={category.id}
                                >
                                    {category.name}
                                </option>
                            ))}
                        </select>
                    </div>
                </div>

                {/* Venue and Organizer */}

                <div className='grid gap-5 sm:grid-cols-2'>
                    <div>
                        <label className='text-sm font-semibold text-gray-700'>
                            Venue *
                        </label>

                        <input
                            name='venue'
                            value={formData.venue}
                            onChange={handleChange}
                            className={inputClass}
                            placeholder='Event venue'
                            required
                        />
                    </div>

                    <div>
                        <label className='text-sm font-semibold text-gray-700'>
                            Organizer
                        </label>

                        <input
                            name='organizer'
                            value={formData.organizer}
                            onChange={handleChange}
                            className={inputClass}
                            placeholder='Organizing club or department'
                        />
                    </div>
                </div>

                {/* Event and Registration Dates */}

                <div className='grid gap-5 sm:grid-cols-2'>
                    <div>
                        <label className='text-sm font-semibold text-gray-700'>
                            Event Date *
                        </label>

                        <input
                            type='date'
                            name='event_date'
                            value={formData.event_date}
                            onChange={handleChange}
                            className={inputClass}
                            required
                        />
                    </div>

                    <div>
                        <label className='text-sm font-semibold text-gray-700'>
                            Registration Start Date *
                        </label>

                        <input
                            type='date'
                            name='registration_start_date'
                            value={formData.registration_start_date}
                            onChange={handleChange}
                            className={inputClass}
                            required
                        />
                    </div>

                    <div>
                        <label className='text-sm font-semibold text-gray-700'>
                            Registration Deadline *
                        </label>

                        <input
                            type='date'
                            name='registration_deadline'
                            value={formData.registration_deadline}
                            onChange={handleChange}
                            className={inputClass}
                            required
                        />
                    </div>
                </div>

                {/* Registration Link */}

                <div>
                    <label className='text-sm font-semibold text-gray-700'>
                        Registration Link *
                    </label>

                    <input
                        type='url'
                        name='registration_link'
                        value={formData.registration_link}
                        onChange={handleChange}
                        className={inputClass}
                        placeholder='https://example.com/register'
                        required
                    />
                </div>

                {/* Contact and Facebook */}

                <div className='grid gap-5 sm:grid-cols-2'>
                    <div>
                        <label className='text-sm font-semibold text-gray-700'>
                            Contact
                        </label>

                        <input
                            name='contact'
                            value={formData.contact}
                            onChange={handleChange}
                            className={inputClass}
                            placeholder='Email or phone number'
                        />
                    </div>

                    <div>
                        <label className='text-sm font-semibold text-gray-700'>
                            Facebook Link
                        </label>

                        <input
                            type='url'
                            name='facebook_link'
                            value={formData.facebook_link}
                            onChange={handleChange}
                            className={inputClass}
                            placeholder='https://facebook.com/...'
                        />
                    </div>
                </div>

                {/* Event Poster */}

                <div>
                    <label className='text-sm font-semibold text-gray-700'>
                        Event Poster
                    </label>

                    {poster ? (
                        <div className='mt-3 flex items-center justify-between rounded-lg border border-gray-200 p-3'>
                            <span className='truncate text-sm text-gray-700'>
                                {poster.name}
                            </span>

                            <button
                                type='button'
                                onClick={() => setPoster(null)}
                                className='text-red-500'
                            >
                                <X size={18} />
                            </button>
                        </div>
                    ) : (
                        <div className='mt-2'>
                            {existingPoster && (
                                <img
                                    src={`${API_URL}${existingPoster}`}
                                    alt='Current poster'
                                    className='mb-4 h-40 rounded-lg object-contain'
                                />
                            )}

                            <label
                                htmlFor='poster'
                                className='flex cursor-pointer flex-col items-center rounded-xl border-2 border-dashed border-gray-300 px-6 py-8 hover:border-blue-400 hover:bg-blue-50'
                            >
                                <Upload className='mb-3 h-8 w-8 text-gray-400' />

                                <span className='text-sm font-medium text-gray-700'>
                                    Upload Event Poster
                                </span>

                                <span className='mt-1 text-xs text-gray-500'>
                                    PNG or JPG, maximum 5 MB
                                </span>

                                <input
                                    id='poster'
                                    type='file'
                                    accept='image/png,image/jpeg'
                                    onChange={handlePosterChange}
                                    className='hidden'
                                />
                            </label>
                        </div>
                    )}
                </div>

                {/* Form Buttons */}

                <div className='flex flex-col-reverse gap-3 border-t border-gray-100 pt-6 sm:flex-row sm:justify-end'>
                    <Link
                        to='/student/my-events'
                        className='rounded-lg border border-gray-300 px-6 py-3 text-center text-sm font-semibold text-gray-700 hover:bg-gray-50'
                    >
                        Cancel
                    </Link>

                    <button
                        type='submit'
                        disabled={loading}
                        className='inline-flex items-center justify-center gap-2 rounded-lg bg-blue-600 px-6 py-3 text-sm font-semibold text-white hover:bg-blue-700 disabled:opacity-60'
                    >
                        {loading && (
                            <LoaderCircle
                                size={17}
                                className='animate-spin'
                            />
                        )}

                        {loading
                            ? 'Please wait...'
                            : isEditMode
                                ? 'Update Event'
                                : 'Submit Event'}
                    </button>
                </div>
            </form>
        </div>
    )
}

export default SubmitEvent
