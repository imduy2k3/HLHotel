import { NextResponse } from "next/server"
import { HotelDatabase } from "@/lib/database"

export async function GET() {
  try {
    const stats = await HotelDatabase.getCurrentGuestsStats()
    return NextResponse.json({ stats })
  } catch (error) {
    console.error("Error fetching current guests stats:", error)
    return NextResponse.json({ error: "Failed to fetch current guests stats" }, { status: 500 })
  }
}
