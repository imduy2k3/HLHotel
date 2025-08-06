const { Pool } = require('pg');

// PostgreSQL connection configuration
const pool = new Pool({
  connectionString: 'postgresql://hoalucity:TicketX123@103.104.119.144:5432/hoalucity',
  ssl: false,
  max: 20,
  idleTimeoutMillis: 30000,
  connectionTimeoutMillis: 2000,
});

async function testConnection() {
  console.log('🔄 Testing PostgreSQL connection...');
  
  try {
    // Test basic connection
    const client = await pool.connect();
    console.log('✅ Connected to PostgreSQL successfully!');
    
    // Test some basic queries
    console.log('\n📊 Testing database queries...');
    
    // Check if tables exist
    const tablesResult = await client.query(`
      SELECT table_name 
      FROM information_schema.tables 
      WHERE table_schema = 'public' 
      ORDER BY table_name
    `);
    
    console.log('📋 Available tables:');
    tablesResult.rows.forEach(row => {
      console.log(`  - ${row.table_name}`);
    });
    
    // Test room_types table
    const roomTypesResult = await client.query('SELECT COUNT(*) as count FROM room_types');
    console.log(`\n🏨 Room types count: ${roomTypesResult.rows[0].count}`);
    
    // Test customers table
    const customersResult = await client.query('SELECT COUNT(*) as count FROM customers');
    console.log(`👥 Customers count: ${customersResult.rows[0].count}`);
    
    // Test bookings table
    const bookingsResult = await client.query('SELECT COUNT(*) as count FROM bookings');
    console.log(`📝 Bookings count: ${bookingsResult.rows[0].count}`);
    
    // Test views
    const viewsResult = await client.query(`
      SELECT table_name 
      FROM information_schema.views 
      WHERE table_schema = 'public' 
      ORDER BY table_name
    `);
    
    console.log('\n👁️ Available views:');
    viewsResult.rows.forEach(row => {
      console.log(`  - ${row.table_name}`);
    });
    
    // Test booking_details view if exists
    try {
      const bookingDetailsResult = await client.query('SELECT COUNT(*) as count FROM booking_details');
      console.log(`📋 Booking details view count: ${bookingDetailsResult.rows[0].count}`);
    } catch (error) {
      console.log('⚠️ booking_details view not found or accessible');
    }
    
    client.release();
    console.log('\n✅ All database tests passed!');
    
  } catch (error) {
    console.error('❌ Database connection test failed:');
    console.error('Error:', error.message);
    console.error('\n🔍 Troubleshooting:');
    console.error('1. Check if the PostgreSQL server is running');
    console.error('2. Verify the connection string credentials');
    console.error('3. Ensure the database exists');
    console.error('4. Check firewall settings');
    console.error('5. Verify that the database scripts have been executed');
  } finally {
    await pool.end();
    process.exit();
  }
}

// Run the test
testConnection();
