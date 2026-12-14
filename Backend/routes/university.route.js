
import express from 'express'

import {
    getUniversities,
    createUniversity,
    updateUniversity,
    deleteUniversity
} from '../controllers/university.controller.js'

import { verifyToken } from '../middleware/auth.middleware.js'
import { authorizeRoles } from '../middleware/role.middleware.js'

const router = express.Router()

// Public: Get all universities
router.get('/', getUniversities)

// Admin: Create university
router.post(
    '/',
    verifyToken,
    authorizeRoles('admin'),
    createUniversity
)

// Admin: Update university
router.patch(
    '/:id',
    verifyToken,
    authorizeRoles('admin'),
    updateUniversity
)

// Admin: Delete university
router.delete(
    '/:id',
    verifyToken,
    authorizeRoles('admin'),
    deleteUniversity
)

export default router
