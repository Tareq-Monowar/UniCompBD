
import express from 'express'

import {
    getAdminDashboard,
    getAllUsers
} from '../controllers/admin.controller.js'

import { verifyToken } from '../middleware/auth.middleware.js'
import { authorizeRoles } from '../middleware/role.middleware.js'

const router = express.Router()

// Admin Dashboard
router.get(
    '/dashboard',
    verifyToken,
    authorizeRoles('admin'),
    getAdminDashboard
)

// Get All Registered Students
router.get(
    '/users',
    verifyToken,
    authorizeRoles('admin'),
    getAllUsers
)

export default router
