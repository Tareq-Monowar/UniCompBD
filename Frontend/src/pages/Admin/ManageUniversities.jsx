
import { useEffect, useState } from 'react'
import {
  Plus,
  Search,
  Pencil,
  Trash2,
  Building2,
  GraduationCap,
  Mail,
} from 'lucide-react'

import AddUniversity from '../../components/AddUniversity'

const API_URL = import.meta.env.VITE_API_URL

function ManageUniversities() {
  const [universities, setUniversities] = useState([])
  const [searchTerm, setSearchTerm] = useState('')

  const [modalOpen, setModalOpen] = useState(false)
  const [editingUniversity, setEditingUniversity] = useState(null)

  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState('')

  const getHeaders = () => ({
    'Content-Type': 'application/json',
    Authorization: `Bearer ${localStorage.getItem('token')}`,
  })

  // Convert API data to frontend format
  const formatUniversity = (university) => ({
    id: university.id,
    name: university.name,
    shortName: university.short_name,
    emailDomain: university.email_domain,
  })

  // Load universities
  const fetchUniversities = async () => {
    try {
      setLoading(true)
      setError('')

      const response = await fetch(`${API_URL}/api/universities`)
      const data = await response.json()

      if (!response.ok) {
        throw new Error(data.message || 'Failed to load universities')
      }

      setUniversities(
        (data.universities || []).map(formatUniversity)
      )
    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchUniversities()
  }, [])

  // Open add modal
  const openAddModal = () => {
    setEditingUniversity(null)
    setError('')
    setModalOpen(true)
  }

  // Open edit modal
  const openEditModal = (university) => {
    setEditingUniversity(university)
    setError('')
    setModalOpen(true)
  }

  // Add or update university
  const handleSaveUniversity = async (universityData) => {
    try {
      setSaving(true)
      setError('')

      const isEditing = Boolean(editingUniversity)

      const url = isEditing
        ? `${API_URL}/api/universities/${editingUniversity.id}`
        : `${API_URL}/api/universities`

      const response = await fetch(url, {
        method: isEditing ? 'PATCH' : 'POST',
        headers: getHeaders(),
        body: JSON.stringify({
          name: universityData.name,
          short_name: universityData.shortName,
          email_domain: universityData.emailDomain,
        }),
      })

      const data = await response.json()

      if (!response.ok) {
        throw new Error(data.message || 'University operation failed')
      }

      await fetchUniversities()

      setModalOpen(false)
      setEditingUniversity(null)
    } catch (err) {
      setError(err.message)
      throw err
    } finally {
      setSaving(false)
    }
  }

  // Delete university
  const handleDelete = async (university) => {
    const confirmed = window.confirm(
      `Are you sure you want to delete ${university.name}?`
    )

    if (!confirmed) return

    try {
      setError('')

      const response = await fetch(
        `${API_URL}/api/universities/${university.id}`,
        {
          method: 'DELETE',
          headers: getHeaders(),
        }
      )

      const data = await response.json()

      if (!response.ok) {
        throw new Error(data.message || 'Failed to delete university')
      }

      await fetchUniversities()
    } catch (err) {
      setError(err.message)
    }
  }

  // Close modal
  const closeModal = () => {
    setModalOpen(false)
    setEditingUniversity(null)
  }

  // Search
  const search = searchTerm.toLowerCase().trim()

  const filteredUniversities = universities.filter((university) => (
    university.name.toLowerCase().includes(search) ||
    university.shortName.toLowerCase().includes(search) ||
    university.emailDomain.toLowerCase().includes(search)
  ))

  return (
    <div className='mx-auto max-w-7xl space-y-6'>

      {/* Header */}
      <div className='flex flex-col justify-between gap-4 sm:flex-row sm:items-center'>
        <div>
          <h1 className='text-2xl font-bold text-gray-900'>
            Manage Universities
          </h1>

          <p className='mt-1 text-sm text-gray-500'>
            Add and manage universities and their student email formats.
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

      {/* Error */}
      {error && !modalOpen && (
        <div className='rounded-lg bg-red-50 px-4 py-3 text-sm text-red-600'>
          {error}
        </div>
      )}

      {/* Statistics */}
      <div className='grid gap-4 sm:grid-cols-2'>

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
                {universities.length}
              </h2>
            </div>

            <div className='rounded-xl bg-green-100 p-3'>
              <Mail className='h-7 w-7 text-green-600' />
            </div>
          </div>
        </div>

      </div>

      {/* Search */}
      <div className='rounded-xl border border-gray-200 bg-white p-4 shadow-sm'>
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

        {loading ? (
          <div className='px-6 py-16 text-center text-sm text-gray-500'>
            Loading universities...
          </div>
        ) : filteredUniversities.length === 0 ? (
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
            <table className='w-full min-w-162.5 text-left'>
              <thead className='bg-gray-50'>
                <tr>
                  <th className='px-6 py-4 text-xs font-semibold uppercase text-gray-500'>
                    University
                  </th>

                  <th className='px-6 py-4 text-xs font-semibold uppercase text-gray-500'>
                    Short Name
                  </th>

                  <th className='px-6 py-4 text-xs font-semibold uppercase text-gray-500'>
                    Email Format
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

                    <td className='px-6 py-5 text-sm text-gray-600'>
                      <span className='font-medium text-gray-800'>
                        username@
                      </span>
                      {university.emailDomain}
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
                          onClick={() => handleDelete(university)}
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
        <AddUniversity
          university={editingUniversity}
          onSave={handleSaveUniversity}
          onCancel={closeModal}
          saving={saving}
          error={error}
        />
      )}
    </div>
  )
}

export default ManageUniversities
