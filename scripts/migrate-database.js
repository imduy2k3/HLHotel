require('dotenv').config({ path: '.env.local' })
const { Pool } = require('pg')
const fs = require('fs')
const path = require('path')

async function migrateDatabase() {
  console.log('🚀 Starting database migration...')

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
    console.log('✅ Connected to PostgreSQL database for migration.')

    // Create a migrations table if it doesn't exist
    await client.query(`
      CREATE TABLE IF NOT EXISTS migrations (
        id SERIAL PRIMARY KEY,
        name VARCHAR(255) UNIQUE NOT NULL,
        executed_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      );
    `)
    console.log('✅ Migrations table ensured.')

    const migrationFiles = fs.readdirSync(path.join(__dirname, 'migrations'))
      .filter(file => file.endsWith('.sql'))
      .sort()

    for (const file of migrationFiles) {
      const [version, name] = file.split('_', 2)
      const migrationName = file

      const { rows } = await client.query('SELECT id FROM migrations WHERE name = $1', [migrationName])
      if (rows.length === 0) {
        const filePath = path.join(__dirname, 'migrations', file)
        console.log(`Executing migration: ${migrationName}...`)
        const sql = fs.readFileSync(filePath, 'utf8')
        await client.query(sql)
        await client.query('INSERT INTO migrations (name) VALUES ($1)', [migrationName])
        console.log(`✅ Successfully executed migration: ${migrationName}`)
      } else {
        console.log(`⏭️ Skipping already executed migration: ${migrationName}`)
      }
    }

    client.release()
    await pool.end()
    console.log('🎉 Database migration completed successfully!')
  } catch (error) {
    console.error('❌ Database migration failed:', error.message)
    console.log('\n🔧 Troubleshooting tips:')
    console.log('1. Ensure the database server is accessible.')
    console.log('2. Check the migration SQL scripts for syntax errors.')
    console.log('3. Verify database user permissions.')
    process.exit(1)
  }
}

migrateDatabase()
