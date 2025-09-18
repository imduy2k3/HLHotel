import { NextResponse } from "next/server"
import { HotelDatabase } from "@/lib/database"

export async function GET() {
  try {
    const rooms = await HotelDatabase.getAllRooms()
    return NextResponse.json({ rooms })
  } catch (error) {
    console.error("Error fetching rooms:", error)
    return NextResponse.json({ error: "Failed to fetch rooms" }, { status: 500 })
  }
}

export async function POST(request: Request) {
  try {
    const roomData = await request.json()
    
    if (!roomData.room_number || !roomData.room_type_id || !roomData.floor) {
      return NextResponse.json({ error: "Missing required fields" }, { status: 400 })
    }

    const newRoom = await HotelDatabase.createRoom(roomData)
    return NextResponse.json({ room: newRoom })
  } catch (error) {
    console.error("Error creating room:", error)
    return NextResponse.json({ error: "Failed to create room" }, { status: 500 })
  }
}

export async function PUT(request: Request) {
  try {
    const { roomId, roomData, status } = await request.json()
    
    if (roomData) {
      // Full room update
      if (!roomId || !roomData.room_number || !roomData.room_type_id || !roomData.floor) {
        return NextResponse.json({ error: "Missing required fields" }, { status: 400 })
      }
      const updatedRoom = await HotelDatabase.updateRoom(roomId, roomData)
      return NextResponse.json({ room: updatedRoom })
    } else {
      // Status only update
      if (!roomId || !status) {
        return NextResponse.json({ error: "Missing roomId or status" }, { status: 400 })
      }
      const updatedRoom = await HotelDatabase.updateRoomStatus(roomId, status)
      return NextResponse.json({ room: updatedRoom })
    }
  } catch (error) {
    console.error("Error updating room:", error)
    return NextResponse.json({ error: "Failed to update room" }, { status: 500 })
  }
}

export async function DELETE(request: Request) {
  try {
    const { roomId } = await request.json()
    
    if (!roomId) {
      return NextResponse.json({ error: "Missing roomId" }, { status: 400 })
    }

    await HotelDatabase.deleteRoom(roomId)
    return NextResponse.json({ success: true })
  } catch (error) {
    console.error("Error deleting room:", error)
    return NextResponse.json({ error: "Failed to delete room" }, { status: 500 })
  }
}

export async function DELETE(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const id = searchParams.get('id')

    if (!id) {
      return NextResponse.json(
        { success: false, error: 'Room ID is required' },
        { status: 400 }
      )
    }

    // Check if room has any active bookings
    const bookingCheck = await HotelDatabase.executeQuery(
      'SELECT COUNT(*) as count FROM room_assignments ra JOIN bookings b ON ra.booking_id = b.id WHERE ra.room_id = $1 AND b.status IN ($2, $3)',
      [id, 'confirmed', 'checked_in']
    )

    if (parseInt(bookingCheck.rows[0].count) > 0) {
      return NextResponse.json(
        { success: false, error: 'Cannot delete room with active bookings' },
        { status: 400 }
      )
    }

    // Delete room
    const result = await HotelDatabase.executeQuery(
      'DELETE FROM rooms WHERE id = $1 RETURNING *',
      [id]
    )

    if (result.rows.length === 0) {
      return NextResponse.json(
        { success: false, error: 'Room not found' },
        { status: 404 }
      )
    }

    return NextResponse.json({
      success: true,
      message: 'Room deleted successfully'
    })
  } catch (error) {
    console.error('Error deleting room:', error)
    return NextResponse.json(
      { success: false, error: 'Failed to delete room' },
      { status: 500 }
    )
  }
}