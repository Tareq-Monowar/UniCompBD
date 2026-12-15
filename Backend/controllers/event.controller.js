import pool from '../config/db.js'
import {
    createEventApprovalNotifications
} from '../services/notification.service.js'
// ==========================================
// 1. Create Event (Student)
// ==========================================

export const createEvent = async (req, res) => {
    try {
        const {
            title,
            description,
            uni_id,
            category_id,
            venue,
            organizer,
            event_date,
            registration_start_date,
            registration_deadline,
            registration_link,
            contact,
            facebook_link
        } = req.body

        const studentId = req.user.id

        // Required field validation
        if (
            !title?.trim() ||
            !description?.trim() ||
            !uni_id ||
            !category_id ||
            !event_date ||
            !registration_start_date ||
            !registration_deadline
        ) {
            return res.status(400).json({
                success: false,
                message: 'Please provide all required event information.'
            })
        }

        // Validate numeric foreign keys
        const universityId = Number(uni_id)
        const categoryId = Number(category_id)

        if (
            !Number.isInteger(universityId) ||
            universityId <= 0 ||
            !Number.isInteger(categoryId) ||
            categoryId <= 0
        ) {
            return res.status(400).json({
                success: false,
                message: 'Invalid university or category ID.'
            })
        }

        // Validate date format: YYYY-MM-DD
        const isValidDate = (value) => {
            if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) {
                return false
            }

            const date = new Date(`${value}T00:00:00Z`)

            return (
                !Number.isNaN(date.getTime()) &&
                date.toISOString().slice(0, 10) === value
            )
        }

        if (
            !isValidDate(event_date) ||
            !isValidDate(registration_start_date) ||
            !isValidDate(registration_deadline)
        ) {
            return res.status(400).json({
                success: false,
                message: 'Invalid date. Use YYYY-MM-DD format.'
            })
        }

        // Registration start <= deadline <= event date
        if (
            registration_start_date > registration_deadline ||
            registration_deadline > event_date
        ) {
            return res.status(400).json({
                success: false,
                message:
                    'Date order must be: registration start, registration deadline, event date.'
            })
        }

        // Poster uploaded through Multer (configured in a later step)
        const posterUrl = req.file
            ? `/uploads/event-posters/${req.file.filename}`
            : null

        const result = await pool.query(
            `INSERT INTO events (
                title,
                description,
                uni_id,
                category_id,
                venue,
                organizer,
                event_date,
                registration_start_date,
                registration_deadline,
                registration_link,
                poster_url,
                submitted_by,
                status,
                contact,
                facebook_link
            )
            VALUES (
                $1, $2, $3, $4, $5, $6, $7, $8,
                $9, $10, $11, $12, 'pending', $13, $14
            )
            RETURNING *`,
            [
                title.trim(),
                description.trim(),
                universityId,
                categoryId,
                venue?.trim() || null,
                organizer?.trim() || null,
                event_date,
                registration_start_date,
                registration_deadline,
                registration_link?.trim() || null,
                posterUrl,
                studentId,
                contact?.trim() || null,
                facebook_link?.trim() || null
            ]
        )

        return res.status(201).json({
            success: true,
            message: 'Event submitted successfully. Waiting for admin approval.',
            event: result.rows[0]
        })
    } catch (error) {
        console.error('Create event error:', error)

        if (error.code === '23503') {
            return res.status(400).json({
                success: false,
                message: 'Invalid university, category, or user reference.'
            })
        }

        return res.status(500).json({
            success: false,
            message: 'Internal server error.'
        })
    }
}


// ==========================================
// 2. Get All Approved Events (Public)
// ==========================================

export const getAllEvents = async (req, res) => {
    try {
        const { search, category_id, uni_id } = req.query

        let query = `
            SELECT
                e.id,
                e.title,
                e.description,
                e.venue,
                e.organizer,
                e.event_date,
                e.registration_start_date,
                e.registration_deadline,
                e.registration_link,
                e.poster_url,
                e.contact,
                e.facebook_link,
                e.status,
                e.created_at,
                c.id AS category_id,
                c.name AS category,
                u.id AS uni_id,
                u.name AS university,
                u.short_name AS university_short_name
            FROM events e
            LEFT JOIN categories c ON e.category_id = c.id
            LEFT JOIN universities u ON e.uni_id = u.id
            WHERE e.status = 'approved'
        `

        const values = []
        let index = 1

        if (search?.trim()) {
            query += `
                AND (
                    e.title ILIKE $${index}
                    OR e.description ILIKE $${index}
                    OR u.name ILIKE $${index}
                    OR c.name ILIKE $${index}
                )
            `

            values.push(`%${search.trim()}%`)
            index++
        }

        if (category_id) {
            const categoryId = Number(category_id)

            if (!Number.isInteger(categoryId) || categoryId <= 0) {
                return res.status(400).json({
                    success: false,
                    message: 'Invalid category ID.'
                })
            }

            query += ` AND e.category_id = $${index}`
            values.push(categoryId)
            index++
        }

        if (uni_id) {
            const universityId = Number(uni_id)

            if (!Number.isInteger(universityId) || universityId <= 0) {
                return res.status(400).json({
                    success: false,
                    message: 'Invalid university ID.'
                })
            }

            query += ` AND e.uni_id = $${index}`
            values.push(universityId)
            index++
        }

        query += ` ORDER BY e.event_date ASC, e.created_at DESC`

        const result = await pool.query(query, values)

        return res.status(200).json({
            success: true,
            total: result.rows.length,
            events: result.rows
        })
    } catch (error) {
        console.error('Get all events error:', error)

        return res.status(500).json({
            success: false,
            message: 'Internal server error.'
        })
    }
}


// ==========================================
// 3. Get Event Details by ID (Public)
// ==========================================

export const getEventById = async (req, res) => {
    try {
        const { id } = req.params
        const eventId = Number(id)

        if (!Number.isInteger(eventId) || eventId <= 0) {
            return res.status(400).json({
                success: false,
                message: 'Invalid event ID.'
            })
        }

        const result = await pool.query(
            `SELECT
    e.id,
    e.title,
    e.description,
    e.venue,
    e.organizer,
    e.event_date,
    e.registration_start_date,
    e.registration_deadline,
    e.registration_link,
    e.poster_url,
    e.contact,
    e.facebook_link,
    e.status,
    e.created_at,
    c.id AS category_id,
    c.name AS category,
    u.id AS uni_id,
    u.name AS university,
    u.short_name AS university_short_name
FROM events e
LEFT JOIN categories c ON e.category_id = c.id
LEFT JOIN universities u ON e.uni_id = u.id
WHERE e.id = $1
AND e.status = 'approved'`,
            [eventId]
        )

        if (result.rows.length === 0) {
            return res.status(404).json({
                success: false,
                message: 'Event not found.'
            })
        }

        return res.status(200).json({
            success: true,
            event: result.rows[0]
        })
    } catch (error) {
        console.error('Get event details error:', error)

        return res.status(500).json({
            success: false,
            message: 'Internal server error.'
        })
    }
}


// ==========================================
// 4. Get Student's Own Events
// ==========================================


export const getMyEvents = async (req, res) => {
    try {
        const studentId = req.user.id

        const result = await pool.query(
            `SELECT
                e.id,
                e.title,
                e.description,
                e.uni_id,
                e.category_id,
                e.venue,
                e.organizer,
                e.event_date,
                e.registration_start_date,
                e.registration_deadline,
                e.registration_link,
                e.poster_url,
                e.contact,
                e.facebook_link,
                e.status,
                e.created_at,
                c.name AS category,
                u.name AS university,
                reviewer.name AS reviewed_by_name,
                e.reviewed_at
             FROM events e
             LEFT JOIN categories c ON e.category_id = c.id
             LEFT JOIN universities u ON e.uni_id = u.id
             LEFT JOIN users reviewer ON e.reviewed_by = reviewer.id
             WHERE e.submitted_by = $1
             ORDER BY e.created_at DESC`,
            [studentId]
        )

        return res.status(200).json({
            success: true,
            total: result.rows.length,
            events: result.rows
        })
    } catch (error) {
        console.error('Get my events error:', error)

        return res.status(500).json({
            success: false,
            message: 'Internal server error.'
        })
    }
}

// ==========================================
// 5. Get All Events for Admin
// ==========================================

export const getAllEventsForAdmin = async (req, res) => {
    try {
        const { status } = req.query

        const allowedStatuses = ['pending', 'approved', 'rejected']

        if (status && !allowedStatuses.includes(status)) {
            return res.status(400).json({
                success: false,
                message: 'Invalid event status.'
            })
        }

        let query = `
            SELECT
                e.*,
                c.name AS category,
                u.name AS university,
                submitter.name AS submitted_by_name,
                submitter.email AS submitted_by_email,
                reviewer.name AS reviewed_by_name
            FROM events e
            LEFT JOIN categories c ON e.category_id = c.id
            LEFT JOIN universities u ON e.uni_id = u.id
            LEFT JOIN users submitter ON e.submitted_by = submitter.id
            LEFT JOIN users reviewer ON e.reviewed_by = reviewer.id
        `

        const values = []

        if (status) {
            query += ` WHERE e.status = $1`
            values.push(status)
        }

        query += `
            ORDER BY
                CASE WHEN e.status = 'pending' THEN 0 ELSE 1 END,
                e.created_at DESC
        `

        const result = await pool.query(query, values)

        return res.status(200).json({
            success: true,
            total: result.rows.length,
            events: result.rows
        })
    } catch (error) {
        console.error('Get admin events error:', error)

        return res.status(500).json({
            success: false,
            message: 'Internal server error.'
        })
    }
}


// ==========================================
// 6. Admin Review Event
// ==========================================

export const reviewEvent = async (req, res) => {
    try {
        const { id } = req.params
        const { status } = req.body

        const eventId = Number(id)
        const adminId = req.user.id

        if (!Number.isInteger(eventId) || eventId <= 0) {
            return res.status(400).json({
                success: false,
                message: 'Invalid event ID.'
            })
        }

        if (!['approved', 'rejected'].includes(status)) {
            return res.status(400).json({
                success: false,
                message: 'Status must be approved or rejected.'
            })
        }

        // Update event status first
        const result = await pool.query(
            `UPDATE events
             SET
                status = $1,
                reviewed_by = $2,
                reviewed_at = CURRENT_TIMESTAMP
             WHERE id = $3
               AND status = 'pending'
             RETURNING *`,
            [status, adminId, eventId]
        )

        if (result.rows.length === 0) {
            const existingEvent = await pool.query(
                'SELECT id, status FROM events WHERE id = $1',
                [eventId]
            )

            if (existingEvent.rows.length === 0) {
                return res.status(404).json({
                    success: false,
                    message: 'Event not found.'
                })
            }

            return res.status(409).json({
                success: false,
                message: `This event has already been ${existingEvent.rows[0].status}.`
            })
        }

        // Create notifications after successful approval
        if (status === 'approved') {
            try {
                const notificationResult =
                    await createEventApprovalNotifications(eventId)

                console.log(
                    'Notification result:',
                    notificationResult
                )
            } catch (notificationError) {
                console.error(
                    'Notification creation failed:',
                    notificationError
                )
            }
        }

        return res.status(200).json({
            success: true,
            message: `Event ${status} successfully.`,
            event: result.rows[0]
        })

    } catch (error) {
        console.error('Review event error:', error)

        return res.status(500).json({
            success: false,
            message: 'Internal server error.'
        })
    }
}


// ==========================================
// 7. Update Student's Own Event
// ==========================================

export const updateMyEvent = async (req, res) => {
    try {
        const eventId = Number(req.params.id)
        const studentId = req.user.id

        if (!Number.isInteger(eventId) || eventId <= 0) {
            return res.status(400).json({
                success: false,
                message: 'Invalid event ID.'
            })
        }

        const {
            title,
            description,
            uni_id,
            category_id,
            venue,
            organizer,
            event_date,
            registration_start_date,
            registration_deadline,
            registration_link,
            contact,
            facebook_link
        } = req.body

        if (
            !title?.trim() ||
            !description?.trim() ||
            !uni_id ||
            !category_id ||
            !event_date ||
            !registration_start_date ||
            !registration_deadline
        ) {
            return res.status(400).json({
                success: false,
                message: 'Please provide all required event information.'
            })
        }

        const universityId = Number(uni_id)
        const categoryId = Number(category_id)

        if (
            !Number.isInteger(universityId) ||
            universityId <= 0 ||
            !Number.isInteger(categoryId) ||
            categoryId <= 0
        ) {
            return res.status(400).json({
                success: false,
                message: 'Invalid university or category ID.'
            })
        }

        const isValidDate = (value) => {
            if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) {
                return false
            }

            const [year, month, day] = value.split('-').map(Number)
            const date = new Date(Date.UTC(year, month - 1, day))

            return (
                date.getUTCFullYear() === year &&
                date.getUTCMonth() === month - 1 &&
                date.getUTCDate() === day
            )
        }

        if (
            !isValidDate(event_date) ||
            !isValidDate(registration_start_date) ||
            !isValidDate(registration_deadline)
        ) {
            return res.status(400).json({
                success: false,
                message: 'Invalid date. Use YYYY-MM-DD format.'
            })
        }

        if (
            registration_start_date > registration_deadline ||
            registration_deadline > event_date
        ) {
            return res.status(400).json({
                success: false,
                message: 'Date order must be: registration start, registration deadline, event date.'
            })
        }

        // Check ownership and get the existing poster.
        const existingResult = await pool.query(
            `SELECT id, poster_url
             FROM events
             WHERE id = $1 AND submitted_by = $2`,
            [eventId, studentId]
        )

        if (existingResult.rows.length === 0) {
            return res.status(404).json({
                success: false,
                message: 'Event not found or you are not allowed to edit it.'
            })
        }

        const posterUrl = req.file
            ? `/uploads/event-posters/${req.file.filename}`
            : existingResult.rows[0].poster_url

        const result = await pool.query(
            `UPDATE events
             SET
                title = $1,
                description = $2,
                uni_id = $3,
                category_id = $4,
                venue = $5,
                organizer = $6,
                event_date = $7,
                registration_start_date = $8,
                registration_deadline = $9,
                registration_link = $10,
                poster_url = $11,
                contact = $12,
                facebook_link = $13,
                status = 'pending',
                reviewed_by = NULL,
                reviewed_at = NULL
             WHERE id = $14 AND submitted_by = $15
             RETURNING *`,
            [
                title.trim(),
                description.trim(),
                universityId,
                categoryId,
                venue?.trim() || null,
                organizer?.trim() || null,
                event_date,
                registration_start_date,
                registration_deadline,
                registration_link?.trim() || null,
                posterUrl,
                contact?.trim() || null,
                facebook_link?.trim() || null,
                eventId,
                studentId
            ]
        )

        return res.status(200).json({
            success: true,
            message: 'Event updated successfully. Waiting for admin approval.',
            event: result.rows[0]
        })
    } catch (error) {
        console.error('Update event error:', error)

        if (error.code === '23503') {
            return res.status(400).json({
                success: false,
                message: 'Invalid university or category reference.'
            })
        }

        return res.status(500).json({
            success: false,
            message: 'Internal server error.'
        })
    }
}


// ==========================================
// 8. Delete Student's Own Event
// ==========================================

export const deleteMyEvent = async (req, res) => {
    try {
        const eventId = Number(req.params.id)
        const studentId = req.user.id

        if (!Number.isInteger(eventId) || eventId <= 0) {
            return res.status(400).json({
                success: false,
                message: 'Invalid event ID.'
            })
        }

        const result = await pool.query(
            `DELETE FROM events
             WHERE id = $1 AND submitted_by = $2
             RETURNING id`,
            [eventId, studentId]
        )

        if (result.rows.length === 0) {
            return res.status(404).json({
                success: false,
                message: 'Event not found or you are not allowed to delete it.'
            })
        }

        return res.status(200).json({
            success: true,
            message: 'Event deleted successfully.'
        })
    } catch (error) {
        console.error('Delete event error:', error)

        return res.status(500).json({
            success: false,
            message: 'Internal server error.'
        })
    }
}


// ==========================================
// 9. Get Any Event Details for Admin
// ==========================================

export const getAdminEventById = async (req, res) => {
    try {
        const eventId = Number(req.params.id)

        if (!Number.isInteger(eventId) || eventId <= 0) {
            return res.status(400).json({
                success: false,
                message: 'Invalid event ID.'
            })
        }

        const result = await pool.query(
            `SELECT
                e.*,
                c.name AS category,
                u.name AS university,
                u.short_name AS university_short_name,
                submitter.name AS submitted_by_name,
                submitter.email AS submitted_by_email,
                reviewer.name AS reviewed_by_name
             FROM events e
             LEFT JOIN categories c ON e.category_id = c.id
             LEFT JOIN universities u ON e.uni_id = u.id
             LEFT JOIN users submitter ON e.submitted_by = submitter.id
             LEFT JOIN users reviewer ON e.reviewed_by = reviewer.id
             WHERE e.id = $1`,
            [eventId]
        )

        if (result.rows.length === 0) {
            return res.status(404).json({
                success: false,
                message: 'Event not found.'
            })
        }

        return res.status(200).json({
            success: true,
            event: result.rows[0]
        })
    } catch (error) {
        console.error('Get admin event details error:', error)

        return res.status(500).json({
            success: false,
            message: 'Internal server error.'
        })
    }
}



// ==========================================
// 10. Get Homepage Statistics (Public)
// ==========================================

export const getHomeStats = async (req, res) => {
    try {
        const result = await pool.query(`
            SELECT
                (SELECT COUNT(*)::int
                 FROM events
                 WHERE status = 'approved') AS total_events,

                (SELECT COUNT(*)::int
                 FROM universities) AS total_universities,

                (SELECT COUNT(*)::int
                 FROM users
                 WHERE role = 'student') AS total_students
        `)

        return res.status(200).json({
            success: true,
            stats: result.rows[0]
        })
    } catch (error) {
        console.error('Get homepage stats error:', error)

        return res.status(500).json({
            success: false,
            message: 'Internal server error.'
        })
    }
}

