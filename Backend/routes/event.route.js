
import express from 'express'

import {
    createEvent,
    getAllEvents,
    getEventById,
    getMyEvents,
    getAllEventsForAdmin,
    reviewEvent,
    updateMyEvent,
    deleteMyEvent,
    getAdminEventById,
    getHomeStats
} from '../controllers/event.controller.js'

import { verifyToken } from '../middleware/auth.middleware.js'
import { authorizeRoles } from '../middleware/role.middleware.js'
import upload from '../middleware/upload.middleware.js'

const router = express.Router()

// Public
router.get('/', getAllEvents)

// Public homepage statistics
router.get('/home-stats', getHomeStats)

// Student
router.get(
    '/my-events',
    verifyToken,
    authorizeRoles('student'),
    getMyEvents
)

router.post(
    '/',
    verifyToken,
    authorizeRoles('student'),
    upload.single('poster'),
    createEvent
)

router.put(
    '/:id',
    verifyToken,
    authorizeRoles('student'),
    upload.single('poster'),
    updateMyEvent
)

router.delete(
    '/:id',
    verifyToken,
    authorizeRoles('student'),
    deleteMyEvent
)

// Admin
router.get(
    '/admin/all',
    verifyToken,
    authorizeRoles('admin'),
    getAllEventsForAdmin
)

router.get(
    '/admin/:id',
    verifyToken,
    authorizeRoles('admin'),
    getAdminEventById
)

router.patch(
    '/admin/:id/review',
    verifyToken,
    authorizeRoles('admin'),
    reviewEvent
)

// Public approved event details
router.get('/:id', getEventById)

export default router
