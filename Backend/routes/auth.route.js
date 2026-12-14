import express from 'express'

import {
    registerStudent,
    loginUser,
    getCurrentUser
} from '../controllers/auth.controller.js'

import { verifyToken } from '../middleware/auth.middleware.js'

const router = express.Router()

// Public routes
router.post('/register', registerStudent)
router.post('/login', loginUser)

// Protected route
router.get('/me', verifyToken, getCurrentUser)

export default router