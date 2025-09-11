import { NextResponse } from "next/server"
import { HotelDatabase } from "@/lib/database"

export async function GET() {
  try {
    const roomTypes = await HotelDatabase.getRoomTypes()
    // Only return active room types for public display
    const activeRoomTypes = roomTypes.filter((roomType: any) => roomType.is_active)
    return NextResponse.json({ roomTypes: activeRoomTypes })
  } catch (error) {
    console.error("Error fetching room types:", error)
    return NextResponse.json({ error: "Failed to fetch room types" }, { status: 500 })
  }
}
