
import pool from '../config/db.js'

// ==========================================
// Helper: Validate University Data
// ==========================================

const validateUniversity = ({ name, short_name, email_domain }) => {
    if (
        !name?.trim() ||
        !short_name?.trim() ||
        !email_domain?.trim()
    ) {
        return 'Name, short name, and email domain are required.'
    }

    const domain = email_domain.trim().toLowerCase().replace(/^@/, '')

    const domainPattern = /^(?!-)[a-z0-9-]+(\.[a-z0-9-]+)+$/

    if (!domainPattern.test(domain)) {
        return 'Invalid email domain. Example: student.example.edu'
    }

    if (name.trim().length > 255 || short_name.trim().length > 50) {
        return 'University name or short name is too long.'
    }

    return null
}


// ==========================================
// 1. Get All Universities
// ==========================================

export const getUniversities = async (req, res) => {
    try {
        const result = await pool.query(
            `SELECT
                id,
                name,
                short_name,
                email_domain,
                created_at
             FROM universities
             ORDER BY name ASC`
        )

        return res.status(200).json({
            success: true,
            message: 'Universities fetched successfully',
            total: result.rows.length,
            universities: result.rows
        })
    } catch (error) {
        console.error('Get universities error:', error)

        return res.status(500).json({
            success: false,
            message: 'Internal server error'
        })
    }
}


// ==========================================
// 2. Create University (Admin)
// ==========================================

export const createUniversity = async (req, res) => {
    try {
        const { name, short_name, email_domain } = req.body

        const validationError = validateUniversity({
            name,
            short_name,
            email_domain
        })

        if (validationError) {
            return res.status(400).json({
                success: false,
                message: validationError
            })
        }

        const universityName = name.trim()
        const shortName = short_name.trim().toUpperCase()
        const emailDomain = email_domain.trim().toLowerCase().replace(/^@/, '')

        // Check duplicate name, short name, or email domain
        const existingUniversity = await pool.query(
            `SELECT id
             FROM universities
             WHERE LOWER(name) = LOWER($1)
                OR LOWER(short_name) = LOWER($2)
                OR LOWER(email_domain) = LOWER($3)`,
            [universityName, shortName, emailDomain]
        )

        if (existingUniversity.rows.length > 0) {
            return res.status(409).json({
                success: false,
                message: 'University name, short name, or email domain already exists.'
            })
        }

        const result = await pool.query(
            `INSERT INTO universities (
                name,
                short_name,
                email_domain
             )
             VALUES ($1, $2, $3)
             RETURNING id, name, short_name, email_domain, created_at`,
            [universityName, shortName, emailDomain]
        )

        return res.status(201).json({
            success: true,
            message: 'University created successfully',
            university: result.rows[0]
        })
    } catch (error) {
        console.error('Create university error:', error)

        if (error.code === '23505') {
            return res.status(409).json({
                success: false,
                message: 'University name, short name, or email domain already exists.'
            })
        }

        return res.status(500).json({
            success: false,
            message: 'Internal server error'
        })
    }
}


// ==========================================
// 3. Update University (Admin)
// ==========================================

export const updateUniversity = async (req, res) => {
    try {
        const universityId = Number(req.params.id)
        const { name, short_name, email_domain } = req.body

        if (!Number.isInteger(universityId) || universityId <= 0) {
            return res.status(400).json({
                success: false,
                message: 'Invalid university ID'
            })
        }

        const validationError = validateUniversity({
            name,
            short_name,
            email_domain
        })

        if (validationError) {
            return res.status(400).json({
                success: false,
                message: validationError
            })
        }

        const universityName = name.trim()
        const shortName = short_name.trim().toUpperCase()
        const emailDomain = email_domain.trim().toLowerCase().replace(/^@/, '')

        // Check duplicate values excluding current university
        const existingUniversity = await pool.query(
            `SELECT id
             FROM universities
             WHERE id != $1
               AND (
                    LOWER(name) = LOWER($2)
                    OR LOWER(short_name) = LOWER($3)
                    OR LOWER(email_domain) = LOWER($4)
               )`,
            [universityId, universityName, shortName, emailDomain]
        )

        if (existingUniversity.rows.length > 0) {
            return res.status(409).json({
                success: false,
                message: 'Another university already uses this name, short name, or email domain.'
            })
        }

        const result = await pool.query(
            `UPDATE universities
             SET
                name = $1,
                short_name = $2,
                email_domain = $3
             WHERE id = $4
             RETURNING id, name, short_name, email_domain, created_at`,
            [universityName, shortName, emailDomain, universityId]
        )

        if (result.rows.length === 0) {
            return res.status(404).json({
                success: false,
                message: 'University not found'
            })
        }

        return res.status(200).json({
            success: true,
            message: 'University updated successfully',
            university: result.rows[0]
        })
    } catch (error) {
        console.error('Update university error:', error)

        if (error.code === '23505') {
            return res.status(409).json({
                success: false,
                message: 'Another university already uses these details.'
            })
        }

        return res.status(500).json({
            success: false,
            message: 'Internal server error'
        })
    }
}


// ==========================================
// 4. Delete University (Admin)
// ==========================================

export const deleteUniversity = async (req, res) => {
    try {
        const universityId = Number(req.params.id)

        if (!Number.isInteger(universityId) || universityId <= 0) {
            return res.status(400).json({
                success: false,
                message: 'Invalid university ID'
            })
        }

        const result = await pool.query(
            `DELETE FROM universities
             WHERE id = $1
             RETURNING id, name`,
            [universityId]
        )

        if (result.rows.length === 0) {
            return res.status(404).json({
                success: false,
                message: 'University not found'
            })
        }

        return res.status(200).json({
            success: true,
            message: 'University deleted successfully',
            university: result.rows[0]
        })
    } catch (error) {
        console.error('Delete university error:', error)

        if (error.code === '23503') {
            return res.status(409).json({
                success: false,
                message: 'Cannot delete this university because users or events are associated with it.'
            })
        }

        return res.status(500).json({
            success: false,
            message: 'Internal server error'
        })
    }
}
