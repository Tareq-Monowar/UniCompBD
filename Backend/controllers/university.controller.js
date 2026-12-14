import pool from '../config/db.js'

// Get all universities
export const getUniversities = async (req, res) => {
    try {
        const result = await pool.query(`
            SELECT
                id,
                name,
                short_name,
                email_domain
            FROM universities
            ORDER BY name ASC
        `)

        res.status(200).json({
            success: true,
            message: 'Universities fetched successfully',
            universities: result.rows
        })
    } catch (error) {
        console.error('Get universities error:', error)

        res.status(500).json({
            success: false,
            message: 'Internal server error'
        })
    }
}