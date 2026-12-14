
import express from 'express'

import {
    getCategories,
    createCategory,
    updateCategory,
    deleteCategory
} from '../controllers/category.controller.js'

import { verifyToken } from '../middleware/auth.middleware.js'
import { authorizeRoles } from '../middleware/role.middleware.js'

const router = express.Router()

// Public: Get all categories
router.get('/', getCategories)

// Admin: Create category
router.post(
    '/',
    verifyToken,
    authorizeRoles('admin'),
    createCategory
)

// Admin: Update category
router.patch(
    '/:id',
    verifyToken,
    authorizeRoles('admin'),
    updateCategory
)

// Admin: Delete category
router.delete(
    '/:id',
    verifyToken,
    authorizeRoles('admin'),
    deleteCategory
)

export default router
