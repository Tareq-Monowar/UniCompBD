
import { useEffect, useState } from 'react'
import { X, Save } from 'lucide-react'

function AddUniversity({
  university,
  onSave,
  onCancel,
  saving,
  error: parentError,
}) {
  const [formData, setFormData] = useState({
    name: '',
    shortName: '',
    emailDomain: '',
  })

  const [error, setError] = useState('')

  useEffect(() => {
    if (university) {
      setFormData({
        name: university.name || '',
        shortName: university.shortName || '',
        emailDomain: university.emailDomain || '',
      })
    } else {
      setFormData({
        name: '',
        shortName: '',
        emailDomain: '',
      })
    }

    setError('')
  }, [university])

  const handleChange = (e) => {
    const { name, value } = e.target

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }))

    setError('')
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')

    const name = formData.name.trim()
    const shortName = formData.shortName.trim().toUpperCase()

    const emailDomain = formData.emailDomain
      .trim()
      .toLowerCase()
      .replace(/^@/, '')

    if (!name || !shortName || !emailDomain) {
      setError('Please fill in all fields.')
      return
    }

    const domainPattern = /^(?!-)[a-z0-9-]+(\.[a-z0-9-]+)+$/

    if (!domainPattern.test(emailDomain)) {
      setError('Enter a valid email domain, e.g. student.example.edu')
      return
    }

    try {
      await onSave({
        name,
        shortName,
        emailDomain,
      })
    } catch (err) {
      setError(err.message || 'Failed to save university')
    }
  }

  const displayError = error || parentError

  return (
    <div className='fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-black/50 p-4'>
      <div className='my-8 w-full max-w-lg rounded-2xl bg-white shadow-xl'>

        {/* Header */}
        <div className='flex items-center justify-between border-b border-gray-200 px-6 py-5'>
          <div>
            <h2 className='text-xl font-bold text-gray-900'>
              {university ? 'Edit University' : 'Add University'}
            </h2>

            <p className='mt-1 text-sm text-gray-500'>
              Enter university information and student email format.
            </p>
          </div>

          <button
            type='button'
            onClick={onCancel}
            disabled={saving}
            className='rounded-lg p-2 text-gray-500 transition hover:bg-gray-100 disabled:opacity-50'
            aria-label='Close modal'
          >
            <X className='h-5 w-5' />
          </button>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit}>
          <div className='space-y-5 px-6 py-6'>

            {/* University Name */}
            <div>
              <label
                htmlFor='name'
                className='mb-2 block text-sm font-medium text-gray-700'
              >
                University Name
              </label>

              <input
                id='name'
                name='name'
                type='text'
                value={formData.name}
                onChange={handleChange}
                placeholder='Enter full university name'
                className='w-full rounded-lg border border-gray-300 px-4 py-2.5 text-sm outline-none focus:border-green-500 focus:ring-2 focus:ring-green-100'
                required
              />
            </div>

            {/* Short Name */}
            <div>
              <label
                htmlFor='shortName'
                className='mb-2 block text-sm font-medium text-gray-700'
              >
                Short Name
              </label>

              <input
                id='shortName'
                name='shortName'
                type='text'
                value={formData.shortName}
                onChange={handleChange}
                placeholder='e.g. SUST, DU, BUET'
                className='w-full rounded-lg border border-gray-300 px-4 py-2.5 text-sm outline-none focus:border-green-500 focus:ring-2 focus:ring-green-100'
                required
              />
            </div>

            {/* Email Domain */}
            <div>
              <label
                htmlFor='emailDomain'
                className='mb-2 block text-sm font-medium text-gray-700'
              >
                Student Email Domain
              </label>

              <div className='flex overflow-hidden rounded-lg border border-gray-300 focus-within:border-green-500 focus-within:ring-2 focus-within:ring-green-100'>
                <span className='bg-gray-50 px-3 py-2.5 text-sm text-gray-500'>
                  username@
                </span>

                <input
                  id='emailDomain'
                  name='emailDomain'
                  type='text'
                  value={formData.emailDomain}
                  onChange={handleChange}
                  placeholder='student.example.edu'
                  className='min-w-0 flex-1 px-3 py-2.5 text-sm outline-none'
                  required
                />
              </div>

              <p className='mt-2 text-xs text-gray-500'>
                Enter only one domain, without username or @.
              </p>
            </div>

            {/* Email Preview */}
            <div className='rounded-lg border border-green-100 bg-green-50 p-4'>
              <p className='mb-2 text-sm font-semibold text-green-800'>
                Email Format Preview
              </p>

              <p className='break-all text-sm text-green-700'>
                username@{formData.emailDomain || 'student.example.edu'}
              </p>
            </div>

            {/* Error */}
            {displayError && (
              <p className='rounded-lg bg-red-50 px-4 py-3 text-sm text-red-600'>
                {displayError}
              </p>
            )}
          </div>

          {/* Footer */}
          <div className='flex flex-col-reverse justify-end gap-3 border-t border-gray-200 px-6 py-4 sm:flex-row'>
            <button
              type='button'
              onClick={onCancel}
              disabled={saving}
              className='rounded-lg border border-gray-300 px-5 py-2.5 text-sm font-medium text-gray-700 transition hover:bg-gray-100 disabled:opacity-50'
            >
              Cancel
            </button>

            <button
              type='submit'
              disabled={saving}
              className='flex items-center justify-center gap-2 rounded-lg bg-green-600 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-green-700 disabled:cursor-not-allowed disabled:opacity-60'
            >
              <Save className='h-4 w-4' />
              {saving
                ? 'Saving...'
                : university
                  ? 'Save Changes'
                  : 'Add University'}
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}

export default AddUniversity
