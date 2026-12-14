import express from 'express'

import {
    getStudentDashboard,
    updateStudentProfile
} from '../controllers/student.controller.js'

import { verifyToken } from '../middleware/auth.middleware.js'
import { authorizeRoles } from '../middleware/role.middleware.js'

const router = express.Router()

// Student Dashboard
router.get(
    '/dashboard',
    verifyToken,
    authorizeRoles('student'),
    getStudentDashboard
)

// Update Student Profile
router.patch(
    '/profile',
    verifyToken,
    authorizeRoles('student'),
    updateStudentProfile
)

export default router