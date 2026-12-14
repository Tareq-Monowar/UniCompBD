import express from 'express'
import cors from 'cors'
import dotenv from 'dotenv'
import pool from './config/db.js'
import authRoutes from './routes/auth.route.js'
import universityRoutes from './routes/university.route.js'

dotenv.config()

const app = express()

// Middleware
app.use(cors({
    origin: process.env.CLIENT_URL
}))

app.use(express.json())

app.use('/api/auth', authRoutes)
app.use('/api/universities', universityRoutes)

app.use(express.urlencoded({ extended: true }))

// Test API
app.get('/', (req, res) => {
    res.json({
        success: true,
        message: 'UniCompBD Backend is running'
    })
})

// Database connection test
app.get('/api/health', async (req, res) => {
    try {
        const result = await pool.query(
            'SELECT current_database() AS database, NOW() AS server_time'
        )

        res.status(200).json({
            success: true,
            message: 'Backend and Database connected successfully',
            data: result.rows[0]
        })
    } catch (error) {
        console.error('Database connection error:', error)

        res.status(500).json({
            success: false,
            message: 'Database connection failed'
        })
    }
})

// Server
const PORT = process.env.PORT || 5000

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`)
})