import { NextResponse } from "next/server"
import { HotelDatabase } from "@/lib/database"

export async function GET() {
  try {
    const roomTypes = await HotelDatabase.getRoomTypes()
    // Ensure all room types have proper data structure
    const formattedRoomTypes = roomTypes.map((roomType: any) => ({
      ...roomType,
      amenities: Array.isArray(roomType.amenities) ? roomType.amenities : [],
      features: Array.isArray(roomType.features) ? roomType.features : [],
      capacity: roomType.capacity || 0,
      base_price: roomType.base_price || 0,
      is_active: roomType.is_active !== undefined ? roomType.is_active : true
    }))
    return NextResponse.json({ roomTypes: formattedRoomTypes })
  } catch (error) {
    console.error("Error fetching room types:", error)
    return NextResponse.json({ error: "Failed to fetch room types" }, { status: 500 })
  }
}

export async function POST(request: Request) {
  try {
    const body = await request.json()
    console.log("Received room type data:", body)
    const { name, description, base_price, capacity, amenities, features, image_url, is_active } = body

    // Validate required fields
    if (!name || !description || !base_price || !capacity) {
      console.log("Missing required fields:", { name, description, base_price, capacity })
      return NextResponse.json({ error: "Missing required fields" }, { status: 400 })
    }

    const roomTypeData = {
      name,
      description,
      base_price: parseFloat(base_price),
      capacity: parseInt(capacity),
      amenities: amenities || [],
      features: [], // Features not stored in database
      image_url: image_url || "/placeholder.svg",
      is_active: is_active !== undefined ? is_active : true
    }

    console.log("Creating room type with data:", roomTypeData)
    const roomType = await HotelDatabase.createRoomType(roomTypeData)
    console.log("Created room type:", roomType)

    return NextResponse.json({ roomType })
  } catch (error) {
    console.error("Error creating room type:", error)
    console.error("Error details:", error.message)
    return NextResponse.json({ error: "Failed to create room type", details: error.message }, { status: 500 })
  }
}

export async function PUT(request: Request) {
  try {
    const body = await request.json()
    console.log("Received update data:", body)
    
    const { roomTypeId, roomTypeData } = body

    if (!roomTypeId) {
      return NextResponse.json({ error: "Room type ID is required" }, { status: 400 })
    }

    console.log("Updating room type with ID:", roomTypeId, "Data:", roomTypeData)
    const roomType = await HotelDatabase.updateRoomType(parseInt(roomTypeId), roomTypeData)
    console.log("Updated room type:", roomType)
    
    return NextResponse.json({ roomType })
  } catch (error) {
    console.error("Error updating room type:", error)
    console.error("Error details:", error.message)
    return NextResponse.json({ error: "Failed to update room type", details: error.message }, { status: 500 })
  }
}

export async function DELETE(request: Request) {
  try {
    const { searchParams } = new URL(request.url)
    const id = searchParams.get("id")

    if (!id) {
      return NextResponse.json({ error: "Room type ID is required" }, { status: 400 })
    }

    const roomType = await HotelDatabase.deleteRoomType(parseInt(id))
    return NextResponse.json({ roomType })
  } catch (error) {
    console.error("Error deleting room type:", error)
    return NextResponse.json({ error: "Failed to delete room type" }, { status: 500 })
  }
}
