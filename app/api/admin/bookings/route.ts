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

export async function PUT(request: Request) {
  try {
    const { bookingId, status } = await request.json()
    
    if (!bookingId || !status) {
      return NextResponse.json({ error: "Missing bookingId or status" }, { status: 400 })
    }

    const updatedBooking = await HotelDatabase.updateBookingStatus(bookingId, status)
    return NextResponse.json({ booking: updatedBooking })
  } catch (error) {
    console.error("Error updating booking status:", error)
    return NextResponse.json({ error: "Failed to update booking status" }, { status: 500 })
  }
}
