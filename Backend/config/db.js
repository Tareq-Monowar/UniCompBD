
import pg from 'pg'
import dotenv from 'dotenv'

dotenv.config()

const { Pool } = pg

// PostgreSQL DATE (OID 1082) কে string হিসেবে return করবে
// Example: 2027-01-10
pg.types.setTypeParser(1082, (value) => value)

const pool = new Pool({
    host: process.env.DB_HOST,
    port: process.env.DB_PORT,
    database: process.env.DB_NAME,
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD
})

pool.on('connect', () => {
    console.log('PostgreSQL connected successfully')
})

pool.on('error', (error) => {
    console.error('Unexpected PostgreSQL error:', error)
})

export default pool
