import { Pool } from "pg"

// Tạo PostgreSQL connection pool
const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
  ssl: process.env.NODE_ENV === "production" ? { rejectUnauthorized: false } : false,
})

// Database utility functions
export class HotelDatabase {
  // Get all room types
  static async getRoomTypes() {
    const client = await pool.connect()
    try {
      const result = await client.query("SELECT * FROM room_types WHERE is_active = true ORDER BY base_price")
      return result.rows
    } finally {
      client.release()
    }
  }

  // Get available rooms for date range
  static async getAvailableRooms(checkIn: string, checkOut: string, roomTypeId?: number) {
    const client = await pool.connect()
    try {
      let query = `
        SELECT r.*, rt.name as room_type_name, rt.base_price
        FROM rooms r
        JOIN room_types rt ON r.room_type_id = rt.id
        WHERE r.status = 'available'
        AND r.id NOT IN (
          SELECT DISTINCT ra.room_id
          FROM room_assignments ra
          WHERE ra.status IN ('assigned', 'checked_in')
          AND (
            (ra.check_in_date <= $1 AND ra.check_out_date > $1)
            OR (ra.check_in_date < $2 AND ra.check_out_date >= $2)
            OR (ra.check_in_date >= $1 AND ra.check_out_date <= $2)
          )
        )
      `

      const params = [checkIn, checkOut]

      if (roomTypeId) {
        query += " AND r.room_type_id = $3"
        params.push(roomTypeId.toString())
      }

      query += " ORDER BY r.room_number"

      const result = await client.query(query, params)
      return result.rows
    } finally {
      client.release()
    }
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
    const client = await pool.connect()
    try {
      const result = await client.query(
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
        ],
      )

      return result.rows[0].id
    } finally {
      client.release()
    }
  }

  // Create or get customer
  static async createOrGetCustomer(customerData: {
    firstName: string
    lastName: string
    email: string
    phone: string
  }) {
    const client = await pool.connect()
    try {
      // Check if customer exists
      const existingCustomer = await client.query("SELECT id FROM customers WHERE email = $1", [customerData.email])

      if (existingCustomer.rows.length > 0) {
        return existingCustomer.rows[0].id
      }

      // Create new customer
      const result = await client.query(
        `
        INSERT INTO customers (first_name, last_name, email, phone)
        VALUES ($1, $2, $3, $4)
        RETURNING id
      `,
        [customerData.firstName, customerData.lastName, customerData.email, customerData.phone],
      )

      return result.rows[0].id
    } finally {
      client.release()
    }
  }

  // Get promotions
  static async getActivePromotions() {
    const client = await pool.connect()
    try {
      const result = await client.query(`
        SELECT * FROM promotions 
        WHERE is_active = true 
        AND valid_from <= CURRENT_DATE 
        AND valid_to >= CURRENT_DATE
        AND (usage_limit IS NULL OR used_count < usage_limit)
        ORDER BY value DESC
      `)
      return result.rows
    } finally {
      client.release()
    }
  }

  // Get promotion by code
  static async getPromotionByCode(code: string) {
    const client = await pool.connect()
    try {
      const result = await client.query(
        `
        SELECT * FROM promotions 
        WHERE code = $1 
        AND is_active = true 
        AND valid_from <= CURRENT_DATE 
        AND valid_to >= CURRENT_DATE
        AND (usage_limit IS NULL OR used_count < usage_limit)
      `,
        [code],
      )
      return result.rows[0] || null
    } finally {
      client.release()
    }
  }

  // Generate booking reference
  static async generateBookingReference(): Promise<string> {
    const client = await pool.connect()
    try {
      const year = new Date().getFullYear()
      const result = await client.query(
        "SELECT COUNT(*) as count FROM bookings WHERE EXTRACT(YEAR FROM created_at) = $1",
        [year],
      )

      const count = parseInt(result.rows[0].count) + 1
      return `BK${year}${count.toString().padStart(3, "0")}`
    } finally {
      client.release()
    }
  }

  // Get booking details
  static async getBookingDetails(bookingReference: string) {
    const client = await pool.connect()
    try {
      const result = await client.query("SELECT * FROM booking_details WHERE booking_reference = $1", [
        bookingReference,
      ])
      return result.rows[0] || null
    } finally {
      client.release()
    }
  }

  // Get system settings
  static async getSystemSettings() {
    const client = await pool.connect()
    try {
      const result = await client.query("SELECT * FROM system_settings")
      const settings: Record<string, string> = {}
      result.rows.forEach((row: any) => {
        settings[row.setting_key] = row.setting_value
      })
      return settings
    } finally {
      client.release()
    }
  }

  // Get reviews for room type
  static async getReviewsForRoomType(roomTypeId: number, limit = 10) {
    const client = await pool.connect()
    try {
      const result = await client.query(
        `
        SELECT r.*, c.first_name, c.last_name
        FROM reviews r
        JOIN bookings b ON r.booking_id = b.id
        JOIN customers c ON r.customer_id = c.id
        WHERE b.room_type_id = $1 AND r.is_published = true
        ORDER BY r.created_at DESC
        LIMIT $2
      `,
        [roomTypeId, limit],
      )
      return result.rows
    } finally {
      client.release()
    }
  }

  // Admin functions
  static async getAllBookings(limit = 50, offset = 0) {
    const client = await pool.connect()
    try {
      const result = await client.query(
        "SELECT * FROM booking_details ORDER BY booking_date DESC LIMIT $1 OFFSET $2",
        [limit, offset],
      )
      return result.rows
    } finally {
      client.release()
    }
  }

  static async getAllCustomers(limit = 50, offset = 0) {
    const client = await pool.connect()
    try {
      const result = await client.query("SELECT * FROM customers ORDER BY created_at DESC LIMIT $1 OFFSET $2", [
        limit,
        offset,
      ])
      return result.rows
    } finally {
      client.release()
    }
  }

  static async getAllRooms() {
    const client = await pool.connect()
    try {
      const result = await client.query("SELECT * FROM room_status_view ORDER BY room_number")
      return result.rows
    } finally {
      client.release()
    }
  }

  static async getDashboardStats() {
    const client = await pool.connect()
    try {
      const result = await client.query("SELECT * FROM dashboard_stats")
      return result.rows[0]
    } finally {
      client.release()
    }
  }

  static async updateBookingStatus(bookingId: number, status: string) {
    const client = await pool.connect()
    try {
      const result = await client.query("UPDATE bookings SET status = $1 WHERE id = $2 RETURNING *", [
        status,
        bookingId,
      ])
      return result.rows[0]
    } finally {
      client.release()
    }
  }

  static async updateRoomStatus(roomId: number, status: string) {
    const client = await pool.connect()
    try {
      const result = await client.query("UPDATE rooms SET status = $1 WHERE id = $2 RETURNING *", [status, roomId])
      return result.rows[0]
    } finally {
      client.release()
    }
  }

  static async getMonthlyRevenue() {
    const client = await pool.connect()
    try {
      const result = await client.query("SELECT * FROM monthly_revenue LIMIT 12")
      return result.rows
    } finally {
      client.release()
    }
  }
}

export default pool
