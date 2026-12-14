
import { useEffect, useState } from 'react'
import {
  Bell,
  Mail,
  Save,
  RotateCcw,
} from 'lucide-react'

const defaultSettings = {
  website: true,
  email: true,
}

function NotificationSettings() {
  const [settings, setSettings] = useState(defaultSettings)
  const [saved, setSaved] = useState(false)
  const [isLoaded, setIsLoaded] = useState(false)

  // Load saved settings
  useEffect(() => {
    const storedSettings = localStorage.getItem(
      'notificationSettings'
    )

    if (storedSettings) {
      try {
        const parsedSettings = JSON.parse(storedSettings)

        setSettings({
          website:
            parsedSettings.website ??
            parsedSettings.inApp ??
            defaultSettings.website,
          email:
            parsedSettings.email ?? defaultSettings.email,
        })
      } catch {
        localStorage.removeItem('notificationSettings')
      }
    }

    setIsLoaded(true)
  }, [])

  // Handle toggle changes
  const handleToggle = (name) => {
    setSettings((previous) => ({
      ...previous,
      [name]: !previous[name],
    }))

    setSaved(false)
  }

  // Save settings
  const handleSave = () => {
    localStorage.setItem(
      'notificationSettings',
      JSON.stringify(settings)
    )

    setSaved(true)
  }

  // Reset settings
  const handleReset = () => {
    setSettings(defaultSettings)

    localStorage.setItem(
      'notificationSettings',
      JSON.stringify(defaultSettings)
    )

    setSaved(true)
  }

  // Reusable Toggle
  const Toggle = ({ checked, onChange }) => (
    <button
      type='button'
      onClick={onChange}
      role='switch'
      aria-checked={checked}
      className={`relative h-6 w-11 shrink-0 rounded-full transition ${
        checked ? 'bg-blue-600' : 'bg-gray-300'
      }`}
    >
      <span
        className={`absolute top-0.5 h-5 w-5 rounded-full bg-white shadow transition-all ${
          checked ? 'left-5' : 'left-0.5'
        }`}
      />
    </button>
  )

  if (!isLoaded) return null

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
          />
        </div>
      </div>

      {/* Information */}
      <div className='mt-6 rounded-xl border border-blue-100 bg-blue-50 p-4'>
        <p className='text-sm text-blue-800'>
          <strong>Note:</strong> Website and email notifications
          can be enabled or disabled independently.
          Your preferences are currently saved in this browser.
          Actual notifications will be available after backend
          integration.
        </p>
      </div>

      {/* Actions */}
      <div className='mt-6 flex flex-wrap items-center justify-between gap-4'>

        <button
          type='button'
          onClick={handleReset}
          className='flex items-center gap-2 rounded-lg border border-gray-300 px-5 py-2.5 text-sm font-medium text-gray-700 transition hover:bg-gray-100'
        >
          <RotateCcw className='h-4 w-4' />
          Reset Defaults
        </button>

        <div className='flex items-center gap-3'>
          {saved ? (
            <span className='text-sm font-medium text-green-600'>
              Settings saved!
            </span>
          ) : (
            <span className='text-sm text-gray-500'>
              Unsaved changes
            </span>
          )}

          <button
            type='button'
            onClick={handleSave}
            className='flex items-center gap-2 rounded-lg bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-blue-700'
          >
            <Save className='h-4 w-4' />
            Save Settings
          </button>
        </div>

      </div>
    </div>
  )
}

export default NotificationSettings
