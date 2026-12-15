
import { useEffect, useState } from 'react'
import {
  Bell,
  Mail,
  Save,
  RotateCcw,
} from 'lucide-react'

const API_URL = import.meta.env.VITE_API_URL

const defaultSettings = {
  website: true,
  email: true,
}

function NotificationSettings() {
  const [settings, setSettings] = useState(defaultSettings)
  const [isLoaded, setIsLoaded] = useState(false)
  const [isSaving, setIsSaving] = useState(false)
  const [saved, setSaved] = useState(false)
  const [error, setError] = useState('')
  const [successMessage, setSuccessMessage] = useState('')

  const getToken = () => localStorage.getItem('token')

  // Load settings from backend
  useEffect(() => {
    const fetchSettings = async () => {
      const token = getToken()

      if (!token) {
        setError('Please login to view notification settings.')
        setIsLoaded(true)
        return
      }

      try {
        const response = await fetch(
          `${API_URL}/api/notifications/settings`,
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          }
        )

        const data = await response.json()

        if (!response.ok || !data.success) {
          throw new Error(
            data.message || 'Failed to load notification settings.'
          )
        }

        const savedSettings =
          data.settings || data.data?.settings || data.data || {}

        setSettings({
          website:
            savedSettings.website_enabled ??
            defaultSettings.website,
          email:
            savedSettings.email_enabled ??
            defaultSettings.email,
        })
      } catch (err) {
        setError(err.message || 'Something went wrong.')
      } finally {
        setIsLoaded(true)
      }
    }

    fetchSettings()
  }, [])

  // Handle toggle changes
  const handleToggle = (name) => {
    setSettings((previous) => ({
      ...previous,
      [name]: !previous[name],
    }))

    setSaved(false)
    setError('')
    setSuccessMessage('')
  }

  // Save settings to backend
  const saveSettings = async (newSettings) => {
    const token = getToken()

    if (!token) {
      setError('Please login again.')
      return
    }

    setIsSaving(true)
    setError('')
    setSuccessMessage('')
    setSaved(false)

    try {
      const response = await fetch(
        `${API_URL}/api/notifications/settings`,
        {
          method: 'PUT',
          headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify({
            website_enabled: newSettings.website,
            email_enabled: newSettings.email,
          }),
        }
      )

      const data = await response.json()

      if (!response.ok || !data.success) {
        throw new Error(
          data.message || 'Failed to save notification settings.'
        )
      }

      setSettings(newSettings)
      setSaved(true)
      setSuccessMessage('Settings saved successfully!')
    } catch (err) {
      setError(err.message || 'Something went wrong.')
    } finally {
      setIsSaving(false)
    }
  }

  const handleSave = () => {
    saveSettings(settings)
  }

  // Reset settings and save defaults to backend
  const handleReset = () => {
    saveSettings(defaultSettings)
  }

  // Reusable Toggle
  const Toggle = ({ checked, onChange, disabled }) => (
    <button
      type='button'
      role='switch'
      aria-checked={checked}
      disabled={disabled}
      onClick={onChange}
      className={`relative h-6 w-11 shrink-0 rounded-full transition ${
        checked ? 'bg-blue-600' : 'bg-gray-300'
      } ${disabled ? 'cursor-not-allowed opacity-60' : ''}`}
    >
      <span
        className={`absolute top-0.5 h-5 w-5 rounded-full bg-white shadow transition-all ${
          checked ? 'left-5' : 'left-0.5'
        }`}
      />
    </button>
  )

  if (!isLoaded) {
    return (
      <div className='py-16 text-center text-sm text-gray-500'>
        Loading notification settings...
      </div>
    )
  }

  return (
    <div className='mx-auto max-w-4xl'>

      {/* Header */}
      <div className='mb-8'>
        <div className='mb-3 flex items-center gap-3'>
          <div className='rounded-xl bg-blue-100 p-3'>
            <Bell className='h-7 w-7 text-blue-600' />
          </div>

          <div>
            <h1 className='text-2xl font-bold text-gray-900'>
              Notification Settings
            </h1>

            <p className='mt-1 text-sm text-gray-500'>
              Manage how you receive event notifications.
            </p>
          </div>
        </div>
      </div>

      {/* Notification Settings */}
      <div className='rounded-2xl border border-gray-200 bg-white p-6 shadow-sm'>

        <h2 className='mb-2 text-lg font-semibold text-gray-900'>
          Notification Channels
        </h2>

        <p className='mb-5 text-sm text-gray-500'>
          Choose where you want to receive notifications
          when an event is approved by an admin.
        </p>

        {/* Website Notification */}
        <div className='flex items-center justify-between gap-4 border-b border-gray-100 py-5'>
          <div className='flex items-start gap-4'>
            <div className='rounded-lg bg-blue-50 p-3'>
              <Bell className='h-5 w-5 text-blue-600' />
            </div>

            <div>
              <h3 className='font-medium text-gray-800'>
                Website Notifications
              </h3>

              <p className='mt-1 text-sm text-gray-500'>
                Receive notifications inside your UniCompBD
                account when a new event is approved.
                Click the notification to view event details.
              </p>
            </div>
          </div>

          <Toggle
            checked={settings.website}
            onChange={() => handleToggle('website')}
            disabled={isSaving}
          />
        </div>

        {/* Email Notification */}
        <div className='flex items-center justify-between gap-4 py-5'>
          <div className='flex items-start gap-4'>
            <div className='rounded-lg bg-green-50 p-3'>
              <Mail className='h-5 w-5 text-green-600' />
            </div>

            <div>
              <h3 className='font-medium text-gray-800'>
                Email Notifications
              </h3>

              <p className='mt-1 text-sm text-gray-500'>
                Receive email notifications at your registered
                email address when an event is approved.
              </p>
            </div>
          </div>

          <Toggle
            checked={settings.email}
            onChange={() => handleToggle('email')}
            disabled={isSaving}
          />
        </div>
      </div>

      {/* Information */}
      <div className='mt-6 rounded-xl border border-blue-100 bg-blue-50 p-4'>
        <p className='text-sm text-blue-800'>
          <strong>Note:</strong> Website and email notifications
          can be enabled or disabled independently.
          Your preferences are saved to your UniCompBD account.
        </p>
      </div>

      {/* Error Message */}
      {error && (
        <div className='mt-4 rounded-lg border border-red-200 bg-red-50 p-3 text-sm text-red-700'>
          {error}
        </div>
      )}

      {/* Actions */}
      <div className='mt-6 flex flex-wrap items-center justify-between gap-4'>

        <button
          type='button'
          onClick={handleReset}
          disabled={isSaving}
          className='flex items-center gap-2 rounded-lg border border-gray-300 px-5 py-2.5 text-sm font-medium text-gray-700 transition hover:bg-gray-100 disabled:cursor-not-allowed disabled:opacity-60'
        >
          <RotateCcw className='h-4 w-4' />
          Reset Defaults
        </button>

        <div className='flex flex-wrap items-center gap-3'>
          {successMessage && (
            <span className='text-sm font-medium text-green-600'>
              {successMessage}
            </span>
          )}

          {!saved && !successMessage && (
            <span className='text-sm text-gray-500'>
              Unsaved changes
            </span>
          )}

          <button
            type='button'
            onClick={handleSave}
            disabled={isSaving}
            className='flex items-center gap-2 rounded-lg bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-60'
          >
            <Save className='h-4 w-4' />
            {isSaving ? 'Saving...' : 'Save Settings'}
          </button>
        </div>

      </div>
    </div>
  )
}

export default NotificationSettings
