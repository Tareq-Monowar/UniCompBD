
import 'dotenv/config'
import bcrypt from 'bcrypt'
import pool from '../config/db.js'

const admins = [
    {
        name: process.env.ADMIN1_NAME,
        email: process.env.ADMIN1_EMAIL,
        password: process.env.ADMIN1_PASSWORD
    },
    {
        name: process.env.ADMIN2_NAME,
        email: process.env.ADMIN2_EMAIL,
        password: process.env.ADMIN2_PASSWORD
    }
]

const createAdmins = async () => {
    const client = await pool.connect()

    try {
        await client.query('BEGIN')

        for (const admin of admins) {
            if (!admin.name || !admin.email || !admin.password) {
                throw new Error('Admin information is missing in .env')
            }

            const passwordHash = await bcrypt.hash(admin.password, 12)

            const result = await client.query(
                `INSERT INTO users
                    (name, email, password_hash, role, uni_id, department)
                 VALUES ($1, $2, $3, 'admin', NULL, NULL)
                 ON CONFLICT (email) DO NOTHING
                 RETURNING id, name, email, role`,
                [
                    admin.name,
                    admin.email.toLowerCase().trim(),
                    passwordHash
                ]
            )

            if (result.rows.length > 0) {
                console.log('Admin created:', result.rows[0])
            } else {
                console.log(`Admin already exists: ${admin.email}`)
            }
        }

        await client.query('COMMIT')
        console.log('Admin seeding completed successfully.')
    } catch (error) {
        await client.query('ROLLBACK')
        console.error('Admin seeding failed:', error.message)
    } finally {
        client.release()
        await pool.end()
    }
}

createAdmins()
