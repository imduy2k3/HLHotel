import { NextResponse } from "next/server"
import { HotelDatabase } from "@/lib/database"

export async function GET() {
  try {
    const currentGuests = await HotelDatabase.getCurrentGuests()
    return NextResponse.json({ currentGuests })
  } catch (error) {
    console.error("Error fetching current guests:", error)
    return NextResponse.json({ error: "Failed to fetch current guests" }, { status: 500 })
  }
}
