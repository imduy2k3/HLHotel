import { NextResponse } from "next/server"
import { HotelDatabase } from "@/lib/database"

export async function GET() {
  try {
    const customers = await HotelDatabase.getAllCustomers()
    return NextResponse.json({ customers })
  } catch (error) {
    console.error("Error fetching customers:", error)
    return NextResponse.json({ error: "Failed to fetch customers" }, { status: 500 })
  }
}

export async function PUT(request: Request) {
  try {
    const { customerId, customerData } = await request.json()
    
    if (!customerId || !customerData) {
      return NextResponse.json({ error: "Missing customerId or customerData" }, { status: 400 })
    }

    const updatedCustomer = await HotelDatabase.updateCustomer(customerId, customerData)
    return NextResponse.json({ customer: updatedCustomer })
  } catch (error) {
    console.error("Error updating customer:", error)
    return NextResponse.json({ error: "Failed to update customer" }, { status: 500 })
  }
}