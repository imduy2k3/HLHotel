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

export async function PUT(request: Request) {
  try {
    const { roomId, status } = await request.json()
    
    if (!roomId || !status) {
      return NextResponse.json({ error: "Missing roomId or status" }, { status: 400 })
    }

    const updatedRoom = await HotelDatabase.updateRoomStatus(roomId, status)
    return NextResponse.json({ room: updatedRoom })
  } catch (error) {
    console.error("Error updating room status:", error)
    return NextResponse.json({ error: "Failed to update room status" }, { status: 500 })
  }
}
