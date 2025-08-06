require("dotenv").config({ path: ".env.local" })
const { Pool } = require("pg")

async function testConnection() {
  console.log("🧪 Testing PostgreSQL database connection...")

  if (!process.env.DATABASE_URL) {
    console.error("❌ Missing DATABASE_URL environment variable!")
    console.log("\n📝 Please ensure your .env.local file contains:")
    console.log("DATABASE_URL=postgresql://hoalucity:TicketX123@103.104.119.144:5432/hoalucity")
    return
  }

  console.log("🔗 Database URL:", process.env.DATABASE_URL.replace(/:[^:@]*@/, ":****@"))

  const pool = new Pool({
    connectionString: process.env.DATABASE_URL,
    ssl: false, // Set to true if your PostgreSQL server requires SSL
  })

  try {
    // Test basic connection
    const client = await pool.connect()
    const result = await client.query("SELECT 1 as test, version() as version")
    console.log("✅ Connection successful!")
    console.log("📊 PostgreSQL version:", result.rows[0].version.split(" ")[0] + " " + result.rows[0].version.split(" ")[1])

    // Check if tables exist
    try {
      const tablesResult = await client.query(`
        SELECT table_name 
        FROM information_schema.tables 
        WHERE table_schema = 'public' 
        ORDER BY table_name
      `)

      if (tablesResult.rows.length > 0) {
        console.log("📋 Existing tables:")
        tablesResult.rows.forEach((row) => {
          console.log(`   - ${row.table_name}`)
        })
      } else {
        console.log("📋 No tables found - database needs setup")
      }
    } catch (error) {
      console.log("📋 Could not check tables:", error.message)
    }

    client.release()
    await pool.end()
  } catch (error) {
    console.error("❌ Connection failed:", error.message)
    console.log("\n🔧 Troubleshooting:")
    console.log("1. Check your DATABASE_URL is correct")
    console.log("2. Verify the PostgreSQL server is running")
    console.log("3. Ensure the database 'hoalucity' exists")
    console.log("4. Check firewall settings allow connections to port 5432")
  }
}

testConnection()
