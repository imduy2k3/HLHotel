require('dotenv').config({ path: '.env.local' })
const { Pool } = require('pg')
const fs = require('fs')
const path = require('path')

async function setupDatabase() {
  console.log('🚀 Starting database setup...')

  if (!process.env.DATABASE_URL) {
    console.error('❌ DATABASE_URL environment variable is not set!')
    console.log('Please check your .env.local file')
    process.exit(1)
  }

  const pool = new Pool({
    connectionString: process.env.DATABASE_URL,
    ssl: process.env.NODE_ENV === 'production' ? { rejectUnauthorized: false } : false,
  })

  try {
    const client = await pool.connect()
    console.log('✅ Connected to PostgreSQL database for setup.')

    const sqlFiles = [
      'postgresql-01-create-database.sql',
      'postgresql-02-insert-sample-data.sql',
      'postgresql-03-create-sample-bookings.sql',
      'postgresql-04-create-views.sql',
    ]

    for (const file of sqlFiles) {
      const filePath = path.join(__dirname, file)
      console(`Executing ${file}...`)
      const sql = fs.readFileSync(filePath, 'utf8')
      await client.query(sql)
      console.log(`✅ Successfully executed ${file}`)
    }

    client.release()
    await pool.end()
    console.log('🎉 Database setup completed successfully!')
  } catch (error) {
    console.error('❌ Database setup failed:', error.message)
    console.log('\n🔧 Troubleshooting tips:')
    console.log('1. Ensure the database server is accessible.')
    console.log('2. Check the SQL scripts for syntax errors.')
    console.log('3. Verify database user permissions.')
    process.exit(1)
  }
}

setupDatabase()
