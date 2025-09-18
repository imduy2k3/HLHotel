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

<<<<<<< Updated upstream
    const roomType = await HotelDatabase.deleteRoomType(parseInt(id))
    return NextResponse.json({ roomType })
  } catch (error) {
    console.error("Error deleting room type:", error)
    return NextResponse.json({ error: "Failed to delete room type" }, { status: 500 })
=======
    const allowedFields = [
      'name', 'name_en', 'description', 'description_en', 'base_price',
      'amenities', 'features', 'images', 'image_url', 'is_active'
    ]
    
    const updateFields = []
    const params = []
    let paramCount = 0

    for (const [key, value] of Object.entries(updateData)) {
      if (allowedFields.includes(key)) {
        updateFields.push(`${key} = $${++paramCount}`)
        // Handle JSON fields
        if (['amenities', 'features', 'images'].includes(key)) {
          params.push(JSON.stringify(value))
        } else {
          params.push(value)
        }
      }
    }

    if (updateFields.length === 0) {
      return NextResponse.json(
        { success: false, error: 'No valid fields to update' },
        { status: 400 }
      )
    }

    params.push(id)
    const query = `
      UPDATE room_types 
      SET ${updateFields.join(', ')}, updated_at = CURRENT_TIMESTAMP
      WHERE id = $${++paramCount}
      RETURNING *
    `

    const result = await HotelDatabase.executeQuery(query, params)

    if (result.rows.length === 0) {
      return NextResponse.json(
        { success: false, error: 'Room type not found' },
        { status: 404 }
      )
    }

    return NextResponse.json({
      success: true,
      data: result.rows[0]
    })
  } catch (error) {
    console.error('Error updating room type:', error)
    return NextResponse.json(
      { success: false, error: 'Failed to update room type' },
      { status: 500 }
    )
  }
}

export async function POST(request: NextRequest) {
  try {
    const roomTypeData = await request.json()

    const requiredFields = ['name', 'name_en', 'base_price']
    for (const field of requiredFields) {
      if (!roomTypeData[field]) {
        return NextResponse.json(
          { success: false, error: `${field} is required` },
          { status: 400 }
        )
      }
    }

    const result = await HotelDatabase.executeQuery(
      `
        INSERT INTO room_types (
          name, name_en, description, description_en, base_price,
          amenities, features, images, image_url, is_active
        ) VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10)
        RETURNING *
      `,
      [
        roomTypeData.name,
        roomTypeData.name_en,
        roomTypeData.description || null,
        roomTypeData.description_en || null,
        roomTypeData.base_price,
        roomTypeData.amenities ? JSON.stringify(roomTypeData.amenities) : null,
        roomTypeData.features ? JSON.stringify(roomTypeData.features) : null,
        roomTypeData.images ? JSON.stringify(roomTypeData.images) : null,
        roomTypeData.image_url || null,
        roomTypeData.is_active !== false
      ]
    )

    return NextResponse.json({
      success: true,
      data: result.rows[0]
    })
  } catch (error) {
    console.error('Error creating room type:', error)
    return NextResponse.json(
      { success: false, error: 'Failed to create room type' },
      { status: 500 }
    )
>>>>>>> Stashed changes
  }
}
