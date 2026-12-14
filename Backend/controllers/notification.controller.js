
import pool from '../config/db.js'

// Get all notifications of logged-in student
export const getNotifications = async (req, res) => {
    try {
        const userId = req.user.id

        const result = await pool.query(
            `
            SELECT
                n.id,
                n.event_id,
                n.is_read,
                n.created_at,
                e.title AS event_title,
                e.event_date,
                submitter.name AS submitted_by
            FROM notifications n
            JOIN events e
                ON n.event_id = e.id
            LEFT JOIN users submitter
                ON e.submitted_by = submitter.id
            WHERE n.user_id = $1
            ORDER BY n.created_at DESC
            `,
            [userId]
        )

        res.status(200).json({
            success: true,
            notifications: result.rows
        })

    } catch (error) {
        console.error('Get notifications error:', error)

        res.status(500).json({
            success: false,
            message: 'Failed to load notifications'
        })
    }
}


// Get unread notification count
export const getUnreadCount = async (req, res) => {
    try {
        const userId = req.user.id

        const result = await pool.query(
            `
            SELECT COUNT(*)::int AS unread_count
            FROM notifications
            WHERE user_id = $1
                AND is_read = false
            `,
            [userId]
        )

        res.status(200).json({
            success: true,
            unreadCount: result.rows[0].unread_count
        })

    } catch (error) {
        console.error('Get unread count error:', error)

        res.status(500).json({
            success: false,
            message: 'Failed to get unread notification count'
        })
    }
}


// Mark one notification as read
export const markNotificationAsRead = async (req, res) => {
    try {
        const userId = req.user.id
        const { id } = req.params

        const result = await pool.query(
            `
            UPDATE notifications
            SET is_read = true
            WHERE id = $1
                AND user_id = $2
            RETURNING id, is_read
            `,
            [id, userId]
        )

        if (result.rows.length === 0) {
            return res.status(404).json({
                success: false,
                message: 'Notification not found'
            })
        }

        res.status(200).json({
            success: true,
            message: 'Notification marked as read',
            notification: result.rows[0]
        })

    } catch (error) {
        console.error('Mark notification as read error:', error)

        res.status(500).json({
            success: false,
            message: 'Failed to update notification'
        })
    }
}


// Mark all notifications as read
export const markAllNotificationsAsRead = async (req, res) => {
    try {
        const userId = req.user.id

        await pool.query(
            `
            UPDATE notifications
            SET is_read = true
            WHERE user_id = $1
                AND is_read = false
            `,
            [userId]
        )

        res.status(200).json({
            success: true,
            message: 'All notifications marked as read'
        })

    } catch (error) {
        console.error('Mark all notifications as read error:', error)

        res.status(500).json({
            success: false,
            message: 'Failed to update notifications'
        })
    }
}


// Get notification settings
export const getNotificationSettings = async (req, res) => {
    try {
        const userId = req.user.id

        const result = await pool.query(
            `
            SELECT
                website_enabled,
                email_enabled
            FROM notification_settings
            WHERE user_id = $1
            `,
            [userId]
        )

        // Default settings for a student without a saved row
        const settings = result.rows[0] || {
            website_enabled: true,
            email_enabled: true
        }

        res.status(200).json({
            success: true,
            settings
        })

    } catch (error) {
        console.error('Get notification settings error:', error)

        res.status(500).json({
            success: false,
            message: 'Failed to load notification settings'
        })
    }
}


// Update notification settings
export const updateNotificationSettings = async (req, res) => {
    try {
        const userId = req.user.id
        const { website_enabled, email_enabled } = req.body

        if (
            typeof website_enabled !== 'boolean' ||
            typeof email_enabled !== 'boolean'
        ) {
            return res.status(400).json({
                success: false,
                message: 'Both notification settings must be true or false'
            })
        }

        const result = await pool.query(
            `
            INSERT INTO notification_settings (
                user_id,
                website_enabled,
                email_enabled,
                updated_at
            )
            VALUES ($1, $2, $3, NOW())
            ON CONFLICT (user_id)
            DO UPDATE SET
                website_enabled = EXCLUDED.website_enabled,
                email_enabled = EXCLUDED.email_enabled,
                updated_at = NOW()
            RETURNING website_enabled, email_enabled
            `,
            [userId, website_enabled, email_enabled]
        )

        res.status(200).json({
            success: true,
            message: 'Notification settings updated successfully',
            settings: result.rows[0]
        })

    } catch (error) {
        console.error('Update notification settings error:', error)

        res.status(500).json({
            success: false,
            message: 'Failed to update notification settings'
        })
    }
}
