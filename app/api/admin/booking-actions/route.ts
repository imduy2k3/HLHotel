import { NextResponse } from "next/server"
import { HotelDatabase } from "@/lib/database"

export async function POST(request: Request) {
  try {
    const { bookingId, action } = await request.json()
    
    if (!bookingId || !action) {
      return NextResponse.json({ error: "Missing bookingId or action" }, { status: 400 })
    }

    let result;
    switch (action) {
      case 'check_in':
        result = await HotelDatabase.checkInCustomer(bookingId)
        break
      case 'check_out':
        result = await HotelDatabase.checkOutCustomer(bookingId)
        break
      case 'cancel':
        result = await HotelDatabase.cancelBooking(bookingId)
        break
      case 'auto_assign':
        result = await HotelDatabase.autoAssignRoom(bookingId)
        break
      default:
        return NextResponse.json({ error: "Invalid action" }, { status: 400 })
    }

    return NextResponse.json({ 
      success: true, 
      message: `Booking ${action} successful`,
      data: result 
    })
  } catch (error) {
    console.error("Error performing booking action:", error)
    return NextResponse.json({ 
      error: error instanceof Error ? error.message : "Failed to perform action" 
    }, { status: 500 })
  }
}
