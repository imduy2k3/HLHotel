import { NextResponse } from "next/server"
import { HotelDatabase } from "@/lib/database"

export async function POST(request: Request) {
  try {
    const body = await request.json()
    const { firstName, lastName, email, phone, roomType, checkIn, checkOut, adults, children, rooms, specialRequests } =
      body

    // Validate required fields
    if (!firstName || !lastName || !email || !phone || !roomType || !checkIn || !checkOut) {
      return NextResponse.json({ error: "Missing required fields" }, { status: 400 })
    }

    // Calculate booking details
    const checkInDate = new Date(checkIn)
    const checkOutDate = new Date(checkOut)
    const totalNights = Math.ceil((checkOutDate.getTime() - checkInDate.getTime()) / (1000 * 60 * 60 * 24))

    // Get room type details
    const roomTypes = await HotelDatabase.getRoomTypes()
    const selectedRoomType = roomTypes.find((rt: any) => rt.id.toString() === roomType)
    
    console.log('Available room types:', roomTypes)
    console.log('Looking for room type:', roomType)
    console.log('Selected room type:', selectedRoomType)

    if (!selectedRoomType) {
      return NextResponse.json({ error: "Invalid room type" }, { status: 400 })
    }

    // Calculate pricing
    const baseAmount = selectedRoomType.base_price * totalNights * Number.parseInt(rooms)
    const taxAmount = baseAmount * 0.1 // 10% tax
    const totalAmount = baseAmount + taxAmount

    // Create or get customer
    const customerId = await HotelDatabase.createOrGetCustomer({
      firstName,
      lastName,
      email,
      phone,
    })

    // Generate booking reference
    const bookingReference = await HotelDatabase.generateBookingReference()

    // Create booking
    const bookingId = await HotelDatabase.createBooking({
      bookingReference,
      customerId: customerId as number,
      roomTypeId: selectedRoomType.id,
      checkInDate: checkIn,
      checkOutDate: checkOut,
      adults: Number.parseInt(adults),
      children: Number.parseInt(children || "0"),
      roomsCount: Number.parseInt(rooms),
      totalNights,
      baseAmount,
      discountAmount: 0,
      taxAmount,
      totalAmount,
      specialRequests,
      bookingSource: "website",
    })

    return NextResponse.json({
      success: true,
      bookingId,
      bookingReference,
      totalAmount,
    })
  } catch (error) {
    console.error("Error creating booking:", error)
    return NextResponse.json({ error: "Failed to create booking" }, { status: 500 })
  }
}

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url)
    const bookingReference = searchParams.get("reference")

    if (!bookingReference) {
      return NextResponse.json({ error: "Booking reference is required" }, { status: 400 })
    }

    const booking = await HotelDatabase.getBookingDetails(bookingReference)

    if (!booking) {
      return NextResponse.json({ error: "Booking not found" }, { status: 404 })
    }

    return NextResponse.json({ booking })
  } catch (error) {
    console.error("Error fetching booking:", error)
    return NextResponse.json({ error: "Failed to fetch booking" }, { status: 500 })
  }
}
