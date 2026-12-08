
import { useEffect, useState } from 'react'
import {
  Plus,
  Search,
  Pencil,
  Trash2,
  X,
  Building2,
  Mail,
  GraduationCap,
  Save,
  PlusCircle,
} from 'lucide-react'

const initialUniversities = [
  {
    id: 1,
    name: 'Shahjalal University of Science and Technology',
    shortName: 'SUST',
    emailDomains: ['student.sust.edu'],
  },
  {
    id: 2,
    name: 'University of Dhaka',
    shortName: 'DU',
    emailDomains: ['du.ac.bd'],
  },
  {
    id: 3,
    name: 'Bangladesh University of Engineering and Technology',
    shortName: 'BUET',
    emailDomains: ['student.buet.ac.bd'],
  },
  {
    id: 4,
    name: 'Khulna University of Engineering & Technology',
    shortName: 'KUET',
    emailDomains: ['student.kuet.ac.bd'],
  },
  {
    id: 5,
    name: 'Rajshahi University of Engineering & Technology',
    shortName: 'RUET',
    emailDomains: ['student.ruet.ac.bd'],
  },
  {
    id: 6,
    name: 'Chittagong University of Engineering & Technology',
    shortName: 'CUET',
    emailDomains: ['student.cuet.ac.bd'],
  },
]

function ManageUniversities() {
  const [universities, setUniversities] = useState([])
  const [searchTerm, setSearchTerm] = useState('')
  const [modalOpen, setModalOpen] = useState(false)
  const [editingId, setEditingId] = useState(null)
  const [error, setError] = useState('')

  const [formData, setFormData] = useState({
    name: '',
    shortName: '',
    emailDomains: [''],
  })

  // Load universities from localStorage
  useEffect(() => {
    const storedUniversities = localStorage.getItem('universities')

    if (storedUniversities) {
      try {
        const parsedUniversities = JSON.parse(storedUniversities)

        if (Array.isArray(parsedUniversities)) {
          setUniversities(parsedUniversities)
        } else {
          setUniversities(initialUniversities)
        }
      } catch {
        setUniversities(initialUniversities)
      }
    } else {
      setUniversities(initialUniversities)
    }
  }, [])

  // Save universities
  const saveUniversities = (updatedUniversities) => {
    setUniversities(updatedUniversities)

    localStorage.setItem(
      'universities',
      JSON.stringify(updatedUniversities)
    )
  }

  // Update form fields
  const handleChange = (e) => {
    const { name, value } = e.target

    setFormData((previous) => ({
      ...previous,
      [name]: value,
    }))
  }

  // Update email domain
  const handleDomainChange = (index, value) => {
    const updatedDomains = [...formData.emailDomains]
    updatedDomains[index] = value

    setFormData((previous) => ({
      ...previous,
      emailDomains: updatedDomains,
    }))
  }

  // Add another domain field
  const addDomainField = () => {
    setFormData((previous) => ({
      ...previous,
      emailDomains: [...previous.emailDomains, ''],
    }))
  }

  // Remove domain field
  const removeDomainField = (index) => {
    if (formData.emailDomains.length === 1) {
      setFormData((previous) => ({
        ...previous,
        emailDomains: [''],
      }))

      return
    }

    setFormData((previous) => ({
      ...previous,
      emailDomains: previous.emailDomains.filter(
        (_, domainIndex) => domainIndex !== index
      ),
    }))
  }

  // Open add modal
  const openAddModal = () => {
    setEditingId(null)

    setFormData({
      name: '',
      shortName: '',
      emailDomains: [''],
    })

    setError('')
    setModalOpen(true)
  }

  // Open edit modal
  const openEditModal = (university) => {
    setEditingId(university.id)

    setFormData({
      name: university.name,
      shortName: university.shortName,
      emailDomains: university.emailDomains.length
        ? [...university.emailDomains]
        : [''],
    })

    setError('')
    setModalOpen(true)
  }

  // Validate and save university
  const handleSubmit = (e) => {
    e.preventDefault()
    setError('')

    const name = formData.name.trim()
    const shortName = formData.shortName.trim().toUpperCase()

    const emailDomains = formData.emailDomains
      .map((domain) => domain.trim().toLowerCase().replace(/^@/, ''))
      .filter(Boolean)

    if (!name || !shortName) {
      setError('University name and short name are required.')
      return
    }

    if (emailDomains.length === 0) {
      setError('Add at least one email domain.')
      return
    }

    const domainPattern =
      /^(?!-)[a-z0-9-]+(\.[a-z0-9-]+)+$/

    const invalidDomain = emailDomains.some(
      (domain) => !domainPattern.test(domain)
    )

    if (invalidDomain) {
      setError('Enter valid domains, e.g. student.example.edu')
      return
    }

    const duplicateDomain = emailDomains.some(
      (domain, index) => emailDomains.indexOf(domain) !== index
    )

    if (duplicateDomain) {
      setError('You have entered the same email domain more than once.')
      return
    }

    const duplicateUniversity = universities.some(
      (university) =>
        university.id !== editingId &&
        (
          university.name.toLowerCase() === name.toLowerCase() ||
          university.shortName.toLowerCase() === shortName.toLowerCase()
        )
    )

    if (duplicateUniversity) {
      setError('This university name or short name already exists.')
      return
    }

    const updatedUniversity = {
      id: editingId || Date.now(),
      name,
      shortName,
      emailDomains,
    }

    let updatedUniversities

    if (editingId) {
      updatedUniversities = universities.map((university) =>
        university.id === editingId
          ? updatedUniversity
          : university
      )
    } else {
      updatedUniversities = [
        ...universities,
        updatedUniversity,
      ]
    }

    saveUniversities(updatedUniversities)
    setModalOpen(false)
  }

  // Delete university
  const handleDelete = (id) => {
    const university = universities.find(
      (item) => item.id === id
    )

    if (!university) return

    const confirmed = window.confirm(
      `Are you sure you want to delete ${university.name}?`
    )

    if (!confirmed) return

    const updatedUniversities = universities.filter(
      (item) => item.id !== id
    )

    saveUniversities(updatedUniversities)
  }

  // Search
  const filteredUniversities = universities.filter((university) => {
    const search = searchTerm.toLowerCase()

    return (
      university.name.toLowerCase().includes(search) ||
      university.shortName.toLowerCase().includes(search) ||
      university.emailDomains.some((domain) =>
        domain.toLowerCase().includes(search)
      )
    )
  })

  return (
    <div className='mx-auto max-w-7xl'>

      {/* Header */}
      <div className='mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-center'>
        <div>
          <h1 className='text-2xl font-bold text-gray-900'>
            Manage Universities
          </h1>

          <p className='mt-1 text-sm text-gray-500'>
            Add and manage universities and their student email domains.
          </p>
        </div>

        <button
          type='button'
          onClick={openAddModal}
          className='flex items-center justify-center gap-2 rounded-lg bg-green-600 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-green-700'
        >
          <Plus className='h-5 w-5' />
          Add University
        </button>
      </div>

      {/* Statistics */}
      <div className='mb-6 grid gap-4 sm:grid-cols-2'>
        <div className='rounded-xl border border-gray-200 bg-white p-5 shadow-sm'>
          <div className='flex items-center justify-between'>
            <div>
              <p className='text-sm text-gray-500'>
                Total Universities
              </p>

              <h2 className='mt-2 text-3xl font-bold text-gray-900'>
                {universities.length}
              </h2>
            </div>

            <div className='rounded-xl bg-blue-100 p-3'>
              <GraduationCap className='h-7 w-7 text-blue-600' />
            </div>
          </div>
        </div>

        <div className='rounded-xl border border-gray-200 bg-white p-5 shadow-sm'>
          <div className='flex items-center justify-between'>
            <div>
              <p className='text-sm text-gray-500'>
                Total Email Domains
              </p>

              <h2 className='mt-2 text-3xl font-bold text-gray-900'>
                {universities.reduce(
                  (total, university) =>
                    total + university.emailDomains.length,
                  0
                )}
              </h2>
            </div>

            <div className='rounded-xl bg-green-100 p-3'>
              <Mail className='h-7 w-7 text-green-600' />
            </div>
          </div>
        </div>
      </div>

      {/* Search */}
      <div className='mb-6 rounded-xl border border-gray-200 bg-white p-4 shadow-sm'>
        <div className='relative'>
          <Search className='absolute left-3 top-1/2 h-5 w-5 -translate-y-1/2 text-gray-400' />

          <input
            type='text'
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder='Search by university, short name or email domain...'
            className='w-full rounded-lg border border-gray-300 py-2.5 pl-10 pr-4 text-sm outline-none transition focus:border-green-500 focus:ring-2 focus:ring-green-100'
          />
        </div>
      </div>

      {/* University List */}
      <div className='overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm'>

        <div className='border-b border-gray-200 px-6 py-4'>
          <h2 className='font-semibold text-gray-900'>
            University List
          </h2>
        </div>

        {filteredUniversities.length === 0 ? (
          <div className='px-6 py-16 text-center'>
            <Building2 className='mx-auto mb-3 h-12 w-12 text-gray-300' />

            <h3 className='font-semibold text-gray-800'>
              No universities found
            </h3>

            <p className='mt-1 text-sm text-gray-500'>
              Try another search or add a new university.
            </p>
          </div>
        ) : (
          <div className='overflow-x-auto'>
            <table className='w-full min-w-187.5 text-left'>
              <thead className='bg-gray-50'>
                <tr>
                  <th className='px-6 py-4 text-xs font-semibold uppercase text-gray-500'>
                    University
                  </th>

                  <th className='px-6 py-4 text-xs font-semibold uppercase text-gray-500'>
                    Short Name
                  </th>

                  <th className='px-6 py-4 text-xs font-semibold uppercase text-gray-500'>
                    Email Domains
                  </th>

                  <th className='px-6 py-4 text-right text-xs font-semibold uppercase text-gray-500'>
                    Actions
                  </th>
                </tr>
              </thead>

              <tbody className='divide-y divide-gray-100'>
                {filteredUniversities.map((university) => (
                  <tr
                    key={university.id}
                    className='transition hover:bg-gray-50'
                  >
                    <td className='px-6 py-5'>
                      <div className='flex items-center gap-3'>
                        <div className='rounded-lg bg-green-50 p-2'>
                          <Building2 className='h-5 w-5 text-green-600' />
                        </div>

                        <span className='font-medium text-gray-800'>
                          {university.name}
                        </span>
                      </div>
                    </td>

                    <td className='px-6 py-5'>
                      <span className='rounded-md bg-blue-50 px-3 py-1.5 text-sm font-semibold text-blue-700'>
                        {university.shortName}
                      </span>
                    </td>

                    <td className='px-6 py-5'>
                      <div className='space-y-2'>
                        {university.emailDomains.map((domain) => (
                          <div
                            key={domain}
                            className='text-sm text-gray-600'
                          >
                            <span className='font-medium text-gray-800'>
                              username@
                            </span>
                            {domain}
                          </div>
                        ))}
                      </div>
                    </td>

                    <td className='px-6 py-5'>
                      <div className='flex justify-end gap-2'>
                        <button
                          type='button'
                          onClick={() => openEditModal(university)}
                          className='rounded-lg p-2 text-blue-600 transition hover:bg-blue-50'
                          title='Edit university'
                        >
                          <Pencil className='h-4 w-4' />
                        </button>

                        <button
                          type='button'
                          onClick={() => handleDelete(university.id)}
                          className='rounded-lg p-2 text-red-600 transition hover:bg-red-50'
                          title='Delete university'
                        >
                          <Trash2 className='h-4 w-4' />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        <div className='border-t border-gray-200 px-6 py-4 text-sm text-gray-500'>
          Showing {filteredUniversities.length} of {universities.length} universities
        </div>
      </div>

      {/* Add / Edit Modal */}
      {modalOpen && (
        <div className='fixed inset-0 z-100 flex items-center justify-center overflow-y-auto bg-black/50 p-4'>

          <div className='my-8 w-full max-w-2xl rounded-2xl bg-white shadow-xl'>

            {/* Modal Header */}
            <div className='flex items-center justify-between border-b border-gray-200 px-6 py-5'>
              <div>
                <h2 className='text-xl font-bold text-gray-900'>
                  {editingId ? 'Edit University' : 'Add University'}
                </h2>

                <p className='mt-1 text-sm text-gray-500'>
                  Enter university information and accepted email domains.
                </p>
              </div>

              <button
                type='button'
                onClick={() => setModalOpen(false)}
                className='rounded-lg p-2 text-gray-500 transition hover:bg-gray-100'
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
                    University Name *
                  </label>

                  <input
                    id='name'
                    name='name'
                    type='text'
                    value={formData.name}
                    onChange={handleChange}
                    placeholder='Enter full university name'
                    required
                    className='w-full rounded-lg border border-gray-300 px-4 py-2.5 text-sm outline-none transition focus:border-green-500 focus:ring-2 focus:ring-green-100'
                  />
                </div>

                {/* Short Name */}
                <div>
                  <label
                    htmlFor='shortName'
                    className='mb-2 block text-sm font-medium text-gray-700'
                  >
                    Short Name *
                  </label>

                  <input
                    id='shortName'
                    name='shortName'
                    type='text'
                    value={formData.shortName}
                    onChange={handleChange}
                    placeholder='e.g. SUST, DU, BUET'
                    required
                    className='w-full rounded-lg border border-gray-300 px-4 py-2.5 text-sm outline-none transition focus:border-green-500 focus:ring-2 focus:ring-green-100'
                  />
                </div>

                {/* Email Domains */}
                <div>
                  <div className='mb-3 flex items-center justify-between gap-3'>
                    <label className='block text-sm font-medium text-gray-700'>
                      Accepted Email Domains *
                    </label>

                    <button
                      type='button'
                      onClick={addDomainField}
                      className='flex items-center gap-1 text-sm font-medium text-green-600 hover:text-green-700'
                    >
                      <PlusCircle className='h-4 w-4' />
                      Add Domain
                    </button>
                  </div>

                  <div className='space-y-3'>
                    {formData.emailDomains.map((domain, index) => (
                      <div
                        key={index}
                        className='flex items-center gap-2'
                      >
                        <div className='flex min-w-0 flex-1 items-center overflow-hidden rounded-lg border border-gray-300 focus-within:border-green-500 focus-within:ring-2 focus-within:ring-green-100'>
                          <span className='bg-gray-50 px-3 py-2.5 text-sm text-gray-500'>
                            @
                          </span>

                          <input
                            type='text'
                            value={domain}
                            onChange={(e) =>
                              handleDomainChange(index, e.target.value)
                            }
                            placeholder='student.example.edu'
                            className='min-w-0 flex-1 px-3 py-2.5 text-sm outline-none'
                          />
                        </div>

                        <button
                          type='button'
                          onClick={() => removeDomainField(index)}
                          className='rounded-lg p-2 text-red-500 transition hover:bg-red-50'
                          title='Remove domain'
                        >
                          <X className='h-5 w-5' />
                        </button>
                      </div>
                    ))}
                  </div>

                  <p className='mt-2 text-xs text-gray-500'>
                    Enter domain only, without username or @. Multiple domains can be added.
                  </p>
                </div>

                {/* Email Preview */}
                <div className='rounded-lg border border-green-100 bg-green-50 p-4'>
                  <p className='mb-2 text-sm font-semibold text-green-800'>
                    Email Format Preview
                  </p>

                  {formData.emailDomains
                    .filter((domain) => domain.trim())
                    .map((domain, index) => (
                      <p
                        key={index}
                        className='text-sm text-green-700'
                      >
                        username@{domain.replace(/^@/, '')}
                      </p>
                    ))}

                  {formData.emailDomains.every(
                    (domain) => !domain.trim()
                  ) && (
                    <p className='text-sm text-gray-500'>
                      Add an email domain to see the format.
                    </p>
                  )}
                </div>

                {/* Error */}
                {error && (
                  <div className='rounded-lg bg-red-50 px-4 py-3 text-sm text-red-600'>
                    {error}
                  </div>
                )}

              </div>

              {/* Modal Footer */}
              <div className='flex flex-col-reverse justify-end gap-3 border-t border-gray-200 px-6 py-4 sm:flex-row'>
                <button
                  type='button'
                  onClick={() => setModalOpen(false)}
                  className='rounded-lg border border-gray-300 px-5 py-2.5 text-sm font-medium text-gray-700 transition hover:bg-gray-100'
                >
                  Cancel
                </button>

                <button
                  type='submit'
                  className='flex items-center justify-center gap-2 rounded-lg bg-green-600 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-green-700'
                >
                  <Save className='h-4 w-4' />
                  {editingId ? 'Save Changes' : 'Add University'}
                </button>
              </div>
            </form>

          </div>
        </div>
      )}

    </div>
  )
}

export default ManageUniversities
