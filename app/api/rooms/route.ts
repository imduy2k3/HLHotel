import { NextResponse } from "next/server"
import { HotelDatabase } from "@/lib/database"

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url)
    const checkIn = searchParams.get("checkIn")
    const checkOut = searchParams.get("checkOut")
    const roomTypeId = searchParams.get("roomTypeId")

    if (checkIn && checkOut) {
      // Get available rooms for specific dates
      const rooms = await HotelDatabase.getAvailableRooms(
        checkIn,
        checkOut,
        roomTypeId ? Number.parseInt(roomTypeId) : undefined,
      )
      return NextResponse.json({ rooms })
    } else {
      // Get all room types
      const roomTypes = await HotelDatabase.getRoomTypes()
      return NextResponse.json({ roomTypes })
    }
  } catch (error) {
    console.error("Error fetching rooms:", error)
    return NextResponse.json({ error: "Failed to fetch rooms" }, { status: 500 })
  }
}
