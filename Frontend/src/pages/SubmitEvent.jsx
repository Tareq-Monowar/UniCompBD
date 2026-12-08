import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Upload, X } from 'lucide-react'

function SubmitEvent() {
  const navigate = useNavigate()

  const [formData, setFormData] = useState({
    title: '',
    description: '',
    university: '',
    category: '',
    venue: '',
    eventDate: '',
    registrationDeadline: '',
    registrationLink: '',
    officialWebsite: '',
    facebookLink: '',
    contact: '',
    tags: '',
  })

  const [poster, setPoster] = useState(null)
  const [message, setMessage] = useState('')
  const [loading, setLoading] = useState(false)

  // Handle normal input changes
  const handleChange = (e) => {
    const { name, value } = e.target

    setFormData((previous) => ({
      ...previous,
      [name]: value,
    }))
  }

  // Handle poster upload
  const handlePosterChange = (e) => {
    const file = e.target.files[0]

    if (file) {
      setPoster(file)
    }
  }

  // Remove selected poster
  const removePoster = () => {
    setPoster(null)
  }

  // Submit form
  const handleSubmit = async (e) => {
    e.preventDefault()

    setMessage('')

    /*
      Temporary authentication check.

      Later this will come from AuthContext:

      const { user } = useAuth()

      For now we are checking localStorage.
    */

    const token = localStorage.getItem('token')
    const role = localStorage.getItem('role')

    // Guest → Login
   if (!token) {
    navigate('/login', {
      state: { from: '/student/submit-event' },
    })
    return
  }

  // Only students can submit events
  if (role !== 'Student') {
    setMessage('Only students are allowed to submit events.')
    return
  }


    setLoading(true)

    const submissionData = {
      ...formData,
      poster,
    }

    console.log('Event Submission:', submissionData)

    /*
      Backend API will be connected here later.

      Example:

      const formDataToSend = new FormData()

      Object.entries(formData).forEach(([key, value]) => {
        formDataToSend.append(key, value)
      })

      formDataToSend.append('poster', poster)

      await axios.post(
        '/api/events/submit',
        formDataToSend,
        {
          headers: {
            Authorization: `Bearer ${token}`,
            'Content-Type': 'multipart/form-data',
          },
        }
      )
    */

    setTimeout(() => {
      setLoading(false)
      setMessage(
        'Event submitted successfully. It will be reviewed by an admin.'
      )

      // Clear form
      setFormData({
        title: '',
        description: '',
        university: '',
        category: '',
        venue: '',
        eventDate: '',
        registrationDeadline: '',
        registrationLink: '',
        officialWebsite: '',
        facebookLink: '',
        contact: '',
        tags: '',
      })

      setPoster(null)
    }, 1000)
  }

  return (
    <div className="min-h-screen bg-gray-50 px-4 py-12">

      <div className="mx-auto max-w-4xl">

        {/* Page Header */}
        <div className="mb-8 text-center">

          <h1 className="text-3xl font-bold text-gray-900 sm:text-4xl">
            Submit an Event
          </h1>

          <p className="mx-auto mt-3 max-w-2xl text-gray-600">
            Share a university contest, hackathon, workshop, seminar,
            fest or other event with the UniCompBD community.
          </p>

        </div>

        {/* Form Card */}
        <div className="rounded-2xl bg-white p-6 shadow-sm sm:p-8">

          <form onSubmit={handleSubmit}>

            {/* Basic Information */}
            <div className="mb-8">

              <h2 className="mb-5 border-b border-gray-200 pb-3 text-xl font-semibold text-gray-900">
                Basic Information
              </h2>

              <div className="space-y-5">

                {/* Title */}
                <div>
                  <label
                    htmlFor="title"
                    className="mb-2 block text-sm font-medium text-gray-700"
                  >
                    Event Title <span className="text-red-500">*</span>
                  </label>

                  <input
                    id="title"
                    name="title"
                    type="text"
                    value={formData.title}
                    onChange={handleChange}
                    placeholder="Enter event title"
                    required
                    className="w-full rounded-lg border border-gray-300 px-4 py-2.5 text-sm outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                  />
                </div>

                {/* Description */}
                <div>
                  <label
                    htmlFor="description"
                    className="mb-2 block text-sm font-medium text-gray-700"
                  >
                    Description <span className="text-red-500">*</span>
                  </label>

                  <textarea
                    id="description"
                    name="description"
                    value={formData.description}
                    onChange={handleChange}
                    placeholder="Describe the event..."
                    rows="5"
                    required
                    className="w-full resize-none rounded-lg border border-gray-300 px-4 py-3 text-sm outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                  />
                </div>

                {/* University + Category */}
                <div className="grid gap-5 md:grid-cols-2">

                  {/* University */}
                  <div>
                    <label
                      htmlFor="university"
                      className="mb-2 block text-sm font-medium text-gray-700"
                    >
                      University <span className="text-red-500">*</span>
                    </label>

                    <select
                      id="university"
                      name="university"
                      value={formData.university}
                      onChange={handleChange}
                      required
                      className="w-full rounded-lg border border-gray-300 bg-white px-4 py-2.5 text-sm outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                    >
                      <option value="">
                        Select University
                      </option>

                      <option value="SUST">
                        Shahjalal University of Science and Technology
                      </option>

                      <option value="DU">
                        University of Dhaka
                      </option>

                      <option value="BUET">
                        Bangladesh University of Engineering and Technology
                      </option>

                      <option value="KUET">
                        Khulna University of Engineering & Technology
                      </option>

                      <option value="RUET">
                        Rajshahi University of Engineering & Technology
                      </option>

                      <option value="CUET">
                        Chittagong University of Engineering & Technology
                      </option>

                      <option value="Other">
                        Other
                      </option>

                    </select>
                  </div>

                  {/* Category */}
                  <div>
                    <label
                      htmlFor="category"
                      className="mb-2 block text-sm font-medium text-gray-700"
                    >
                      Category <span className="text-red-500">*</span>
                    </label>

                    <select
                      id="category"
                      name="category"
                      value={formData.category}
                      onChange={handleChange}
                      required
                      className="w-full rounded-lg border border-gray-300 bg-white px-4 py-2.5 text-sm outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                    >
                      <option value="">
                        Select Category
                      </option>

                      <option value="Programming Contest">
                        Programming Contest
                      </option>

                      <option value="Hackathon">
                        Hackathon
                      </option>

                      <option value="Datathon">
                        Datathon
                      </option>

                      <option value="CTF">
                        CTF
                      </option>

                      <option value="AI Competition">
                        AI Competition
                      </option>

                      <option value="Olympiad">
                        Olympiad
                      </option>

                      <option value="Workshop">
                        Workshop
                      </option>

                      <option value="Seminar">
                        Seminar
                      </option>

                      <option value="Conference">
                        Conference
                      </option>

                      <option value="Research Competition">
                        Research Competition
                      </option>

                      <option value="Festival">
                        Festival
                      </option>

                      <option value="Other">
                        Other
                      </option>

                    </select>
                  </div>

                </div>

              </div>

            </div>

            {/* Date & Venue */}
            <div className="mb-8">

              <h2 className="mb-5 border-b border-gray-200 pb-3 text-xl font-semibold text-gray-900">
                Event Information
              </h2>

              <div className="grid gap-5 md:grid-cols-2">

                {/* Venue */}
                <div>
                  <label
                    htmlFor="venue"
                    className="mb-2 block text-sm font-medium text-gray-700"
                  >
                    Venue
                  </label>

                  <input
                    id="venue"
                    name="venue"
                    type="text"
                    value={formData.venue}
                    onChange={handleChange}
                    placeholder="Event venue"
                    className="w-full rounded-lg border border-gray-300 px-4 py-2.5 text-sm outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                  />
                </div>

                {/* Event Date */}
                <div>
                  <label
                    htmlFor="eventDate"
                    className="mb-2 block text-sm font-medium text-gray-700"
                  >
                    Event Date <span className="text-red-500">*</span>
                  </label>

                  <input
                    id="eventDate"
                    name="eventDate"
                    type="date"
                    value={formData.eventDate}
                    onChange={handleChange}
                    required
                    className="w-full rounded-lg border border-gray-300 px-4 py-2.5 text-sm outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                  />
                </div>

                {/* Registration Deadline */}
                <div>
                  <label
                    htmlFor="registrationDeadline"
                    className="mb-2 block text-sm font-medium text-gray-700"
                  >
                    Registration Deadline{' '}
                    <span className="text-red-500">*</span>
                  </label>

                  <input
                    id="registrationDeadline"
                    name="registrationDeadline"
                    type="date"
                    value={formData.registrationDeadline}
                    onChange={handleChange}
                    required
                    className="w-full rounded-lg border border-gray-300 px-4 py-2.5 text-sm outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                  />
                </div>

                {/* Contact */}
                <div>
                  <label
                    htmlFor="contact"
                    className="mb-2 block text-sm font-medium text-gray-700"
                  >
                    Contact Information
                  </label>

                  <input
                    id="contact"
                    name="contact"
                    type="text"
                    value={formData.contact}
                    onChange={handleChange}
                    placeholder="Email or phone number"
                    className="w-full rounded-lg border border-gray-300 px-4 py-2.5 text-sm outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                  />
                </div>

              </div>

            </div>

            {/* Links */}
            <div className="mb-8">

              <h2 className="mb-5 border-b border-gray-200 pb-3 text-xl font-semibold text-gray-900">
                Event Links
              </h2>

              <div className="space-y-5">

                {/* Registration Link */}
                <div>
                  <label
                    htmlFor="registrationLink"
                    className="mb-2 block text-sm font-medium text-gray-700"
                  >
                    Registration Link{' '}
                    <span className="text-red-500">*</span>
                  </label>

                  <input
                    id="registrationLink"
                    name="registrationLink"
                    type="url"
                    value={formData.registrationLink}
                    onChange={handleChange}
                    placeholder="https://..."
                    required
                    className="w-full rounded-lg border border-gray-300 px-4 py-2.5 text-sm outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                  />
                </div>

                {/* Official Website */}
                <div>
                  <label
                    htmlFor="officialWebsite"
                    className="mb-2 block text-sm font-medium text-gray-700"
                  >
                    Official Website
                  </label>

                  <input
                    id="officialWebsite"
                    name="officialWebsite"
                    type="url"
                    value={formData.officialWebsite}
                    onChange={handleChange}
                    placeholder="https://..."
                    className="w-full rounded-lg border border-gray-300 px-4 py-2.5 text-sm outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                  />
                </div>

                {/* Facebook */}
                <div>
                  <label
                    htmlFor="facebookLink"
                    className="mb-2 block text-sm font-medium text-gray-700"
                  >
                    Facebook Event/Page Link
                  </label>

                  <input
                    id="facebookLink"
                    name="facebookLink"
                    type="url"
                    value={formData.facebookLink}
                    onChange={handleChange}
                    placeholder="https://facebook.com/..."
                    className="w-full rounded-lg border border-gray-300 px-4 py-2.5 text-sm outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                  />
                </div>

              </div>

            </div>

            {/* Poster */}
            <div className="mb-8">

              <h2 className="mb-5 border-b border-gray-200 pb-3 text-xl font-semibold text-gray-900">
                Event Poster
              </h2>

              {!poster ? (
                <label
                  htmlFor="poster"
                  className="flex cursor-pointer flex-col items-center justify-center rounded-xl border-2 border-dashed border-gray-300 px-6 py-10 transition hover:border-blue-400 hover:bg-blue-50"
                >

                  <Upload className="mb-3 h-8 w-8 text-gray-400" />

                  <p className="text-sm font-medium text-gray-700">
                    Upload Event Poster
                  </p>

                  <p className="mt-1 text-xs text-gray-500">
                    PNG, JPG or JPEG
                  </p>

                  <input
                    id="poster"
                    type="file"
                    accept="image/png,image/jpeg,image/jpg"
                    onChange={handlePosterChange}
                    className="hidden"
                  />

                </label>
              ) : (
                <div className="flex items-center justify-between rounded-lg border border-gray-200 bg-gray-50 p-4">

                  <div className="flex min-w-0 items-center gap-3">

                    <div className="rounded-lg bg-blue-100 p-2">
                      <Upload className="h-5 w-5 text-blue-600" />
                    </div>

                    <div className="min-w-0">
                      <p className="truncate text-sm font-medium text-gray-800">
                        {poster.name}
                      </p>

                      <p className="text-xs text-gray-500">
                        {(poster.size / 1024 / 1024).toFixed(2)} MB
                      </p>
                    </div>

                  </div>

                  <button
                    type="button"
                    onClick={removePoster}
                    className="rounded-full p-2 text-gray-500 hover:bg-gray-200 hover:text-red-500"
                    aria-label="Remove poster"
                  >
                    <X className="h-5 w-5" />
                  </button>

                </div>
              )}

            </div>

            {/* Tags */}
            <div className="mb-8">

              <label
                htmlFor="tags"
                className="mb-2 block text-sm font-medium text-gray-700"
              >
                Tags
              </label>

              <input
                id="tags"
                name="tags"
                type="text"
                value={formData.tags}
                onChange={handleChange}
                placeholder="e.g. programming, SUST, ICPC"
                className="w-full rounded-lg border border-gray-300 px-4 py-2.5 text-sm outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
              />

              <p className="mt-2 text-xs text-gray-500">
                Separate multiple tags with commas.
              </p>

            </div>

            {/* Message */}
            {message && (
              <div className="mb-6 rounded-lg bg-green-50 px-4 py-3 text-sm text-green-700">
                {message}
              </div>
            )}

            {/* Submit */}
            <div className="border-t border-gray-200 pt-6">

              <button
                type="submit"
                disabled={loading}
                className="w-full rounded-lg bg-blue-600 px-6 py-3 text-sm font-semibold text-white transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto"
              >
                {loading ? 'Submitting...' : 'Submit Event'}
              </button>

              <p className="mt-3 text-xs text-gray-500">
                All submitted events will be reviewed by an administrator
                before being published.
              </p>

            </div>

          </form>

        </div>

      </div>

    </div>
  )
}

export default SubmitEvent