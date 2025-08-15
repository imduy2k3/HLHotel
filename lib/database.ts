import { Pool, QueryResult } from 'pg'

// Tạo PostgreSQL connection pool
const pool = new Pool({
  connectionString: process.env.DATABASE_URL || 'postgresql://hoalucity:TicketX123@103.104.119.144:5432/hoalucity',
  ssl: false, // Set to true if using SSL connection
  max: 20, // Maximum number of clients in the pool
  idleTimeoutMillis: 30000,
  connectionTimeoutMillis: 2000,
})

// Helper function to execute queries
const executeQuery = async (text: string, params?: any[]): Promise<QueryResult> => {
  const client = await pool.connect()
  try {
    const result = await client.query(text, params)
    return result
  } finally {
    client.release()
  }
}

// Database utility functions
export class HotelDatabase {
  // Get all room types
  static async getRoomTypes() {
    const result = await executeQuery("SELECT * FROM room_types WHERE is_active = true ORDER BY base_price")
    return result.rows
  }

  // Get available rooms for date range
  static async getAvailableRooms(checkIn: string, checkOut: string, roomTypeId?: number) {
    let query = `
      SELECT r.*, rt.name as room_type_name, rt.base_price
      FROM rooms r
      JOIN room_types rt ON r.room_type_id = rt.id
      WHERE r.status = 'available'
      AND r.id NOT IN (
        SELECT DISTINCT ra.room_id
        FROM room_assignments ra
        WHERE ra.status IN ('assigned', 'checked_in')
        AND NOT (
          ra.check_out_date <= $1 OR ra.check_in_date >= $2
        )
      )
    `

    const params = [checkIn, checkOut]

    if (roomTypeId) {
      query += " AND r.room_type_id = $3"
      params.push(roomTypeId.toString())
    }

    query += " ORDER BY r.room_number"

    const result = await executeQuery(query, params)
    return result.rows
  }

  // Create new booking
  static async createBooking(bookingData: {
    bookingReference: string
    customerId: number
    roomTypeId: number
    checkInDate: string
    checkOutDate: string
    adults: number
    children: number
    roomsCount: number
    totalNights: number
    baseAmount: number
    discountAmount: number
    taxAmount: number
    totalAmount: number
    specialRequests?: string
    bookingSource: string
  }) {
    const result = await executeQuery(
      `
        INSERT INTO bookings (
          booking_reference, customer_id, room_type_id, check_in_date, check_out_date,
          adults, children, rooms_count, total_nights, base_amount, discount_amount,
          tax_amount, total_amount, special_requests, booking_source
        ) VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11, $12, $13, $14, $15)
        RETURNING id
      `,
      [
        bookingData.bookingReference,
        bookingData.customerId,
        bookingData.roomTypeId,
        bookingData.checkInDate,
        bookingData.checkOutDate,
        bookingData.adults,
        bookingData.children,
        bookingData.roomsCount,
        bookingData.totalNights,
        bookingData.baseAmount,
        bookingData.discountAmount,
        bookingData.taxAmount,
        bookingData.totalAmount,
        bookingData.specialRequests || "",
        bookingData.bookingSource,
      ]
    )

    return result.rows[0]?.id
  }

  // Create or get customer
  static async createOrGetCustomer(customerData: {
    firstName: string
    lastName: string
    email: string
    phone: string
  }) {
    // Check if customer exists
    const existingCustomer = await executeQuery(
      "SELECT id FROM customers WHERE email = $1",
      [customerData.email]
    )

    if (existingCustomer.rows.length > 0) {
      return existingCustomer.rows[0].id
    }

    // Create new customer
    const result = await executeQuery(
      `
        INSERT INTO customers (first_name, last_name, email, phone)
        VALUES ($1, $2, $3, $4)
        RETURNING id
      `,
      [customerData.firstName, customerData.lastName, customerData.email, customerData.phone]
    )

    return result.rows[0]?.id
  }

  // Get promotions
  static async getActivePromotions() {
    const result = await executeQuery(`
      SELECT * FROM promotions 
      WHERE is_active = true 
      AND valid_from <= CURRENT_DATE 
      AND valid_to >= CURRENT_DATE
      AND (usage_limit IS NULL OR used_count < usage_limit)
      ORDER BY value DESC
    `)
    return result.rows
  }

  // Get promotion by code
  static async getPromotionByCode(code: string) {
    const result = await executeQuery(
      `
        SELECT * FROM promotions 
        WHERE code = $1 
        AND is_active = true 
        AND valid_from <= CURRENT_DATE 
        AND valid_to >= CURRENT_DATE
        AND (usage_limit IS NULL OR used_count < usage_limit)
      `,
      [code]
    )
    return result.rows[0] || null
  }

  // Generate booking reference
  static async generateBookingReference(): Promise<string> {
    const year = new Date().getFullYear()
    const result = await executeQuery(
      "SELECT COUNT(*) as count FROM bookings WHERE EXTRACT(YEAR FROM created_at) = $1",
      [year]
    )

    const count = (parseInt(result.rows[0].count as string) || 0) + 1
    return `BK${year}${count.toString().padStart(3, "0")}`
  }

  // Get booking details
  static async getBookingDetails(bookingReference: string) {
    const result = await executeQuery(
      "SELECT * FROM booking_details WHERE booking_reference = $1",
      [bookingReference]
    )
    return result.rows[0] || null
  }

  // Get system settings
  static async getSystemSettings() {
    const result = await executeQuery("SELECT * FROM system_settings")
    const settings: Record<string, string> = {}
    result.rows.forEach((row: any) => {
      settings[row.setting_key] = row.setting_value
    })
    return settings
  }

  // Get reviews for room type
  static async getReviewsForRoomType(roomTypeId: number, limit = 10) {
    const result = await executeQuery(
      `
        SELECT r.*, c.first_name, c.last_name
        FROM reviews r
        JOIN bookings b ON r.booking_id = b.id
        JOIN customers c ON r.customer_id = c.id
        WHERE b.room_type_id = $1 AND r.is_published = true
        ORDER BY r.created_at DESC
        LIMIT $2
      `,
      [roomTypeId, limit]
    )
    return result.rows
  }

  // --- Admin Dashboard helpers ---
  static async getDashboardStats(){
    const bookingsResult = await executeQuery("SELECT COUNT(*) AS total FROM bookings");
    const customersResult = await executeQuery("SELECT COUNT(*) AS total FROM customers");
    const roomsResult = await executeQuery(`
      SELECT COUNT(*) AS total,
             COUNT(*) FILTER (WHERE status = 'occupied') AS occupied
      FROM rooms
    `);

    const totalBookings = parseInt((bookingsResult.rows[0]?.total as string) || "0",10);
    const totalCustomers = parseInt((customersResult.rows[0]?.total as string) || "0",10);
    const totalRooms = parseInt((roomsResult.rows[0]?.total as string) || "0",10);
    const occupiedRooms = parseInt((roomsResult.rows[0]?.occupied as string) || "0",10);
    const occupancyRate = totalRooms>0 ? Math.round((occupiedRooms/totalRooms)*100) : 0;

    return {totalBookings,totalCustomers,totalRooms,occupancyRate};
  }

  static async getAllBookings() {
    const result = await executeQuery(`
      SELECT 
        b.id, b.booking_reference, b.customer_id, b.room_type_id, 
        b.check_in_date, b.check_out_date, b.adults, b.children, 
        b.rooms_count, b.total_nights, b.base_amount, b.discount_amount, 
        b.tax_amount, b.total_amount, b.special_requests, b.booking_source, 
        b.created_at,
        c.first_name, c.last_name, c.email, c.phone,
        rt.name as room_type_name
      FROM bookings b
      JOIN customers c ON b.customer_id = c.id
      JOIN room_types rt ON b.room_type_id = rt.id
      ORDER BY b.created_at DESC
    `)
    return result.rows
  }

  static async getAllCustomers(){
    const result = await executeQuery("SELECT * FROM customers ORDER BY created_at DESC");
    return result.rows;
  }

  static async getAllRooms(){
    const result = await executeQuery("SELECT * FROM rooms ORDER BY id ASC");
    return result.rows;
  }

    // Update room status
  static async updateRoomStatus(roomId: number, status: string) {
    const result = await executeQuery(
      "UPDATE rooms SET status = $1 WHERE id = $2 RETURNING *",
      [status, roomId]
    );
    return result.rows[0] || null;
  }
}

export default pool
