import pool from '../config/db.js'

// Get Student Dashboard
export const getStudentDashboard = async (req, res) => {
    try {
        const studentId = req.user.id

        // 1. Get event statistics
        const statsResult = await pool.query(
            `SELECT
                COUNT(*)::INT AS total_events,
                COUNT(*) FILTER (
                    WHERE status = 'approved'
                )::INT AS approved_events,
                COUNT(*) FILTER (
                    WHERE status = 'pending'
                )::INT AS pending_events,
                COUNT(*) FILTER (
                    WHERE status = 'rejected'
                )::INT AS rejected_events
             FROM events
             WHERE submitted_by = $1`,
            [studentId]
        )

        // 2. Get recent submissions
        const recentResult = await pool.query(
            `SELECT
                e.id,
                e.title,
                e.event_date,
                e.status,
                c.name AS category,
                u.name AS university
             FROM events e
             LEFT JOIN categories c ON e.category_id = c.id
             LEFT JOIN universities u ON e.uni_id = u.id
             WHERE e.submitted_by = $1
             ORDER BY e.created_at DESC
             LIMIT 5`,
            [studentId]
        )

        res.status(200).json({
            success: true,
            message: 'Student dashboard fetched successfully',
            stats: statsResult.rows[0],
            recentEvents: recentResult.rows
        })

    } catch (error) {
        console.error('Student dashboard error:', error)

        res.status(500).json({
            success: false,
            message: 'Internal server error'
        })
    }
}


// Update Student Profile
export const updateStudentProfile = async (req, res) => {
    try {
        const studentId = req.user.id
        const { name, department } = req.body

        if (!name?.trim()) {
            return res.status(400).json({
                success: false,
                message: 'Name is required'
            })
        }

        const result = await pool.query(
            `UPDATE users
             SET name = $1,
                 department = $2
             WHERE id = $3
               AND role = 'student'
             RETURNING
                id,
                name,
                email,
                role,
                uni_id,
                department,
                created_at`,
            [
                name.trim(),
                department?.trim() || null,
                studentId
            ]
        )

        if (result.rows.length === 0) {
            return res.status(404).json({
                success: false,
                message: 'Student not found'
            })
        }

        res.status(200).json({
            success: true,
            message: 'Profile updated successfully',
            user: result.rows[0]
        })

    } catch (error) {
        console.error('Update student profile error:', error)

        res.status(500).json({
            success: false,
            message: 'Internal server error'
        })
    }
}