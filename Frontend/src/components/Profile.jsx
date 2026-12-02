import { User, Mail, GraduationCap, MapPin, Edit3 } from 'lucide-react'

function Profile() {
  // Demo user data
  // Later these will come from logged-in user
  const user = {
    name: 'Tareq Monowar',
    email: 'tareq@student.sust.edu',
    university: 'Shahjalal University of Science and Technology',
    department: 'Software Engineering',
    location: 'Sylhet, Bangladesh',
  }

  return (
    <div className="min-h-screen bg-gray-50 px-6 py-10">

      <div className="mx-auto max-w-3xl">

        {/* Profile Header */}
        <div className="rounded-2xl bg-white p-8 shadow-sm">

          <div className="flex flex-col items-center gap-5 sm:flex-row">

            {/* Avatar */}
            <div className="flex h-24 w-24 items-center justify-center rounded-full bg-blue-100">
              <User className="h-12 w-12 text-blue-600" />
            </div>

            {/* Basic Information */}
            <div className="flex-1 text-center sm:text-left">

              <h1 className="text-2xl font-bold text-gray-900">
                {user.name}
              </h1>

              <p className="mt-1 text-sm text-gray-500">
                Student
              </p>

              <p className="mt-2 flex items-center justify-center gap-2 text-sm text-gray-600 sm:justify-start">
                <Mail className="h-4 w-4" />
                {user.email}
              </p>

            </div>

            {/* Edit Button */}
            <button
              type="button"
              className="inline-flex items-center gap-2 rounded-lg border border-gray-200 px-4 py-2 text-sm font-medium text-gray-700 transition hover:bg-gray-50"
            >
              <Edit3 className="h-4 w-4" />
              Edit Profile
            </button>

          </div>

        </div>


        {/* Personal Information */}
        <div className="mt-6 rounded-2xl bg-white p-8 shadow-sm">

          <h2 className="text-xl font-bold text-gray-900">
            Personal Information
          </h2>

          <div className="mt-6 grid gap-5 sm:grid-cols-2">

            {/* University */}
            <div className="rounded-xl border border-gray-200 p-4">

              <div className="flex items-center gap-3">

                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-blue-50">
                  <GraduationCap className="h-5 w-5 text-blue-600" />
                </div>

                <div>
                  <p className="text-xs text-gray-500">
                    University
                  </p>

                  <p className="mt-1 text-sm font-semibold text-gray-800">
                    {user.university}
                  </p>
                </div>

              </div>

            </div>


            {/* Department */}
            <div className="rounded-xl border border-gray-200 p-4">

              <div className="flex items-center gap-3">

                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-blue-50">
                  <GraduationCap className="h-5 w-5 text-blue-600" />
                </div>

                <div>
                  <p className="text-xs text-gray-500">
                    Department
                  </p>

                  <p className="mt-1 text-sm font-semibold text-gray-800">
                    {user.department}
                  </p>
                </div>

              </div>

            </div>


            {/* Location */}
            <div className="rounded-xl border border-gray-200 p-4 sm:col-span-2">

              <div className="flex items-center gap-3">

                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-blue-50">
                  <MapPin className="h-5 w-5 text-blue-600" />
                </div>

                <div>
                  <p className="text-xs text-gray-500">
                    Location
                  </p>

                  <p className="mt-1 text-sm font-semibold text-gray-800">
                    {user.location}
                  </p>
                </div>

              </div>

            </div>

          </div>

        </div>


        {/* Activity */}
        <div className="mt-6 grid gap-4 sm:grid-cols-3">

          <div className="rounded-2xl bg-white p-6 text-center shadow-sm">
            <p className="text-2xl font-bold text-gray-900">
              0
            </p>
            <p className="mt-1 text-sm text-gray-500">
              Bookmarked Events
            </p>
          </div>

          <div className="rounded-2xl bg-white p-6 text-center shadow-sm">
            <p className="text-2xl font-bold text-gray-900">
              0
            </p>
            <p className="mt-1 text-sm text-gray-500">
              Reminders
            </p>
          </div>

          <div className="rounded-2xl bg-white p-6 text-center shadow-sm">
            <p className="text-2xl font-bold text-gray-900">
              0
            </p>
            <p className="mt-1 text-sm text-gray-500">
              Submitted Events
            </p>
          </div>

        </div>

      </div>

    </div>
  )
}

export default Profile