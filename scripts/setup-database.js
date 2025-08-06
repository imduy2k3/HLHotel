require("dotenv").config({ path: ".env.local" })
const { Pool } = require("pg")
const fs = require("fs")
const path = require("path")

async function setupDatabase() {
  console.log("🚀 Setting up Hoa Lu City Hotel PostgreSQL database...")

  if (!process.env.DATABASE_URL) {
    console.error("❌ Missing DATABASE_URL environment variable")
    console.log("Please check your .env.local file contains:")
    console.log("DATABASE_URL=postgresql://hoalucity:TicketX123@103.104.119.144:5432/hoalucity")
    process.exit(1)
  }

  console.log("🔗 Using database:", process.env.DATABASE_URL.replace(/:[^:@]*@/, ":****@"))

  const pool = new Pool({
    connectionString: process.env.DATABASE_URL,
    ssl: false,
  })

  try {
    // Test connection
    console.log("🔗 Testing database connection...")
    const client = await pool.connect()
    await client.query("SELECT 1")
    console.log("✅ Database connection successful")

    // Read and execute SQL scripts in order
    const scripts = [
      "postgresql-01-create-database.sql",
      "postgresql-02-insert-sample-data.sql",
      "postgresql-03-create-sample-bookings.sql",
      "postgresql-04-create-views.sql",
    ]

    for (const scriptName of scripts) {
      console.log(`📄 Executing ${scriptName}...`)

      const scriptPath = path.join(__dirname, scriptName)
      if (!fs.existsSync(scriptPath)) {
        console.log(`⚠️  Script ${scriptName} not found, skipping...`)
        continue
      }

      const sql = fs.readFileSync(scriptPath, "utf8")

      try {
        await client.query(sql)
        console.log(`✅ ${scriptName} executed successfully`)
      } catch (error) {
        // Log error but continue
        console.error(`⚠️  Error in ${scriptName}:`, error.message)
      }
    }

    // Verify setup
    console.log("🔍 Verifying database setup...")

    const roomTypesResult = await client.query("SELECT COUNT(*) as count FROM room_types")
    const roomsResult = await client.query("SELECT COUNT(*) as count FROM rooms")
    const customersResult = await client.query("SELECT COUNT(*) as count FROM customers")
    const bookingsResult = await client.query("SELECT COUNT(*) as count FROM bookings")

    console.log("📊 Database Statistics:")
    console.log(`   Room Types: ${roomTypesResult.rows[0].count}`)
    console.log(`   Rooms: ${roomsResult.rows[0].count}`)
    console.log(`   Customers: ${customersResult.rows[0].count}`)
    console.log(`   Bookings: ${bookingsResult.rows[0].count}`)

    client.release()
    await pool.end()

    console.log("🎉 Database setup completed successfully!")
    console.log("🌐 You can now run: npm run dev")
  } catch (error) {
    console.error("❌ Database setup failed:", error.message)
    console.error("Full error:", error)
    process.exit(1)
  }
}

setupDatabase()
