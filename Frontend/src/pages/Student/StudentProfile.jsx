
import { useEffect, useState } from 'react'

import {
    UserRound,
    Mail,
    GraduationCap,
    Edit,
    Save,
    X
} from 'lucide-react'

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000'

function StudentProfile() {
    const [profile, setProfile] = useState({
        name: '',
        email: '',
        university: '',
        department: ''
    })

    const [formData, setFormData] = useState({
        name: '',
        department: ''
    })

    const [isEditing, setIsEditing] = useState(false)
    const [loading, setLoading] = useState(true)
    const [saving, setSaving] = useState(false)

    const [error, setError] = useState('')
    const [success, setSuccess] = useState('')

    // Fetch logged-in student profile
    useEffect(() => {
        const fetchProfile = async () => {
            try {
                const token = localStorage.getItem('token')

                if (!token) {
                    throw new Error('Please login to view your profile.')
                }

                const response = await fetch(
                    `${API_URL}/api/auth/me`,
                    {
                        method: 'GET',
                        headers: {
                            Authorization: `Bearer ${token}`
                        }
                    }
                )

                const data = await response.json()

                if (!response.ok) {
                    throw new Error(
                        data.message || 'Failed to load profile'
                    )
                }

                const user = data.user

                const profileData = {
                    name: user.name || '',
                    email: user.email || '',
                    university: user.university_name || '',
                    department: user.department || ''
                }

                setProfile(profileData)

                setFormData({
                    name: profileData.name,
                    department: profileData.department
                })

            } catch (error) {
                setError(error.message)
            } finally {
                setLoading(false)
            }
        }

        fetchProfile()
    }, [])

    // Handle input changes
    const handleChange = (e) => {
        const { name, value } = e.target

        setFormData((prev) => ({
            ...prev,
            [name]: value
        }))
    }

    // Save profile changes
    const handleSave = async (e) => {
        e.preventDefault()

        setError('')
        setSuccess('')

        if (!formData.name.trim()) {
            setError('Name is required.')
            return
        }

        try {
            setSaving(true)

            const token = localStorage.getItem('token')

            const response = await fetch(
                `${API_URL}/api/student/profile`,
                {
                    method: 'PATCH',
                    headers: {
                        'Content-Type': 'application/json',
                        Authorization: `Bearer ${token}`
                    },
                    body: JSON.stringify({
                        name: formData.name.trim(),
                        department: formData.department.trim()
                    })
                }
            )

            const data = await response.json()

            if (!response.ok) {
                throw new Error(
                    data.message || 'Failed to update profile'
                )
            }

            const updatedProfile = {
                ...profile,
                name: data.user.name,
                department: data.user.department || ''
            }

            setProfile(updatedProfile)

            setFormData({
                name: updatedProfile.name,
                department: updatedProfile.department
            })

            // Update existing local user information
            const storedUser = localStorage.getItem('user')

            if (storedUser) {
                const user = JSON.parse(storedUser)

                localStorage.setItem(
                    'user',
                    JSON.stringify({
                        ...user,
                        name: updatedProfile.name,
                        department: updatedProfile.department
                    })
                )
            }

            setIsEditing(false)
            setSuccess('Profile updated successfully!')

        } catch (error) {
            setError(error.message)
        } finally {
            setSaving(false)
        }
    }

    // Cancel editing
    const handleCancel = () => {
        setFormData({
            name: profile.name,
            department: profile.department
        })

        setError('')
        setSuccess('')
        setIsEditing(false)
    }

    if (loading) {
        return (
            <div className='flex min-h-60 items-center justify-center'>
                <p className='text-sm font-medium text-gray-500'>
                    Loading profile...
                </p>
            </div>
        )
    }

    return (
        <div className='mx-auto max-w-4xl space-y-6'>

            {/* Heading */}
            <div>
                <h1 className='text-2xl font-bold text-gray-900'>
                    My Profile
                </h1>

                <p className='mt-1 text-sm text-gray-500'>
                    View and manage your student information.
                </p>
            </div>

            {/* Messages */}
            {error && (
                <div className='rounded-lg border border-red-200 bg-red-50 p-3 text-sm text-red-600'>
                    {error}
                </div>
            )}

            {success && (
                <div className='rounded-lg border border-green-200 bg-green-50 p-3 text-sm text-green-700'>
                    {success}
                </div>
            )}

            {/* Profile Header */}
            <div className='rounded-xl border border-gray-200 bg-white p-6 shadow-sm'>
                <div className='flex flex-col items-center gap-4 sm:flex-row'>

                    <div className='flex h-20 w-20 items-center justify-center rounded-full bg-blue-100'>
                        <UserRound className='h-10 w-10 text-blue-600' />
                    </div>

                    <div className='text-center sm:text-left'>
                        <h2 className='text-xl font-bold text-gray-900'>
                            {profile.name}
                        </h2>

                        <p className='mt-1 text-sm text-gray-500'>
                            Student Account
                        </p>

                        <p className='mt-1 text-sm text-blue-600'>
                            {profile.university || 'University not available'}
                        </p>
                    </div>

                </div>
            </div>

            {/* Profile Information */}
            <div className='rounded-xl border border-gray-200 bg-white p-6 shadow-sm'>

                <div className='mb-6 flex items-center justify-between gap-3'>
                    <div>
                        <h2 className='text-lg font-bold text-gray-900'>
                            Personal Information
                        </h2>

                        <p className='mt-1 text-sm text-gray-500'>
                            Your registered student details
                        </p>
                    </div>

                    {!isEditing && (
                        <button
                            onClick={() => {
                                setError('')
                                setSuccess('')
                                setIsEditing(true)
                            }}
                            className='inline-flex items-center gap-2 rounded-lg border border-gray-200 px-4 py-2 text-sm font-semibold text-gray-700 hover:bg-gray-50'
                        >
                            <Edit className='h-4 w-4' />
                            Edit
                        </button>
                    )}
                </div>

                <form onSubmit={handleSave}>

                    <div className='grid gap-5 sm:grid-cols-2'>

                        {/* Full Name */}
                        <div>
                            <label className='mb-2 block text-sm font-medium text-gray-700'>
                                Full Name
                            </label>

                            <div className='relative'>
                                <UserRound className='absolute left-3 top-3 h-4 w-4 text-gray-400' />

                                <input
                                    type='text'
                                    name='name'
                                    value={formData.name}
                                    onChange={handleChange}
                                    disabled={!isEditing || saving}
                                    required
                                    className='w-full rounded-lg border border-gray-200 py-2.5 pl-10 pr-3 text-sm outline-none focus:border-blue-500 disabled:bg-gray-50'
                                />
                            </div>
                        </div>

                        {/* Email */}
                        <div>
                            <label className='mb-2 block text-sm font-medium text-gray-700'>
                                University Email
                            </label>

                            <div className='relative'>
                                <Mail className='absolute left-3 top-3 h-4 w-4 text-gray-400' />

                                <input
                                    type='email'
                                    value={profile.email}
                                    disabled
                                    className='w-full rounded-lg border border-gray-200 bg-gray-50 py-2.5 pl-10 pr-3 text-sm outline-none'
                                />
                            </div>
                        </div>

                        {/* University */}
                        <div>
                            <label className='mb-2 block text-sm font-medium text-gray-700'>
                                University
                            </label>

                            <div className='relative'>
                                <GraduationCap className='absolute left-3 top-3 h-4 w-4 text-gray-400' />

                                <input
                                    type='text'
                                    value={profile.university}
                                    disabled
                                    className='w-full rounded-lg border border-gray-200 bg-gray-50 py-2.5 pl-10 pr-3 text-sm outline-none'
                                />
                            </div>
                        </div>

                        {/* Department */}
                        <div>
                            <label className='mb-2 block text-sm font-medium text-gray-700'>
                                Department
                            </label>

                            <input
                                type='text'
                                name='department'
                                value={formData.department}
                                onChange={handleChange}
                                disabled={!isEditing || saving}
                                className='w-full rounded-lg border border-gray-200 px-3 py-2.5 text-sm outline-none focus:border-blue-500 disabled:bg-gray-50'
                            />
                        </div>

                    </div>

                    {/* Action Buttons */}
                    {isEditing && (
                        <div className='mt-6 flex flex-wrap justify-end gap-3 border-t border-gray-100 pt-5'>

                            <button
                                type='button'
                                onClick={handleCancel}
                                disabled={saving}
                                className='inline-flex items-center gap-2 rounded-lg border border-gray-200 px-5 py-2.5 text-sm font-semibold text-gray-700 hover:bg-gray-50 disabled:opacity-50'
                            >
                                <X className='h-4 w-4' />
                                Cancel
                            </button>

                            <button
                                type='submit'
                                disabled={saving}
                                className='inline-flex items-center gap-2 rounded-lg bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-50'
                            >
                                <Save className='h-4 w-4' />
                                {saving ? 'Saving...' : 'Save Changes'}
                            </button>

                        </div>
                    )}

                </form>
            </div>

        </div>
    )
}

export default StudentProfile
