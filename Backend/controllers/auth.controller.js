import pool from '../config/db.js'
import bcrypt from 'bcrypt'
import jwt from 'jsonwebtoken'

// Student Registration
export const registerStudent = async (req, res) => {
    try {
        const {
            name,
            email,
            password,
            confirmPassword,
            uni_id,
            department
        } = req.body

        // 1. Required field validation
        if (
            !name?.trim() ||
            !email?.trim() ||
            !password ||
            !confirmPassword ||
            !uni_id ||
            !department?.trim()
        ) {
            return res.status(400).json({
                success: false,
                message: 'All fields are required'
            })
        }

        // 2. Password confirmation
        if (password !== confirmPassword) {
            return res.status(400).json({
                success: false,
                message: 'Passwords do not match'
            })
        }

        // 3. Password length
        if (password.length < 8) {
            return res.status(400).json({
                success: false,
                message: 'Password must be at least 8 characters long'
            })
        }

        // 4. Basic email format validation
        const normalizedEmail = email.trim().toLowerCase()

        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

        if (!emailRegex.test(normalizedEmail)) {
            return res.status(400).json({
                success: false,
                message: 'Please provide a valid email address'
            })
        }

        // 5. Check university
        const universityResult = await pool.query(
            `SELECT id, name, email_domain
             FROM universities
             WHERE id = $1`,
            [uni_id]
        )

        if (universityResult.rows.length === 0) {
            return res.status(400).json({
                success: false,
                message: 'Invalid university selected'
            })
        }

        const university = universityResult.rows[0]

        // 6. University email domain validation
        const emailDomain = normalizedEmail.split('@')[1]

        if (
            emailDomain.toLowerCase() !==
            university.email_domain.toLowerCase()
        ) {
            return res.status(400).json({
                success: false,
                message: `Please use your ${university.name} university email`
            })
        }

        // 7. Check existing email
        const existingUser = await pool.query(
            'SELECT id FROM users WHERE email = $1',
            [normalizedEmail]
        )

        if (existingUser.rows.length > 0) {
            return res.status(409).json({
                success: false,
                message: 'This email is already registered'
            })
        }

        // 8. Hash password
        const passwordHash = await bcrypt.hash(password, 12)

        // 9. Create student account
        const result = await pool.query(
            `INSERT INTO users (
                name,
                email,
                password_hash,
                role,
                uni_id,
                department
            )
            VALUES ($1, $2, $3, $4, $5, $6)
            RETURNING id, name, email, role, uni_id, department, created_at`,
            [
                name.trim(),
                normalizedEmail,
                passwordHash,
                'student',
                uni_id,
                department.trim()
            ]
        )

        // 10. Success response
        res.status(201).json({
            success: true,
            message: 'Student account created successfully',
            user: result.rows[0]
        })

    } catch (error) {
        console.error('Student registration error:', error)

        // PostgreSQL unique constraint error
        if (error.code === '23505') {
            return res.status(409).json({
                success: false,
                message: 'This email is already registered'
            })
        }

        // Database email validation trigger error
        if (error.code === 'P0001') {
            return res.status(400).json({
                success: false,
                message: 'Email domain does not match university'
            })
        }

        res.status(500).json({
            success: false,
            message: 'Internal server error'
        })
    }
}

// User Login
export const loginUser = async (req, res) => {
    try {
        const { email, password, role } = req.body

        // 1. Required field validation
        if (!email?.trim() || !password || !role) {
            return res.status(400).json({
                success: false,
                message: 'Email, password and role are required'
            })
        }

        // 2. Validate role
        const normalizedRole = role.toLowerCase()

        if (!['student', 'admin'].includes(normalizedRole)) {
            return res.status(400).json({
                success: false,
                message: 'Invalid role selected'
            })
        }

        // 3. Find user by email and role
        const result = await pool.query(
            `SELECT
                id,
                name,
                email,
                password_hash,
                role,
                uni_id,
                department
             FROM users
             WHERE email = $1 AND role = $2`,
            [email.trim().toLowerCase(), normalizedRole]
        )

        if (result.rows.length === 0) {
            return res.status(401).json({
                success: false,
                message: 'Invalid email or password'
            })
        }

        const user = result.rows[0]

        // 4. Verify password
        const isPasswordValid = await bcrypt.compare(
            password,
            user.password_hash
        )

        if (!isPasswordValid) {
            return res.status(401).json({
                success: false,
                message: 'Invalid email or password'
            })
        }

        // 5. Generate JWT token
        const token = jwt.sign(
            {
                id: user.id,
                role: user.role
            },
            process.env.JWT_SECRET,
            {
                expiresIn: process.env.JWT_EXPIRES_IN || '1d'
            }
        )

        // 6. Remove password hash from response
        const {
            password_hash,
            ...safeUser
        } = user

        // 7. Send response
        res.status(200).json({
            success: true,
            message: 'Login successful',
            token,
            user: safeUser
        })

    } catch (error) {
        console.error('Login error:', error)

        res.status(500).json({
            success: false,
            message: 'Internal server error'
        })
    }
}

// Get logged-in user profile
export const getCurrentUser = async (req, res) => {
    try {
        const result = await pool.query(
            `SELECT
                u.id,
                u.name,
                u.email,
                u.role,
                u.uni_id,
                u.department,
                u.created_at,
                un.name AS university_name,
                un.short_name AS university_short_name
             FROM users u
             LEFT JOIN universities un ON u.uni_id = un.id
             WHERE u.id = $1`,
            [req.user.id]
        )

        if (result.rows.length === 0) {
            return res.status(404).json({
                success: false,
                message: 'User not found'
            })
        }

        res.status(200).json({
            success: true,
            message: 'User profile fetched successfully',
            user: result.rows[0]
        })

    } catch (error) {
        console.error('Get current user error:', error)

        res.status(500).json({
            success: false,
            message: 'Internal server error'
        })
    }
}