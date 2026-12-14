
import express from 'express'

import {
    getNotifications,
    getUnreadCount,
    markNotificationAsRead,
    markAllNotificationsAsRead,
    getNotificationSettings,
    updateNotificationSettings
} from '../controllers/notification.controller.js'

import { verifyToken } from '../middleware/auth.middleware.js'
import { authorizeRoles } from '../middleware/role.middleware.js'

const router = express.Router()

// All notification routes require student authentication
router.use(
    verifyToken,
    authorizeRoles('student')
)

// Get all notifications
router.get('/', getNotifications)

// Get unread count
router.get('/unread-count', getUnreadCount)

// Mark all notifications as read
router.patch('/read-all', markAllNotificationsAsRead)

// Mark one notification as read
router.patch('/:id/read', markNotificationAsRead)

// Get notification settings
router.get('/settings', getNotificationSettings)

// Update notification settings
router.put('/settings', updateNotificationSettings)

export default router
