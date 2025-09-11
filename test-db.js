const { Pool } = require('pg');

const pool = new Pool({
  connectionString: 'postgresql://hoalucity:TicketX123@103.104.119.144:5432/hoalucity',
  ssl: false
});

async function testInsert() {
  try {
    const client = await pool.connect();
    
    // Test inserting with JSON.stringify
    const testData = {
      name: 'Test Room',
      description: 'Test Description',
      base_price: 1500000,
      max_guests: 3,
      amenities: JSON.stringify(['WiFi', 'TV']),
      features: JSON.stringify(['City View', 'Balcony']),
      images: '/test.jpg',
      is_active: true
    };
    
    console.log('Test data:', testData);
    
    const result = await client.query(
      'INSERT INTO room_types (name, description, base_price, max_guests, amenities, features, images, is_active) VALUES ($1, $2, $3, $4, $5, $6, $7, $8) RETURNING *',
      [testData.name, testData.description, testData.base_price, testData.max_guests, testData.amenities, testData.features, testData.images, testData.is_active]
    );
    
    console.log('Insert successful:', result.rows[0]);
    
    // Clean up test data
    await client.query('DELETE FROM room_types WHERE name = $1', ['Test Room']);
    console.log('Test data cleaned up');
    
    client.release();
    await pool.end();
  } catch (error) {
    console.error('Error:', error.message);
    console.error('Full error:', error);
  }
}

testInsert();
