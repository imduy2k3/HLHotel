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
    const result = await executeQuery("SELECT * FROM room_types ORDER BY base_price")
    return result.rows.map((row: any) => ({
      ...row,
      amenities: Array.isArray(row.amenities) ? row.amenities : [],
      features: [] // No features column in database, return empty array
    }))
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
<<<<<<< Updated upstream
      query += " AND r.room_type_id = $3"
=======
      query += " AND r.room_type_id = $7"
>>>>>>> Stashed changes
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
    let attempts = 0
    const maxAttempts = 10

    while (attempts < maxAttempts) {
      // Generate a more unique reference with timestamp
      const timestamp = Date.now().toString().slice(-6)
      const random = Math.floor(Math.random() * 1000).toString().padStart(3, "0")
      const reference = `BK${year}${timestamp}${random}`

      // Check if this reference already exists
      const result = await executeQuery(
        "SELECT COUNT(*) as count FROM bookings WHERE booking_reference = $1",
        [reference]
      )

      const count = parseInt(result.rows[0].count as string) || 0
      if (count === 0) {
        return reference
      }

      attempts++
    }

    // Fallback to timestamp-based reference if all attempts fail
    return `BK${year}${Date.now()}`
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

  // --- Room Management ---
  static async createRoom(roomData: {
    room_number: string
    room_type_id: number
    floor: number
    status: string
    view_type?: string | null
    special_features?: string[] | null
  }) {
    const result = await executeQuery(
      `
        INSERT INTO rooms (room_number, room_type_id, floor, status, view_type, special_features)
        VALUES ($1, $2, $3, $4, $5, $6)
        RETURNING *
      `,
      [
        roomData.room_number,
        roomData.room_type_id,
        roomData.floor,
        roomData.status,
        roomData.view_type,
        roomData.special_features ? JSON.stringify(roomData.special_features) : null
      ]
    )
    return result.rows[0]
  }

  static async updateRoom(roomId: number, roomData: {
    room_number?: string
    room_type_id?: number
    floor?: number
    status?: string
    view_type?: string | null
    special_features?: string[] | null
  }) {
    const fields = []
    const values = []
    let paramCount = 1

    if (roomData.room_number !== undefined) {
      fields.push(`room_number = $${paramCount++}`)
      values.push(roomData.room_number)
    }
    if (roomData.room_type_id !== undefined) {
      fields.push(`room_type_id = $${paramCount++}`)
      values.push(roomData.room_type_id)
    }
    if (roomData.floor !== undefined) {
      fields.push(`floor = $${paramCount++}`)
      values.push(roomData.floor)
    }
    if (roomData.status !== undefined) {
      fields.push(`status = $${paramCount++}`)
      values.push(roomData.status)
    }
    if (roomData.view_type !== undefined) {
      fields.push(`view_type = $${paramCount++}`)
      values.push(roomData.view_type)
    }
    if (roomData.special_features !== undefined) {
      fields.push(`special_features = $${paramCount++}`)
      values.push(roomData.special_features ? JSON.stringify(roomData.special_features) : null)
    }

    if (fields.length === 0) {
      throw new Error("No fields to update")
    }

    values.push(roomId)
    const result = await executeQuery(
      `
        UPDATE rooms 
        SET ${fields.join(', ')}
        WHERE id = $${paramCount}
        RETURNING *
      `,
      values
    )
    return result.rows[0]
  }

  static async deleteRoom(roomId: number) {
    await executeQuery(
      `DELETE FROM rooms WHERE id = $1`,
      [roomId]
    )
  }

  // --- Admin Dashboard helpers ---
  static async getDashboardStats() {
  // Get total bookings
  const bookingsResult = await executeQuery(`
    SELECT COUNT(*) as total,
           COUNT(*) FILTER (WHERE status = 'confirmed') as confirmed,
           COUNT(*) FILTER (WHERE status = 'checked_in') as checked_in
    FROM bookings
  `);

  // Get total customers
  const customersResult = await executeQuery(`
    SELECT COUNT(*) as total FROM customers
  `);

  // Get rooms statistics
  const roomsResult = await executeQuery(`
    SELECT 
      COUNT(*) as total,
      COUNT(*) FILTER (WHERE status = 'occupied') as occupied,
      COUNT(*) FILTER (WHERE status = 'available') as available
    FROM rooms
  `);

  // Get total revenue
  const revenueResult = await executeQuery(`
    SELECT COALESCE(SUM(total_amount), 0) as total_revenue
    FROM bookings
    WHERE status IN ('confirmed', 'checked_in', 'checked_out')
  `);

  // Get average rating (if reviews table exists)
  const ratingResult = await executeQuery(`
    SELECT COALESCE(AVG(rating), 0) as average_rating
    FROM reviews
    WHERE is_published = true
  `);

  // Calculate statistics
  const stats = {
    totalBookings: parseInt(bookingsResult.rows[0]?.total) || 0,
    confirmedBookings: parseInt(bookingsResult.rows[0]?.confirmed) || 0,
    checkedInBookings: parseInt(bookingsResult.rows[0]?.checked_in) || 0,
    totalCustomers: parseInt(customersResult.rows[0]?.total) || 0,
    totalRooms: parseInt(roomsResult.rows[0]?.total) || 0,
    occupiedRooms: parseInt(roomsResult.rows[0]?.occupied) || 0,
    availableRooms: parseInt(roomsResult.rows[0]?.available) || 0,
    totalRevenue: parseFloat(revenueResult.rows[0]?.total_revenue) || 0,
    averageRating: parseFloat(ratingResult.rows[0]?.average_rating) || 0,
    occupancyRate: 0
  };

  // Calculate occupancy rate
  if (stats.totalRooms > 0) {
    stats.occupancyRate = Math.round((stats.occupiedRooms / stats.totalRooms) * 100);
  }

  return stats;
}

  // Get current guests statistics (khách đang lưu trú)
  static async getCurrentGuestsStats() {
    const stats = {
      totalCurrentGuests: 0,
      totalRoomsOccupied: 0,
      guestsByRoomType: [],
      guestsByCheckInDate: [],
      averageStayDuration: 0,
      totalRevenueToday: 0,
      guestsByNationality: [],
      guestsByAgeGroup: []
    };

    try {
      // Total current guests (checked in)
      const currentGuestsResult = await executeQuery(`
        SELECT COUNT(*) as count 
        FROM bookings b
        WHERE b.status = 'checked_in'
      `);
      stats.totalCurrentGuests = parseInt(currentGuestsResult.rows[0]?.count || "0");

      // Total rooms occupied
      const occupiedRoomsResult = await executeQuery(`
        SELECT COUNT(DISTINCT ra.room_id) as count
        FROM room_assignments ra
        WHERE ra.status = 'checked_in'
      `);
      stats.totalRoomsOccupied = parseInt(occupiedRoomsResult.rows[0]?.count || "0");

      // Guests by room type
      const guestsByRoomTypeResult = await executeQuery(`
        SELECT 
          rt.name as room_type_name,
          COUNT(*) as guest_count,
          SUM(b.total_amount) as total_revenue
        FROM bookings b
        JOIN room_types rt ON b.room_type_id = rt.id
        WHERE b.status = 'checked_in'
        GROUP BY rt.id, rt.name
        ORDER BY guest_count DESC
      `);
      stats.guestsByRoomType = guestsByRoomTypeResult.rows;

      // Guests by check-in date
      const guestsByCheckInResult = await executeQuery(`
        SELECT 
          b.check_in_date,
          COUNT(*) as guest_count
        FROM bookings b
        WHERE b.status = 'checked_in'
        GROUP BY b.check_in_date
        ORDER BY b.check_in_date DESC
        LIMIT 7
      `);
      stats.guestsByCheckInDate = guestsByCheckInResult.rows;

      // Average stay duration
      const avgStayResult = await executeQuery(`
        SELECT AVG(total_nights) as avg_nights
        FROM bookings
        WHERE status = 'checked_in'
      `);
      stats.averageStayDuration = parseFloat(avgStayResult.rows[0]?.avg_nights || "0");

      // Total revenue from current guests
      const revenueResult = await executeQuery(`
        SELECT SUM(total_amount) as total_revenue
        FROM bookings
        WHERE status = 'checked_in'
      `);
      stats.totalRevenueToday = parseFloat(revenueResult.rows[0]?.total_revenue || "0");

      // Guests by nationality (if we have this data)
      const nationalityResult = await executeQuery(`
        SELECT 
          COALESCE(c.nationality, 'Không xác định') as nationality,
          COUNT(*) as guest_count
        FROM bookings b
        JOIN customers c ON b.customer_id = c.id
        WHERE b.status = 'checked_in'
        GROUP BY c.nationality
        ORDER BY guest_count DESC
      `);
      stats.guestsByNationality = nationalityResult.rows;

      // Guests by age group (estimated from booking data)
      const ageGroupResult = await executeQuery(`
        SELECT 
          CASE 
            WHEN b.adults = 1 THEN 'Độc thân'
            WHEN b.adults = 2 AND b.children = 0 THEN 'Cặp đôi'
            WHEN b.adults = 2 AND b.children > 0 THEN 'Gia đình nhỏ'
            WHEN b.adults > 2 OR b.children > 2 THEN 'Gia đình lớn'
            ELSE 'Khác'
          END as age_group,
          COUNT(*) as guest_count
        FROM bookings b
        WHERE b.status = 'checked_in'
        GROUP BY age_group
        ORDER BY guest_count DESC
      `);
      stats.guestsByAgeGroup = ageGroupResult.rows;

    } catch (error) {
      console.error("Error getting current guests stats:", error);
    }

    return stats;
  }

  // Get detailed current guests list
  static async getCurrentGuests() {
    const result = await executeQuery(`
      SELECT 
        b.*,
        c.first_name, c.last_name, c.email, c.phone,
        CONCAT(c.first_name, ' ', c.last_name) as customer_name,
        rt.name as room_type_name,
        COALESCE(ra.room_id, NULL) as room_id,
        COALESCE(r.room_number, NULL) as room_number,
        ra.actual_check_in,
        ra.status as room_assignment_status
      FROM bookings b
      LEFT JOIN customers c ON b.customer_id = c.id
      LEFT JOIN room_types rt ON b.room_type_id = rt.id
      LEFT JOIN room_assignments ra ON b.id = ra.booking_id
      LEFT JOIN rooms r ON ra.room_id = r.id
      WHERE b.status = 'checked_in'
      ORDER BY ra.actual_check_in DESC
    `);
    return result.rows;
  }

  static async getAllBookings() {
    const result = await executeQuery(`
      SELECT 
        b.*,
        c.first_name, c.last_name, c.email, c.phone,
        CONCAT(c.first_name, ' ', c.last_name) as customer_name,
        rt.name as room_type_name,
        COALESCE(MAX(ra.room_id), NULL) as room_id,
        COALESCE(MAX(r.room_number), NULL) as room_number
      FROM bookings b
      LEFT JOIN customers c ON b.customer_id = c.id
      LEFT JOIN room_types rt ON b.room_type_id = rt.id
      LEFT JOIN room_assignments ra ON b.id = ra.booking_id
      LEFT JOIN rooms r ON ra.room_id = r.id
      GROUP BY b.id, c.first_name, c.last_name, c.email, c.phone, rt.name
      ORDER BY b.created_at DESC
    `);
    return result.rows;
  }

  static async getAllCustomers(){
    const result = await executeQuery("SELECT * FROM customers ORDER BY created_at DESC");
    return result.rows;
  }

  static async updateCustomer(customerId: number, customerData: {
    first_name?: string
    last_name?: string
    email?: string
    phone?: string
    customer_type?: string
  }) {
    const fields = [];
    const values = [];
    let paramCount = 1;

    if (customerData.first_name !== undefined) {
      fields.push(`first_name = $${paramCount++}`);
      values.push(customerData.first_name);
    }
    if (customerData.last_name !== undefined) {
      fields.push(`last_name = $${paramCount++}`);
      values.push(customerData.last_name);
    }
    if (customerData.email !== undefined) {
      fields.push(`email = $${paramCount++}`);
      values.push(customerData.email);
    }
    if (customerData.phone !== undefined) {
      fields.push(`phone = $${paramCount++}`);
      values.push(customerData.phone);
    }
    if (customerData.customer_type !== undefined) {
      fields.push(`customer_type = $${paramCount++}`);
      values.push(customerData.customer_type);
    }

    if (fields.length === 0) {
      throw new Error("No fields to update");
    }

    fields.push(`updated_at = CURRENT_TIMESTAMP`);
    values.push(customerId);

    const query = `
      UPDATE customers 
      SET ${fields.join(', ')} 
      WHERE id = $${paramCount}
      RETURNING *
    `;

    const result = await executeQuery(query, values);
    return result.rows[0];
  }

  static async getAllRooms(){
    const result = await executeQuery(`
      SELECT 
        r.*,
        rt.name as room_type,
        rt.base_price
      FROM rooms r
      LEFT JOIN room_types rt ON r.room_type_id = rt.id
      ORDER BY r.id ASC
    `);
    return result.rows;
  }

    // Update room status
  static async updateRoomStatus(roomId: number, status: string) {
    const result = await executeQuery(
      `UPDATE rooms 
       SET status = $1, 
           updated_at = CURRENT_TIMESTAMP 
       WHERE id = $2 
       RETURNING *`,
      [status, roomId]
    );
    return result.rows[0];
  }

  // Update booking status
  static async updateBookingStatus(bookingId: number, status: string) {
  const result = await executeQuery(
    `UPDATE bookings 
     SET status = $1, 
         updated_at = CURRENT_TIMESTAMP 
     WHERE id = $2 
     RETURNING *`,
    [status, bookingId]
  );
  return result.rows[0];
}

  // Auto assign room to booking
  static async autoAssignRoom(bookingId: number) {
    // Get booking details
    const bookingResult = await executeQuery(
      `SELECT b.*, rt.name as room_type_name 
       FROM bookings b 
       JOIN room_types rt ON b.room_type_id = rt.id 
       WHERE b.id = $1`,
      [bookingId]
    );
    
    if (bookingResult.rows.length === 0) {
      throw new Error('Booking not found');
    }
    
    const booking = bookingResult.rows[0];
    
    // Get available rooms for this booking
    const availableRooms = await this.getAvailableRooms(
      booking.check_in_date,
      booking.check_out_date,
      booking.room_type_id
    );
    
    if (availableRooms.length === 0) {
      throw new Error('No available rooms for this booking');
    }
    
    // Assign the first available room
    const roomToAssign = availableRooms[0];
    
    // Create room assignment
    const assignmentResult = await executeQuery(
      `INSERT INTO room_assignments (booking_id, room_id, check_in_date, check_out_date, status)
       VALUES ($1, $2, $3, $4, 'assigned')
       RETURNING *`,
      [bookingId, roomToAssign.id, booking.check_in_date, booking.check_out_date]
    );
    
    return assignmentResult.rows[0];
  }

  // Check in customer (auto assign room if not assigned)
  static async checkInCustomer(bookingId: number) {
    // Check if room is already assigned
    const existingAssignment = await executeQuery(
      `SELECT * FROM room_assignments WHERE booking_id = $1`,
      [bookingId]
    );
    
    let assignment;
    if (existingAssignment.rows.length === 0) {
      // Auto assign room first
      assignment = await this.autoAssignRoom(bookingId);
    } else {
      assignment = existingAssignment.rows[0];
    }
    
    // Update room assignment status to checked_in
    const updateAssignment = await executeQuery(
      `UPDATE room_assignments 
       SET status = 'checked_in', actual_check_in = CURRENT_TIMESTAMP
       WHERE booking_id = $1
       RETURNING *`,
      [bookingId]
    );
    
    // Update booking status
    const updateBooking = await this.updateBookingStatus(bookingId, 'checked_in');
    
    // Update room status to occupied
    await this.updateRoomStatus(assignment.room_id, 'occupied');
    
    return {
      booking: updateBooking,
      assignment: updateAssignment.rows[0]
    };
  }

  // Check out customer
  static async checkOutCustomer(bookingId: number) {
    // Get room assignment
    const assignmentResult = await executeQuery(
      `SELECT * FROM room_assignments WHERE booking_id = $1`,
      [bookingId]
    );
    
    if (assignmentResult.rows.length === 0) {
      throw new Error('No room assignment found for this booking');
    }
    
    const assignment = assignmentResult.rows[0];
    
    // Update room assignment status to checked_out
    const updateAssignment = await executeQuery(
      `UPDATE room_assignments 
       SET status = 'checked_out', actual_check_out = CURRENT_TIMESTAMP
       WHERE booking_id = $1
       RETURNING *`,
      [bookingId]
    );
    
    // Update booking status
    const updateBooking = await this.updateBookingStatus(bookingId, 'checked_out');
    
    // Update room status to cleaning
    await this.updateRoomStatus(assignment.room_id, 'cleaning');
    
    return {
      booking: updateBooking,
      assignment: updateAssignment.rows[0]
    };
  }

  // Cancel booking (auto update room status)
  static async cancelBooking(bookingId: number) {
    // Get room assignment if exists
    const assignmentResult = await executeQuery(
      `SELECT * FROM room_assignments WHERE booking_id = $1`,
      [bookingId]
    );
    
    // Update booking status
    const updateBooking = await this.updateBookingStatus(bookingId, 'cancelled');
    
    // If room was assigned, update room status back to available
    if (assignmentResult.rows.length > 0) {
      const assignment = assignmentResult.rows[0];
      await this.updateRoomStatus(assignment.room_id, 'available');
      
      // Remove room assignment
      await executeQuery(
        `DELETE FROM room_assignments WHERE booking_id = $1`,
        [bookingId]
      );
    }
    
    return updateBooking;
  }

  // --- Room Types Management ---
  static async createRoomType(roomTypeData: {
    name: string
    description: string
    base_price: number
    capacity: number
    amenities: string[]
    features: string[]
    image_url: string
    is_active: boolean
  }) {
    try {
      console.log("Creating room type with data:", roomTypeData);
      const result = await executeQuery(
        `
          INSERT INTO room_types (name, name_en, description, base_price, max_guests, amenities, features, images, is_active)
          VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9)
          RETURNING *
        `,
        [
          roomTypeData.name,
          roomTypeData.name, // name_en defaults to name
          roomTypeData.description,
          roomTypeData.base_price,
          roomTypeData.capacity, // map capacity to max_guests
          JSON.stringify(roomTypeData.amenities),
          JSON.stringify(roomTypeData.features),
          JSON.stringify([roomTypeData.image_url]),
          roomTypeData.is_active
        ]
      );
      console.log("Room type created successfully:", result.rows[0]);
      return result.rows[0];
    } catch (error) {
      console.error("Database error in createRoomType:", error);
      throw error;
    }
  }

  static async updateRoomType(roomTypeId: number, roomTypeData: {
    name?: string
    description?: string
    base_price?: number
    capacity?: number
    amenities?: string[]
    features?: string[]
    image_url?: string
    is_active?: boolean
  }) {
    const fields = [];
    const values = [];
    let paramCount = 1;

    if (roomTypeData.name !== undefined) {
      fields.push(`name = $${paramCount++}`);
      values.push(roomTypeData.name);
    }
    if (roomTypeData.description !== undefined) {
      fields.push(`description = $${paramCount++}`);
      values.push(roomTypeData.description);
    }
    if (roomTypeData.base_price !== undefined) {
      fields.push(`base_price = $${paramCount++}`);
      values.push(roomTypeData.base_price);
    }
    if (roomTypeData.capacity !== undefined) {
      fields.push(`max_guests = $${paramCount++}`);
      values.push(roomTypeData.capacity);
    }
    if (roomTypeData.amenities !== undefined) {
      fields.push(`amenities = $${paramCount++}`);
      values.push(JSON.stringify(roomTypeData.amenities));
    }
    if (roomTypeData.features !== undefined) {
      fields.push(`features = $${paramCount++}`);
      values.push(JSON.stringify(roomTypeData.features));
    }
    if (roomTypeData.image_url !== undefined) {
      fields.push(`images = $${paramCount++}`);
      values.push(JSON.stringify([roomTypeData.image_url]));
    }
    if (roomTypeData.is_active !== undefined) {
      fields.push(`is_active = $${paramCount++}`);
      values.push(roomTypeData.is_active);
    }

    if (fields.length === 0) {
      throw new Error('No fields to update');
    }

    fields.push(`updated_at = CURRENT_TIMESTAMP`);
    values.push(roomTypeId);

    const result = await executeQuery(
      `UPDATE room_types SET ${fields.join(', ')} WHERE id = $${paramCount} RETURNING *`,
      values
    );
    return result.rows[0];
  }

  static async deleteRoomType(roomTypeId: number) {
    const result = await executeQuery(
      `DELETE FROM room_types WHERE id = $1 RETURNING *`,
      [roomTypeId]
    );
    return result.rows[0];
  }

  static async getRoomTypeById(roomTypeId: number) {
    const result = await executeQuery(
      `SELECT * FROM room_types WHERE id = $1`,
      [roomTypeId]
    );
    const row = result.rows[0];
    if (row) {
      return {
        ...row,
        amenities: Array.isArray(row.amenities) ? row.amenities : [],
        features: [] // No features column in database, return empty array
      };
    }
    return row;
  }
}

export default pool
