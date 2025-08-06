require("dotenv").config({ path: ".env.local" })
const { createClient } = require("@libsql/client")

async function migrateDatabase() {
  console.log("🔄 Running database migrations...")

  if (!process.env.TURSO_DATABASE_URL || !process.env.TURSO_AUTH_TOKEN) {
    console.error("❌ Missing database environment variables")
    console.log("Please check your .env.local file contains:")
    console.log(
      "TURSO_DATABASE_URL=libsql://database-green-car-vercel-icfg-feldv82f49fo1omxy8sn7r2q.aws-us-east-1.turso.io",
    )
    console.log("TURSO_AUTH_TOKEN=eyJhbGciOiJFZERTQSIsInR5cCI6IkpXVCJ9...")
    process.exit(1)
  }

  const turso = createClient({
    url: process.env.TURSO_DATABASE_URL,
    authToken: process.env.TURSO_AUTH_TOKEN,
  })

  try {
    // Test connection
    console.log("🔗 Testing database connection...")
    await turso.execute("SELECT 1")
    console.log("✅ Database connection successful")

    // Add any future migrations here
    console.log("✅ All migrations completed")
  } catch (error) {
    console.error("❌ Migration failed:", error.message)
    process.exit(1)
  }
}

migrateDatabase()
