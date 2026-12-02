
import { useState } from 'react'
import { Plus, Pencil, Trash2, X, Save, Tags } from 'lucide-react'

const initialCategories = [
  'Programming Contest',
  'Hackathon',
  'Datathon',
  'AI Competition',
  'Olympiad',
  'Workshop',
  'Festival',
  'Seminar',
  'Conference',
]

function ManageCategories() {
  const [categories, setCategories] = useState(initialCategories)
  const [categoryName, setCategoryName] = useState('')
  const [editingIndex, setEditingIndex] = useState(null)

  const handleSubmit = (e) => {
    e.preventDefault()

    const trimmedName = categoryName.trim()

    if (!trimmedName) return

    const duplicate = categories.some(
      (category, index) =>
        category.toLowerCase() === trimmedName.toLowerCase() &&
        index !== editingIndex
    )

    if (duplicate) {
      alert('This category already exists.')
      return
    }

    if (editingIndex !== null) {
      setCategories((prev) =>
        prev.map((category, index) =>
          index === editingIndex ? trimmedName : category
        )
      )
      setEditingIndex(null)
    } else {
      setCategories((prev) => [...prev, trimmedName])
    }

    setCategoryName('')
  }

  const handleEdit = (index) => {
    setCategoryName(categories[index])
    setEditingIndex(index)
  }

  const handleDelete = (index) => {
    const shouldDelete = window.confirm(
      'Are you sure you want to delete this category?'
    )

    if (!shouldDelete) return

    setCategories((prev) =>
      prev.filter((_, itemIndex) => itemIndex !== index)
    )

    if (editingIndex === index) {
      setCategoryName('')
      setEditingIndex(null)
    }
  }

  const cancelEdit = () => {
    setCategoryName('')
    setEditingIndex(null)
  }

  return (
    <div className="mx-auto max-w-4xl space-y-6">

      {/* Heading */}
      <div>
        <h1 className="text-2xl font-bold text-gray-900">
          Manage Categories
        </h1>
        <p className="mt-1 text-sm text-gray-500">
          Add, edit, and remove event categories.
        </p>
      </div>

      {/* Add/Edit Form */}
      <section className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm">
        <div className="mb-5 flex items-center gap-3">
          <div className="rounded-lg bg-green-100 p-2 text-green-700">
            <Tags className="h-5 w-5" />
          </div>

          <div>
            <h2 className="font-bold text-gray-900">
              {editingIndex !== null ? 'Edit Category' : 'Add New Category'}
            </h2>
            <p className="text-sm text-gray-500">
              Enter a category name below.
            </p>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="flex flex-col gap-3 sm:flex-row">
          <input
            type="text"
            value={categoryName}
            onChange={(e) => setCategoryName(e.target.value)}
            placeholder="Enter category name"
            className="min-w-0 flex-1 rounded-lg border border-gray-200 px-4 py-3 text-sm outline-none focus:border-green-500"
            required
          />

          <button
            type="submit"
            className="inline-flex items-center justify-center gap-2 rounded-lg bg-green-600 px-5 py-3 text-sm font-semibold text-white hover:bg-green-700"
          >
            {editingIndex !== null ? (
              <>
                <Save className="h-4 w-4" />
                Update
              </>
            ) : (
              <>
                <Plus className="h-4 w-4" />
                Add Category
              </>
            )}
          </button>

          {editingIndex !== null && (
            <button
              type="button"
              onClick={cancelEdit}
              className="inline-flex items-center justify-center gap-2 rounded-lg border border-gray-200 px-5 py-3 text-sm font-semibold text-gray-600 hover:bg-gray-50"
            >
              <X className="h-4 w-4" />
              Cancel
            </button>
          )}
        </form>
      </section>

      {/* Category List */}
      <section className="overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm">
        <div className="flex items-center justify-between border-b border-gray-200 p-5">
          <h2 className="font-bold text-gray-900">
            All Categories
          </h2>
          <span className="rounded-full bg-green-50 px-3 py-1 text-xs font-semibold text-green-700">
            {categories.length} Categories
          </span>
        </div>

        {categories.length > 0 ? (
          <div className="divide-y divide-gray-100">
            {categories.map((category, index) => (
              <div
                key={`${category}-${index}`}
                className="flex items-center justify-between gap-4 px-5 py-4 hover:bg-gray-50"
              >
                <div className="flex min-w-0 items-center gap-3">
                  <div className="rounded-lg bg-gray-100 p-2 text-gray-600">
                    <Tags className="h-4 w-4" />
                  </div>

                  <span className="truncate text-sm font-medium text-gray-800">
                    {category}
                  </span>
                </div>

                <div className="flex shrink-0 items-center gap-2">
                  <button
                    onClick={() => handleEdit(index)}
                    title="Edit category"
                    className="rounded-lg border border-gray-200 p-2 text-gray-600 hover:bg-blue-50 hover:text-blue-600"
                  >
                    <Pencil className="h-4 w-4" />
                  </button>

                  <button
                    onClick={() => handleDelete(index)}
                    title="Delete category"
                    className="rounded-lg border border-gray-200 p-2 text-gray-600 hover:bg-red-50 hover:text-red-600"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <p className="p-10 text-center text-sm text-gray-500">
            No categories available. Add your first category.
          </p>
        )}
      </section>
    </div>
  )
}

export default ManageCategories
