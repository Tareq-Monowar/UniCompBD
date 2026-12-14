
import { useEffect, useState } from 'react'
import {
  Plus,
  Pencil,
  Trash2,
  X,
  Save,
  Tags,
} from 'lucide-react'

const API_URL = import.meta.env.VITE_API_URL

function ManageCategories() {
  const [categories, setCategories] = useState([])
  const [categoryName, setCategoryName] = useState('')
  const [editingCategory, setEditingCategory] = useState(null)

  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState('')

  const getHeaders = () => ({
    'Content-Type': 'application/json',
    Authorization: `Bearer ${localStorage.getItem('token')}`,
  })

  // Load categories
  const fetchCategories = async () => {
    try {
      setLoading(true)
      setError('')

      const response = await fetch(`${API_URL}/api/categories`)
      const data = await response.json()

      if (!response.ok) {
        throw new Error(data.message || 'Failed to load categories')
      }

      setCategories(data.categories || [])
    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchCategories()
  }, [])

  // Add or update category
  const handleSubmit = async (e) => {
    e.preventDefault()

    const trimmedName = categoryName.trim()

    if (!trimmedName) return

    try {
      setSaving(true)
      setError('')

      const isEditing = Boolean(editingCategory)

      const url = isEditing
        ? `${API_URL}/api/categories/${editingCategory.id}`
        : `${API_URL}/api/categories`

      const response = await fetch(url, {
        method: isEditing ? 'PATCH' : 'POST',
        headers: getHeaders(),
        body: JSON.stringify({
          name: trimmedName,
        }),
      })

      const data = await response.json()

      if (!response.ok) {
        throw new Error(data.message || 'Category operation failed')
      }

      setCategoryName('')
      setEditingCategory(null)

      await fetchCategories()
    } catch (err) {
      setError(err.message)
    } finally {
      setSaving(false)
    }
  }

  // Edit category
  const handleEdit = (category) => {
    setEditingCategory(category)
    setCategoryName(category.name)
    setError('')
  }

  // Delete category
  const handleDelete = async (category) => {
    const confirmed = window.confirm(
      `Are you sure you want to delete "${category.name}"?`
    )

    if (!confirmed) return

    try {
      setError('')

      const response = await fetch(
        `${API_URL}/api/categories/${category.id}`,
        {
          method: 'DELETE',
          headers: getHeaders(),
        }
      )

      const data = await response.json()

      if (!response.ok) {
        throw new Error(data.message || 'Failed to delete category')
      }

      if (editingCategory?.id === category.id) {
        cancelEdit()
      }

      await fetchCategories()
    } catch (err) {
      setError(err.message)
    }
  }

  // Cancel editing
  const cancelEdit = () => {
    setCategoryName('')
    setEditingCategory(null)
    setError('')
  }

  return (
    <div className='mx-auto max-w-4xl space-y-6'>

      {/* Heading */}
      <div>
        <h1 className='text-2xl font-bold text-gray-900'>
          Manage Categories
        </h1>

        <p className='mt-1 text-sm text-gray-500'>
          Add, edit, and remove event categories.
        </p>
      </div>

      {/* Add/Edit Form */}
      <section className='rounded-xl border border-gray-200 bg-white p-6 shadow-sm'>

        <div className='mb-5 flex items-center gap-3'>
          <div className='rounded-lg bg-green-100 p-2 text-green-700'>
            <Tags className='h-5 w-5' />
          </div>

          <div>
            <h2 className='font-bold text-gray-900'>
              {editingCategory ? 'Edit Category' : 'Add New Category'}
            </h2>

            <p className='text-sm text-gray-500'>
              Enter a category name below.
            </p>
          </div>
        </div>

        <form
          onSubmit={handleSubmit}
          className='flex flex-col gap-3 sm:flex-row'
        >
          <input
            type='text'
            value={categoryName}
            onChange={(e) => setCategoryName(e.target.value)}
            placeholder='Enter category name'
            className='min-w-0 flex-1 rounded-lg border border-gray-200 px-4 py-3 text-sm outline-none focus:border-green-500'
            required
          />

          <button
            type='submit'
            disabled={saving}
            className='inline-flex items-center justify-center gap-2 rounded-lg bg-green-600 px-5 py-3 text-sm font-semibold text-white hover:bg-green-700 disabled:cursor-not-allowed disabled:opacity-60'
          >
            {editingCategory ? (
              <>
                <Save className='h-4 w-4' />
                {saving ? 'Updating...' : 'Update'}
              </>
            ) : (
              <>
                <Plus className='h-4 w-4' />
                {saving ? 'Adding...' : 'Add Category'}
              </>
            )}
          </button>

          {editingCategory && (
            <button
              type='button'
              onClick={cancelEdit}
              className='inline-flex items-center justify-center gap-2 rounded-lg border border-gray-200 px-5 py-3 text-sm font-semibold text-gray-600 hover:bg-gray-50'
            >
              <X className='h-4 w-4' />
              Cancel
            </button>
          )}
        </form>

        {error && (
          <p className='mt-4 rounded-lg bg-red-50 px-4 py-3 text-sm text-red-600'>
            {error}
          </p>
        )}
      </section>

      {/* Category List */}
      <section className='overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm'>

        <div className='flex items-center justify-between border-b border-gray-200 p-5'>
          <h2 className='font-bold text-gray-900'>
            All Categories
          </h2>

          <span className='rounded-full bg-green-50 px-3 py-1 text-xs font-semibold text-green-700'>
            {categories.length} Categories
          </span>
        </div>

        {loading ? (
          <p className='p-10 text-center text-sm text-gray-500'>
            Loading categories...
          </p>
        ) : categories.length > 0 ? (
          <div className='divide-y divide-gray-100'>
            {categories.map((category) => (
              <div
                key={category.id}
                className='flex items-center justify-between gap-4 px-5 py-4 hover:bg-gray-50'
              >
                <div className='flex min-w-0 items-center gap-3'>
                  <div className='rounded-lg bg-gray-100 p-2 text-gray-600'>
                    <Tags className='h-4 w-4' />
                  </div>

                  <span className='truncate text-sm font-medium text-gray-800'>
                    {category.name}
                  </span>
                </div>

                <div className='flex shrink-0 items-center gap-2'>
                  <button
                    type='button'
                    onClick={() => handleEdit(category)}
                    title='Edit category'
                    className='rounded-lg border border-gray-200 p-2 text-gray-600 hover:bg-blue-50 hover:text-blue-600'
                  >
                    <Pencil className='h-4 w-4' />
                  </button>

                  <button
                    type='button'
                    onClick={() => handleDelete(category)}
                    title='Delete category'
                    className='rounded-lg border border-gray-200 p-2 text-gray-600 hover:bg-red-50 hover:text-red-600'
                  >
                    <Trash2 className='h-4 w-4' />
                  </button>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <p className='p-10 text-center text-sm text-gray-500'>
            No categories available. Add your first category.
          </p>
        )}
      </section>
    </div>
  )
}

export default ManageCategories
