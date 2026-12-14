
import pool from '../config/db.js'
import { sendEventApprovedEmail } from './email.service.js'

// Create notifications when an event is approved
export const createEventApprovalNotifications = async (eventId) => {
    try {
        // Get approved event information
        const eventResult = await pool.query(
            `
            SELECT
                e.id,
                e.title,
                e.event_date,
                u.name AS university,
                c.name AS category
            FROM events e
            LEFT JOIN universities u
                ON e.uni_id = u.id
            LEFT JOIN categories c
                ON e.category_id = c.id
            WHERE e.id = $1
                AND e.status = 'approved'
            `,
            [eventId]
        )

        if (eventResult.rows.length === 0) {
            throw new Error('Approved event not found')
        }

        const event = eventResult.rows[0]

        // Get all students and their notification preferences
        const studentsResult = await pool.query(
            `
            SELECT
                users.id,
                users.email,
                COALESCE(settings.website_enabled, true) AS website_enabled,
                COALESCE(settings.email_enabled, true) AS email_enabled
            FROM users
            LEFT JOIN notification_settings settings
                ON users.id = settings.user_id
            WHERE users.role = 'student'
            `
        )

        const students = studentsResult.rows

        // Create website notifications
        const websiteStudents = students.filter(
            (student) => student.website_enabled
        )

        if (websiteStudents.length > 0) {
            const values = []
            const params = []

            websiteStudents.forEach((student, index) => {
                const position = index * 2

                values.push(`($${position + 1}, $${position + 2})`)
                params.push(student.id, event.id)
            })

            await pool.query(
                `
                INSERT INTO notifications (user_id, event_id)
                VALUES ${values.join(', ')}
                ON CONFLICT (user_id, event_id) DO NOTHING
                `,
                params
            )
        }

        // Send email notifications independently
        const emailStudents = students.filter(
            (student) => student.email_enabled
        )

        const emailResults = await Promise.allSettled(
            emailStudents.map((student) =>
                sendEventApprovedEmail(student.email, event)
            )
        )

        const failedEmails = emailResults.filter(
            (result) =>
                result.status === 'rejected' ||
                (result.status === 'fulfilled' && result.value === false)
        ).length

        return {
            totalStudents: students.length,
            websiteNotifications: websiteStudents.length,
            emailRecipients: emailStudents.length,
            failedEmails
        }

    } catch (error) {
        console.error('Create event notifications error:', error)
        throw error
    }
}
