
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'

// Layouts
import PublicLayout from './layouts/PublicLayout'
import StudentLayout from './layouts/StudentLayout'
import AdminLayout from './layouts/AdminLayout'

// Public Pages
import Home from './pages/Home'
import Events from './pages/Events'
import About from './pages/About'
import EventDetails from './pages/EventDetails'

// Student Pages
import StudentDashboard from './pages/Student/StudentDashboard'
import MyEvents from './pages/Student/MyEvents'
import StudentProfile from './pages/Student/StudentProfile'
import NotificationSettings from './pages/Student/NotificationSettings'
import Notifications from './pages/Student/Notifications'
import SubmitEvent from './pages/SubmitEvent'

// Admin Pages
import AdminDashboard from './pages/Admin/AdminDashboard'
import ManageEvents from './pages/Admin/ManageEvents'
import ManageUsers from './pages/Admin/ManageUsers'
import ManageCategories from './pages/Admin/ManageCategories'
import ManageUniversities from './pages/Admin/ManageUniversities'

// Authentication
import Login from './components/Login'
import Signup from './components/Signup'

// Protected Route
const RequireAuth = ({ children, role }) => {
    const token = localStorage.getItem('token')
    const userRole = localStorage.getItem('role')?.toLowerCase()

    // User is not logged in
    if (!token) {
        return <Navigate to='/login' replace />
    }

    // Invalid role
    if (userRole !== 'student' && userRole !== 'admin') {
        return <Navigate to='/login' replace />
    }

    // Wrong role accessing this route
    if (userRole !== role) {
        return (
            <Navigate
                to={userRole === 'admin' ? '/admin/dashboard' : '/student/dashboard'}
                replace
            />
        )
    }

    return children
}

// Guest Only Route
const GuestOnly = ({ children }) => {
    const token = localStorage.getItem('token')
    const userRole = localStorage.getItem('role')?.toLowerCase()

    if (token && userRole === 'admin') {
        return <Navigate to='/admin/dashboard' replace />
    }

    if (token && userRole === 'student') {
        return <Navigate to='/student/dashboard' replace />
    }

    return children
}

function App() {
    return (
        <BrowserRouter>
            <Routes>

                {/* Public Routes */}
                <Route element={<PublicLayout />}>
                    <Route path='/' element={<Home />} />
                    <Route path='/events' element={<Events />} />
                    <Route path='/events/:id' element={<EventDetails />} />

                    {/* Guest can access this page, but submission requires login */}
                    <Route path='/submit-event' element={<SubmitEvent />} />

                    <Route path='/about' element={<About />} />

                    {/* Guest Only Authentication Routes */}
                    <Route
                        path='/login'
                        element={
                            <GuestOnly>
                                <Login />
                            </GuestOnly>
                        }
                    />

                    <Route
                        path='/signup'
                        element={
                            <GuestOnly>
                                <Signup />
                            </GuestOnly>
                        }
                    />
                </Route>

                {/* Student Routes */}
                <Route
                    path='/student'
                    element={
                        <RequireAuth role='student'>
                            <StudentLayout />
                        </RequireAuth>
                    }
                >
                    <Route
                        index
                        element={<Navigate to='dashboard' replace />}
                    />

                    <Route path='dashboard' element={<StudentDashboard />} />

                    {/* Browse Events */}
                    <Route path='events' element={<Events />} />
                    <Route path='events/:id' element={<EventDetails />} />

                    <Route path='my-events' element={<MyEvents />} />
                    <Route path='submit-event' element={<SubmitEvent />} />

                    <Route
                        path='notifications-settings'
                        element={<NotificationSettings />}
                    />

                    <Route path='notifications' element={<Notifications />} />
                    <Route path='profile' element={<StudentProfile />} />
                </Route>

                {/* Admin Routes */}
                <Route
                    path='/admin'
                    element={
                        <RequireAuth role='admin'>
                            <AdminLayout />
                        </RequireAuth>
                    }
                >
                    <Route
                        index
                        element={<Navigate to='dashboard' replace />}
                    />

                    <Route path='dashboard' element={<AdminDashboard />} />

                    {/* Browse Events */}
                    <Route path='events' element={<Events />} />
                    <Route path='events/:id' element={<EventDetails />} />

                    {/* Manage Events */}
                    <Route path='manage-events' element={<ManageEvents />} />

                    <Route path='users' element={<ManageUsers />} />
                    <Route path='categories' element={<ManageCategories />} />
                    <Route path='universities' element={<ManageUniversities />} />
                </Route>

                {/* 404 Not Found */}
                <Route
                    path='*'
                    element={
                        <div className='flex min-h-screen items-center justify-center'>
                            <h1 className='text-3xl font-bold text-gray-800'>
                                404 - Page Not Found
                            </h1>
                        </div>
                    }
                />

            </Routes>
        </BrowserRouter>
    )
}

export default App
