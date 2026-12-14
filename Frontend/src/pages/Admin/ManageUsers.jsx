
import { useEffect, useMemo, useState } from 'react'
import { Search, UserRound } from 'lucide-react'

const API_URL = import.meta.env.VITE_API_URL

function ManageUsers() {
    const [users, setUsers] = useState([])
    const [search, setSearch] = useState('')
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState('')

    useEffect(() => {
        const fetchUsers = async () => {
            try {
                const token = localStorage.getItem('token')

                const response = await fetch(
                    `${API_URL}/api/admin/users`,
                    {
                        headers: {
                            Authorization: `Bearer ${token}`
                        }
                    }
                )

                const data = await response.json()

                if (!response.ok) {
                    throw new Error(
                        data.message || 'Failed to load users'
                    )
                }

                setUsers(data.users || [])

            } catch (error) {
                setError(error.message)
            } finally {
                setLoading(false)
            }
        }

        fetchUsers()
    }, [])

    const filteredUsers = useMemo(() => {
        const searchTerm = search.toLowerCase().trim()

        return users.filter((user) => {
            return (
                (user.name || '').toLowerCase().includes(searchTerm) ||
                (user.email || '').toLowerCase().includes(searchTerm) ||
                (user.university || '').toLowerCase().includes(searchTerm) ||
                (user.department || '').toLowerCase().includes(searchTerm)
            )
        })
    }, [users, search])

    return (
        <div className="space-y-6">

            {/* Heading */}
            <div>
                <h1 className="text-2xl font-bold text-gray-900">
                    Manage Users
                </h1>

                <p className="mt-1 text-sm text-gray-500">
                    View registered student accounts.
                </p>
            </div>

            {/* Error */}
            {error && (
                <div className="rounded-lg bg-red-50 p-4 text-sm text-red-600">
                    {error}
                </div>
            )}

            {/* User Count */}
            <div className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm">
                <div className="flex items-center gap-4">

                    <div className="rounded-xl bg-purple-100 p-3 text-purple-600">
                        <UserRound className="h-6 w-6" />
                    </div>

                    <div>
                        <p className="text-sm text-gray-500">
                            Total Students
                        </p>

                        <h2 className="text-2xl font-bold text-gray-900">
                            {users.length}
                        </h2>
                    </div>

                </div>
            </div>

            {/* Search */}
            <div className="rounded-xl border border-gray-200 bg-white p-4">
                <div className="relative">

                    <Search className="absolute left-3 top-3 h-5 w-5 text-gray-400" />

                    <input
                        type="text"
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                        placeholder="Search by name, email, university or department..."
                        className="w-full rounded-lg border border-gray-200 py-2.5 pl-10 pr-4 text-sm outline-none focus:border-green-500"
                    />

                </div>
            </div>

            {/* Users Table */}
            <section className="overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm">

                <div className="border-b border-gray-200 p-5">
                    <h2 className="font-bold text-gray-900">
                        Registered Students ({filteredUsers.length})
                    </h2>
                </div>

                {loading ? (
                    <p className="p-10 text-center text-sm text-gray-500">
                        Loading students...
                    </p>
                ) : filteredUsers.length > 0 ? (

                    <div className="overflow-x-auto">
                        <table className="w-full min-w-162.5 text-left">

                            <thead className="bg-gray-50 text-xs uppercase text-gray-500">
                                <tr>
                                    <th className="px-5 py-4 font-semibold">
                                        Student
                                    </th>

                                    <th className="px-5 py-4 font-semibold">
                                        University
                                    </th>

                                    <th className="px-5 py-4 font-semibold">
                                        Department
                                    </th>
                                </tr>
                            </thead>

                            <tbody className="divide-y divide-gray-100">
                                {filteredUsers.map((user) => (
                                    <tr
                                        key={user.id}
                                        className="hover:bg-gray-50"
                                    >

                                        {/* Student */}
                                        <td className="px-5 py-4">
                                            <div className="flex items-center gap-3">

                                                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-purple-100 font-bold text-purple-700">
                                                    {(user.name || 'S')
                                                        .charAt(0)
                                                        .toUpperCase()}
                                                </div>

                                                <div>
                                                    <p className="font-semibold text-gray-800">
                                                        {user.name}
                                                    </p>

                                                    <p className="mt-1 text-xs text-gray-500">
                                                        {user.email}
                                                    </p>
                                                </div>

                                            </div>
                                        </td>

                                        {/* University */}
                                        <td className="px-5 py-4 text-sm text-gray-600">
                                            {user.university || 'N/A'}
                                        </td>

                                        {/* Department */}
                                        <td className="px-5 py-4 text-sm text-gray-600">
                                            {user.department || 'N/A'}
                                        </td>

                                    </tr>
                                ))}
                            </tbody>

                        </table>
                    </div>

                ) : (
                    <p className="p-10 text-center text-sm text-gray-500">
                        {search
                            ? 'No matching students found.'
                            : 'No registered students available.'}
                    </p>
                )}

            </section>

        </div>
    )
}

export default ManageUsers
