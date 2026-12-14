
import pool from '../config/db.js'

// Admin Dashboard
export const getAdminDashboard = async (req, res) => {
    try {
        // Get event statistics
        const eventStatsResult = await pool.query(`
            SELECT
                COUNT(*)::int AS total_events,
                COUNT(*) FILTER (
                    WHERE status = 'approved'
                )::int AS approved_events,
                COUNT(*) FILTER (
                    WHERE status = 'pending'
                )::int AS pending_events,
                COUNT(*) FILTER (
                    WHERE status = 'rejected'
                )::int AS rejected_events
            FROM events
        `)

        // Count registered students
        const usersResult = await pool.query(`
            SELECT COUNT(*)::int AS total_users
            FROM users
            WHERE role = 'student'
        `)

        // Get latest submitted events
        const recentEventsResult = await pool.query(`
            SELECT
                e.id,
                e.title,
                e.event_date,
                e.status,
                u.name AS university,
                c.name AS category
            FROM events e
            LEFT JOIN universities u
                ON e.uni_id = u.id
            LEFT JOIN categories c
                ON e.category_id = c.id
            ORDER BY e.created_at DESC
            LIMIT 5
        `)

        res.status(200).json({
            success: true,
            stats: {
                ...eventStatsResult.rows[0],
                total_users: usersResult.rows[0].total_users
            },
            recentEvents: recentEventsResult.rows
        })

    } catch (error) {
        console.error('Admin dashboard error:', error)

        res.status(500).json({
            success: false,
            message: 'Failed to load admin dashboard'
        })
    }
}


// Get All Registered Students
export const getAllUsers = async (req, res) => {
    try {
        const result = await pool.query(`
            SELECT
                users.id,
                users.name,
                users.email,
                users.department,
                universities.name AS university
            FROM users
            LEFT JOIN universities
                ON users.uni_id = universities.id
            WHERE users.role = 'student'
            ORDER BY users.created_at DESC
        `)

        res.status(200).json({
            success: true,
            totalUsers: result.rows.length,
            users: result.rows
        })

    } catch (error) {
        console.error('Get all users error:', error)

        res.status(500).json({
            success: false,
            message: 'Failed to load users'
        })
    }
}
