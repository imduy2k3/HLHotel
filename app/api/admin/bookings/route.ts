import { NextResponse } from "next/server"
import { HotelDatabase } from "@/lib/database"

export async function GET() {
  try {
    const bookings = await HotelDatabase.getAllBookings()
    return NextResponse.json({ bookings })
  } catch (error) {
    console.error("Error fetching bookings:", error)
    return NextResponse.json({ error: "Failed to fetch bookings" }, { status: 500 })
  }
}

<<<<<<< Updated upstream
export async function PUT(request: Request) {
  try {
    const { bookingId, status } = await request.json()
=======
    let query = `
      SELECT 
        b.*,
        c.first_name,
        c.last_name,
        c.email,
        c.phone,
        rt.name as room_type_name,
        rt.base_price,
        ra.room_id,
        r.room_number,
        r.floor
      FROM bookings b
      JOIN customers c ON b.customer_id = c.id
      JOIN room_types rt ON b.room_type_id = rt.id
      LEFT JOIN room_assignments ra ON b.id = ra.booking_id AND b.status != 'cancelled'
      LEFT JOIN rooms r ON ra.room_id = r.id
    `

    const params: any[] = []
    let paramCount = 0

    if (status) {
      query += ` WHERE b.status = $${++paramCount}`
      params.push(status)
    }

    query += ` ORDER BY 
      CASE WHEN b.status = 'cancelled' THEN 1 ELSE 0 END,
      b.created_at DESC 
      LIMIT $${++paramCount} OFFSET $${++paramCount}`
    params.push(limit, offset)

    const result = await HotelDatabase.executeQuery(query, params)
>>>>>>> Stashed changes
    
    if (!bookingId || !status) {
      return NextResponse.json({ error: "Missing bookingId or status" }, { status: 400 })
    }

    const updatedBooking = await HotelDatabase.updateBookingStatus(bookingId, status)
    return NextResponse.json({ booking: updatedBooking })
  } catch (error) {
<<<<<<< Updated upstream
    console.error("Error updating booking status:", error)
    return NextResponse.json({ error: "Failed to update booking status" }, { status: 500 })
=======
    console.error('Error fetching bookings:', error)
    return NextResponse.json(
      { success: false, error: 'Failed to fetch bookings' },
      { status: 500 }
    )
  }
}

export async function PUT(request: NextRequest) {
  try {
    const { id, status, roomId, ...updateData } = await request.json()

    if (!id) {
      return NextResponse.json(
        { success: false, error: 'Booking ID is required' },
        { status: 400 }
      )
    }

    // Start transaction
    await HotelDatabase.executeQuery('BEGIN')

    try {
      // Update booking fields
      const allowedFields = ['status', 'payment_status', 'special_requests']
      const updateFields = []
      const params = []
      let paramCount = 0

      for (const [key, value] of Object.entries(updateData)) {
        if (allowedFields.includes(key)) {
          updateFields.push(`${key} = $${++paramCount}`)
          params.push(value)
        }
      }

      if (status) {
        updateFields.push(`status = $${++paramCount}`)
        params.push(status)
      }

      if (updateFields.length > 0) {
        params.push(id)
        const query = `
          UPDATE bookings 
          SET ${updateFields.join(', ')}, updated_at = CURRENT_TIMESTAMP
          WHERE id = $${++paramCount}
          RETURNING *
        `
        await HotelDatabase.executeQuery(query, params)
      }

      // If status is being changed to cancelled, handle room assignments
      if (status === 'cancelled') {
        // Get room assignments for this booking
        const roomAssignments = await HotelDatabase.executeQuery(
          'SELECT room_id FROM room_assignments WHERE booking_id = $1',
          [id]
        )

        // Remove room assignments and update room status to available
        for (const assignment of roomAssignments.rows) {
          // Remove room assignment
          await HotelDatabase.executeQuery(
            'DELETE FROM room_assignments WHERE booking_id = $1 AND room_id = $2',
            [id, assignment.room_id]
          )

          // Update room status to available
          await HotelDatabase.executeQuery(
            'UPDATE rooms SET status = $1 WHERE id = $2',
            ['available', assignment.room_id]
          )
        }
      }

      // Handle room assignment
      if (roomId) {
        // Get booking details for room assignment
        const bookingResult = await HotelDatabase.executeQuery(
          'SELECT check_in_date, check_out_date FROM bookings WHERE id = $1',
          [id]
        )
        
        if (bookingResult.rows.length === 0) {
          throw new Error('Booking not found')
        }
        
        const booking = bookingResult.rows[0]

        // Remove existing room assignment
        await HotelDatabase.executeQuery(
          'DELETE FROM room_assignments WHERE booking_id = $1',
          [id]
        )

        // Add new room assignment
        await HotelDatabase.executeQuery(
          'INSERT INTO room_assignments (booking_id, room_id, check_in_date, check_out_date, status) VALUES ($1, $2, $3, $4, $5)',
          [id, roomId, booking.check_in_date, booking.check_out_date, 'assigned']
        )

        // Update room status to occupied
        await HotelDatabase.executeQuery(
          'UPDATE rooms SET status = $1 WHERE id = $2',
          ['occupied', roomId]
        )
      }

      // Commit transaction
      await HotelDatabase.executeQuery('COMMIT')

      return NextResponse.json({
        success: true,
        message: 'Booking updated successfully'
      })
    } catch (error) {
      // Rollback transaction
      await HotelDatabase.executeQuery('ROLLBACK')
      throw error
    }
  } catch (error) {
    console.error('Error updating booking:', error)
    return NextResponse.json(
      { success: false, error: 'Failed to update booking' },
      { status: 500 }
    )
  }
}

export async function DELETE(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const id = searchParams.get('id')

    if (!id) {
      return NextResponse.json(
        { success: false, error: 'Booking ID is required' },
        { status: 400 }
      )
    }

    // Start transaction
    await HotelDatabase.executeQuery('BEGIN')

    try {
      // Get room assignments for this booking
      const roomAssignments = await HotelDatabase.executeQuery(
        'SELECT room_id FROM room_assignments WHERE booking_id = $1',
        [id]
      )

      // Update booking status to cancelled
      const result = await HotelDatabase.executeQuery(
        'UPDATE bookings SET status = $1, updated_at = CURRENT_TIMESTAMP WHERE id = $2 RETURNING *',
        ['cancelled', id]
      )

      if (result.rows.length === 0) {
        await HotelDatabase.executeQuery('ROLLBACK')
        return NextResponse.json(
          { success: false, error: 'Booking not found' },
          { status: 404 }
        )
      }

      // Remove room assignments and update room status to available
      for (const assignment of roomAssignments.rows) {
        // Remove room assignment
        await HotelDatabase.executeQuery(
          'DELETE FROM room_assignments WHERE booking_id = $1 AND room_id = $2',
          [id, assignment.room_id]
        )

        // Update room status to available
        await HotelDatabase.executeQuery(
          'UPDATE rooms SET status = $1 WHERE id = $2',
          ['available', assignment.room_id]
        )
      }

      // Commit transaction
      await HotelDatabase.executeQuery('COMMIT')

      return NextResponse.json({
        success: true,
        message: 'Booking cancelled successfully'
      })
    } catch (error) {
      // Rollback transaction
      await HotelDatabase.executeQuery('ROLLBACK')
      throw error
    }
  } catch (error) {
    console.error('Error cancelling booking:', error)
    return NextResponse.json(
      { success: false, error: 'Failed to cancel booking' },
      { status: 500 }
    )
>>>>>>> Stashed changes
  }
}
