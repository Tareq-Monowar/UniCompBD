
import { useEffect, useState } from 'react'
import {
  Bell,
  Mail,
  CalendarDays,
  CheckCircle,
  Megaphone,
  Save,
  RotateCcw,
} from 'lucide-react'

const defaultSettings = {
  inApp: true,
  email: true,
  eventUpdates: true,
  upcomingReminders: true,
  newEvents: false,
}

function NotificationSettings() {
  const [settings, setSettings] = useState(defaultSettings)
  const [saved, setSaved] = useState(false)

  // Load saved settings
  useEffect(() => {
    const storedSettings = localStorage.getItem('notificationSettings')

    if (storedSettings) {
      try {
        setSettings({
          ...defaultSettings,
          ...JSON.parse(storedSettings),
        })
      } catch {
        localStorage.removeItem('notificationSettings')
      }
    }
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

  const notificationOptions = [
    {
      name: 'eventUpdates',
      title: 'Event Status Updates',
      description:
        'Get notified when your submitted event is approved or rejected.',
      icon: CheckCircle,
    },
    {
      name: 'upcomingReminders',
      title: 'Upcoming Event Reminders',
      description:
        'Receive reminders about upcoming university events and deadlines.',
      icon: CalendarDays,
    },
    {
      name: 'newEvents',
      title: 'New Event Notifications',
      description:
        'Get updates when new events are published on UniCompBD.',
      icon: Megaphone,
    },
  ]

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
          checked ? 'left-5.5' : 'left-0.5'
        }`}
      />
    </button>
  )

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
              Manage how and when you receive notifications.
            </p>
          </div>
        </div>
      </div>

      {/* Notification Channels */}
      <div className='mb-6 rounded-2xl border border-gray-200 bg-white p-6 shadow-sm'>

        <h2 className='mb-5 text-lg font-semibold text-gray-900'>
          Notification Channels
        </h2>

        {/* In-app */}
        <div className='flex items-center justify-between gap-4 border-b border-gray-100 py-5'>
          <div className='flex items-start gap-4'>
            <div className='rounded-lg bg-blue-50 p-3'>
              <Bell className='h-5 w-5 text-blue-600' />
            </div>

            <div>
              <h3 className='font-medium text-gray-800'>
                In-App Notifications
              </h3>

              <p className='mt-1 text-sm text-gray-500'>
                Receive notifications inside your UniCompBD account.
              </p>
            </div>
          </div>

          <Toggle
            checked={settings.inApp}
            onChange={() => handleToggle('inApp')}
          />
        </div>

        {/* Email */}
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
                Receive updates through your registered email address.
              </p>
            </div>
          </div>

          <Toggle
            checked={settings.email}
            onChange={() => handleToggle('email')}
          />
        </div>
      </div>

      {/* Notification Types */}
      <div className='mb-6 rounded-2xl border border-gray-200 bg-white p-6 shadow-sm'>

        <h2 className='mb-2 text-lg font-semibold text-gray-900'>
          Notification Preferences
        </h2>

        <p className='mb-5 text-sm text-gray-500'>
          Select which types of notifications you want to receive.
        </p>

        <div className='divide-y divide-gray-100'>
          {notificationOptions.map((item) => {
            const Icon = item.icon

            return (
              <div
                key={item.name}
                className='flex items-center justify-between gap-4 py-5'
              >
                <div className='flex items-start gap-4'>
                  <div className='rounded-lg bg-gray-100 p-3'>
                    <Icon className='h-5 w-5 text-gray-600' />
                  </div>

                  <div>
                    <h3 className='font-medium text-gray-800'>
                      {item.title}
                    </h3>

                    <p className='mt-1 text-sm text-gray-500'>
                      {item.description}
                    </p>
                  </div>
                </div>

                <Toggle
                  checked={settings[item.name]}
                  onChange={() => handleToggle(item.name)}
                />
              </div>
            )
          })}
        </div>
      </div>

      {/* Information */}
      <div className='mb-6 rounded-xl border border-blue-100 bg-blue-50 p-4'>
        <p className='text-sm text-blue-800'>
          <strong>Note:</strong> Turning off a notification channel
          disables that delivery method. Your notification preferences
          are saved in this browser for now. Actual emails and in-app
          alerts will work after backend integration.
        </p>
      </div>

      {/* Actions */}
      <div className='flex flex-wrap items-center justify-between gap-4'>
        <button
          type='button'
          onClick={handleReset}
          className='flex items-center gap-2 rounded-lg border border-gray-300 px-5 py-2.5 text-sm font-medium text-gray-700 transition hover:bg-gray-100'
        >
          <RotateCcw className='h-4 w-4' />
          Reset Defaults
        </button>

        <div className='flex items-center gap-3'>
          {saved && (
            <span className='text-sm font-medium text-green-600'>
              Settings saved!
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
