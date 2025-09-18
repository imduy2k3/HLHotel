"use client"

import { useState, useEffect, useCallback } from "react"
import { useSearchParams } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Textarea } from "@/components/ui/textarea"
import { Calendar, Users, CreditCard, Check, Gift, Clock } from "lucide-react"
import Image from "next/image"
import Link from "next/link"

interface RoomType {
  id: number
  name: string
  name_en: string
  description?: string
  description_en?: string
  base_price: number
  amenities: string[]
  features: string[]
  images: string[]
  is_active: boolean
}

export default function BookingPage() {
  const searchParams = useSearchParams()
  const [step, setStep] = useState(1)
  const [roomTypes, setRoomTypes] = useState<RoomType[]>([])
  const [loading, setLoading] = useState(true)
  const [submitting, setSubmitting] = useState(false)

  // Get today's date and tomorrow's date
  const today = new Date()
  const tomorrow = new Date(today)
  tomorrow.setDate(tomorrow.getDate() + 1)
  const dayAfterTomorrow = new Date(today)
  dayAfterTomorrow.setDate(dayAfterTomorrow.getDate() + 2)

  const formatDate = (date: Date) => {
    return date.toISOString().split("T")[0]
  }

  const [bookingData, setBookingData] = useState({
    checkIn: formatDate(tomorrow), // Default to tomorrow
    checkOut: formatDate(dayAfterTomorrow), // Default to day after tomorrow
    guests: "2",
    rooms: "1",
<<<<<<< Updated upstream
    roomType: "1",
=======
    roomType: "",
>>>>>>> Stashed changes
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    specialRequests: "",
    paymentMethod: "",
  })

<<<<<<< Updated upstream
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitSuccess, setSubmitSuccess] = useState(false)
  const [bookingReference, setBookingReference] = useState("")
  const [submitError, setSubmitError] = useState("")
  const [roomTypes, setRoomTypes] = useState<Array<{id: string, name: string, price: number, image: string}>>([])
  const [loading, setLoading] = useState(true)

=======
>>>>>>> Stashed changes
  // Fetch room types from API
  useEffect(() => {
    const fetchRoomTypes = async () => {
      try {
<<<<<<< Updated upstream
        const response = await fetch('/api/room-types')
        if (response.ok) {
          const data = await response.json()
          const formattedRoomTypes = data.roomTypes.map((roomType: any) => {
            // Handle different image formats from database
            let imageUrl = "/placeholder.svg" // default fallback
            
            if (roomType.images) {
              if (Array.isArray(roomType.images)) {
                // If images is an array, take the first one
                imageUrl = roomType.images[0]
              } else if (typeof roomType.images === 'string') {
                // If images is a string
                imageUrl = roomType.images
              }
              
              // Normalize image path - ensure it starts with /
              if (imageUrl && !imageUrl.startsWith('http') && !imageUrl.startsWith('/')) {
                imageUrl = '/' + imageUrl.replace(/\\/g, '/')
              }
            }
            
            return {
              id: roomType.id.toString(),
              name: roomType.name,
              price: parseFloat(roomType.base_price),
              image: imageUrl
            }
          })
          setRoomTypes(formattedRoomTypes)
        } else {
          console.error('Failed to fetch room types')
          // Fallback to hardcoded data if API fails
          setRoomTypes([
            { id: "1", name: "Standard Room", price: 1800000 },
            { id: "2", name: "Deluxe Room", price: 2500000 },
            { id: "3", name: "Suite", price: 4200000 },
            { id: "4", name: "Twin Room", price: 2000000 },
            { id: "5", name: "Family Room", price: 3500000 },
          ])
        }
      } catch (error) {
        console.error('Error fetching room types:', error)
        // Fallback to hardcoded data if API fails
        setRoomTypes([
          { id: "1", name: "Standard Room", price: 1800000 },
          { id: "2", name: "Deluxe Room", price: 2500000 },
          { id: "3", name: "Suite", price: 4200000 },
          { id: "4", name: "Twin Room", price: 2000000 },
          { id: "5", name: "Family Room", price: 3500000 },
        ])
=======
        const response = await fetch('/api/rooms')
        const data = await response.json()
        if (data.roomTypes && Array.isArray(data.roomTypes)) {
          setRoomTypes(data.roomTypes.filter((room: RoomType) => room.is_active))
          // Set default room type to first available room
          if (data.roomTypes.length > 0) {
            setBookingData(prev => ({ ...prev, roomType: data.roomTypes[0].id.toString() }))
          }
        }
      } catch (error) {
        console.error('Error fetching room types:', error)
>>>>>>> Stashed changes
      } finally {
        setLoading(false)
      }
    }
<<<<<<< Updated upstream

    fetchRoomTypes()
  }, [])

  // Set room type from URL params after room types are loaded
  useEffect(() => {
    if (!loading && roomTypes.length > 0) {
      const roomTypeParam = searchParams.get("roomType")
      if (roomTypeParam) {
        // Check if the room type exists in the fetched data
        const roomTypeExists = roomTypes.find(rt => rt.id === roomTypeParam)
        if (roomTypeExists) {
          setBookingData((prev) => ({ ...prev, roomType: roomTypeParam }))
        } else {
          // If room type doesn't exist, set to first available room type
          setBookingData((prev) => ({ ...prev, roomType: roomTypes[0].id }))
        }
      } else {
        // If no room type in URL, set to first available room type
        setBookingData((prev) => ({ ...prev, roomType: roomTypes[0].id }))
      }
    }
  }, [loading, roomTypes, searchParams])
=======
    fetchRoomTypes()
  }, [])

  // Set room type from URL params on component mount
  useEffect(() => {
    const roomTypeParam = searchParams.get("roomType")
    if (roomTypeParam && roomTypes.length > 0) {
      // Find room type by name or id
      const foundRoom = roomTypes.find(room => 
        room.name.toLowerCase().includes(roomTypeParam.toLowerCase()) ||
        room.id.toString() === roomTypeParam
      )
      if (foundRoom) {
        setBookingData((prev) => ({ ...prev, roomType: foundRoom.id.toString() }))
      }
    }
  }, [searchParams, roomTypes])
>>>>>>> Stashed changes

  // Function to check if booking is made 30 days in advance
  const isEarlyBooking = useCallback(() => {
    const checkInDate = new Date(bookingData.checkIn)
    const today = new Date()
    const daysDifference = Math.ceil((checkInDate.getTime() - today.getTime()) / (1000 * 60 * 60 * 24))
    return daysDifference >= 30
  }, [bookingData.checkIn])

  const calculateTotal = useCallback(() => {
    const room = roomTypes.find((r) => r.id.toString() === bookingData.roomType)
    if (!room || !bookingData.checkIn || !bookingData.checkOut) {
      return {
        subtotal: 0,
        earlyBookingDiscount: 0,
        stay3get1Discount: 0,
        total: 0,
        nights: 0,
        freeNights: 0,
        appliedDiscounts: [],
      }
    }

    const checkIn = new Date(bookingData.checkIn)
    const checkOut = new Date(bookingData.checkOut)
    const nights = Math.ceil((checkOut.getTime() - checkIn.getTime()) / (1000 * 60 * 60 * 24))
    const rooms = Number.parseInt(bookingData.rooms)

    const subtotal = room.base_price * nights * rooms
    let appliedDiscounts = []

    // Early booking discount (20% if booked 30 days in advance)
    const checkInDate = new Date(bookingData.checkIn)
    const today = new Date()
    const daysDifference = Math.ceil((checkInDate.getTime() - today.getTime()) / (1000 * 60 * 60 * 24))
    const isEarlyBooking = daysDifference >= 30

    let earlyBookingDiscount = 0
    if (isEarlyBooking) {
      earlyBookingDiscount = subtotal * 0.2
      appliedDiscounts.push("Ưu đãi đặt sớm - Giảm 20%")
    }

    // Stay 3 get 1 discount
    let stay3get1Discount = 0
    let freeNights = 0
    if (nights >= 3) {
      freeNights = Math.floor(nights / 4) // Every 4 nights (3 paid + 1 free), we get 1 free night
      stay3get1Discount = freeNights * room.base_price * rooms
      if (freeNights > 0) {
        appliedDiscounts.push(`Ở 3 đêm tặng 1 - Miễn phí ${freeNights} đêm`)
      }
    }

    // Apply the higher discount (not both)
    let totalDiscount = 0
    if (earlyBookingDiscount > stay3get1Discount) {
      totalDiscount = earlyBookingDiscount
      stay3get1Discount = 0
      freeNights = 0
      appliedDiscounts = ["Ưu đãi đặt sớm - Giảm 20%"]
    } else if (stay3get1Discount > 0) {
      totalDiscount = stay3get1Discount
      earlyBookingDiscount = 0
      appliedDiscounts = [`Ở 3 đêm tặng 1 - Miễn phí ${freeNights} đêm`]
    }

    return {
      subtotal,
      earlyBookingDiscount,
      stay3get1Discount,
      total: subtotal - totalDiscount,
      nights,
      freeNights,
      appliedDiscounts,
    }
  }, [bookingData.roomType, bookingData.checkIn, bookingData.checkOut, bookingData.rooms])

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat("vi-VN").format(price)
  }

  const handleNext = () => {
    if (step < 3) setStep(step + 1)
  }

  const handlePrevious = () => {
    if (step > 1) setStep(step - 1)
  }

  const handleSubmit = async () => {
<<<<<<< Updated upstream
    setIsSubmitting(true)
    setSubmitError("")
    
    try {
      const response = await fetch('/api/bookings', {
=======
    if (submitting) return // Prevent double submission
    
    try {
      setSubmitting(true)
      
      // Calculate totals for submission
      const totals = calculateTotal()
      const selectedRoomType = roomTypes.find((r) => r.id.toString() === bookingData.roomType)
      
      if (!selectedRoomType) {
        alert("Vui lòng chọn loại phòng")
        return
      }

      // Prepare booking data
      const bookingDataToSubmit = {
        firstName: bookingData.firstName,
        lastName: bookingData.lastName,
        email: bookingData.email,
        phone: bookingData.phone,
        roomType: bookingData.roomType,
        checkIn: bookingData.checkIn,
        checkOut: bookingData.checkOut,
        adults: bookingData.guests,
        children: "0", // Default to 0 for now
        rooms: bookingData.rooms,
        specialRequests: bookingData.specialRequests,
        paymentMethod: bookingData.paymentMethod,
        totalAmount: totals.total,
        discountAmount: totals.earlyBookingDiscount + totals.stay3get1Discount
      }

      // Submit booking to API
      const response = await fetch('/api/booking', {
>>>>>>> Stashed changes
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
<<<<<<< Updated upstream
        body: JSON.stringify({
          firstName: bookingData.firstName,
          lastName: bookingData.lastName,
          email: bookingData.email,
          phone: bookingData.phone,
          roomType: bookingData.roomType,
          checkIn: bookingData.checkIn,
          checkOut: bookingData.checkOut,
          adults: bookingData.guests,
          children: "0",
          rooms: bookingData.rooms,
          specialRequests: bookingData.specialRequests,
        }),
=======
        body: JSON.stringify(bookingDataToSubmit),
>>>>>>> Stashed changes
      })

      const result = await response.json()

<<<<<<< Updated upstream
      if (!response.ok) {
        throw new Error(result.error || 'Failed to create booking')
      }

      setBookingReference(result.bookingReference)
      setSubmitSuccess(true)
    } catch (error) {
      console.error('Booking submission error:', error)
      setSubmitError(error instanceof Error ? error.message : 'Có lỗi xảy ra khi đặt phòng. Vui lòng thử lại.')
    } finally {
      setIsSubmitting(false)
=======
      if (response.ok && result.success) {
        // Show success message with booking reference
        alert(`Đặt phòng thành công!\nMã đặt phòng: ${result.bookingReference}\nTổng tiền: ${result.totalAmount.toLocaleString()} VNĐ\nChúng tôi sẽ liên hệ với bạn sớm nhất.`)
        
        // Reset form or redirect
        window.location.href = '/'
      } else {
        alert(`Lỗi đặt phòng: ${result.error || 'Có lỗi xảy ra, vui lòng thử lại'}`)
      }
    } catch (error) {
      console.error('Error submitting booking:', error)
      alert('Có lỗi xảy ra khi đặt phòng. Vui lòng thử lại sau.')
    } finally {
      setSubmitting(false)
>>>>>>> Stashed changes
    }
  }

  // Validate and update check-in date
  const handleCheckInChange = useCallback((value: string) => {
    const selectedDate = new Date(value)
    const today = new Date()
    today.setHours(0, 0, 0, 0)

    let validCheckIn = value
    if (selectedDate <= today) {
      // If selected date is today or before, set to tomorrow
      const tomorrow = new Date(today)
      tomorrow.setDate(tomorrow.getDate() + 1)
      validCheckIn = formatDate(tomorrow)
    }

    setBookingData((prev) => {
      const checkInDate = new Date(validCheckIn)
      const checkOutDate = new Date(prev.checkOut)

      let validCheckOut = prev.checkOut
      // If check-out is not after check-in, set it to the day after check-in
      if (checkOutDate <= checkInDate) {
        const nextDay = new Date(checkInDate)
        nextDay.setDate(nextDay.getDate() + 1)
        validCheckOut = formatDate(nextDay)
      }

      return {
        ...prev,
        checkIn: validCheckIn,
        checkOut: validCheckOut,
      }
    })
  }, [])

  // Validate and update check-out date
  const handleCheckOutChange = useCallback((value: string) => {
    setBookingData((prev) => {
      const selectedDate = new Date(value)
      const checkInDate = new Date(prev.checkIn)

      let validCheckOut = value
      if (selectedDate <= checkInDate) {
        // If selected date is same or before check-in, set to day after check-in
        const nextDay = new Date(checkInDate)
        nextDay.setDate(nextDay.getDate() + 1)
        validCheckOut = formatDate(nextDay)
      }

      return { ...prev, checkOut: validCheckOut }
    })
  }, [])

  // Get minimum date for check-in (tomorrow)
  const getMinCheckInDate = useCallback(() => {
    const tomorrow = new Date()
    tomorrow.setDate(tomorrow.getDate() + 1)
    return formatDate(tomorrow)
  }, [])

  // Get minimum date for check-out (day after check-in)
  const getMinCheckOutDate = useCallback(() => {
    const checkInDate = new Date(bookingData.checkIn)
    const dayAfter = new Date(checkInDate)
    dayAfter.setDate(dayAfter.getDate() + 1)
    return formatDate(dayAfter)
  }, [bookingData.checkIn])

  const handleInputChange = useCallback((field: string, value: string) => {
    setBookingData((prev) => ({ ...prev, [field]: value }))
  }, [])

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-yellow-50 to-yellow-100 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-yellow-600 mx-auto mb-4"></div>
          <p className="text-gray-600">Đang tải thông tin phòng...</p>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-white">
      {/* Geometric Background Pattern */}
      <div className="fixed inset-0 z-0 opacity-5 pointer-events-none">
        <div className="absolute top-20 left-10 w-20 h-20 bg-yellow-400 rounded-full"></div>
        <div className="absolute top-40 right-20 w-16 h-16 bg-yellow-600 transform rotate-45"></div>
        <div className="absolute top-60 left-1/4 w-12 h-12 bg-yellow-500 rounded-full"></div>
        <div className="absolute top-80 right-1/3 w-24 h-24 bg-yellow-400 transform rotate-12"></div>
        <div className="absolute top-96 left-1/2 w-8 h-8 bg-yellow-600 rounded-full"></div>
        <div className="absolute top-32 right-1/4 w-14 h-14 bg-yellow-500 transform rotate-45"></div>
        <div className="absolute top-72 left-1/3 w-18 h-18 bg-yellow-400 rounded-full"></div>
        <div className="absolute top-48 right-10 w-10 h-10 bg-yellow-600 transform rotate-12"></div>
      </div>

      {/* Navigation */}
      <nav className="bg-white/95 backdrop-blur-sm fixed w-full z-50 border-b border-yellow-500/20 shadow-lg">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <Image src="/logo.png" alt="Hoa Lu City Hotel" width={50} height={50} />
              <span className="text-black font-bold text-xl font-display">HOA LU CITY HOTEL</span>
            </div>
            <div className="hidden md:flex items-center space-x-8">
              <Link href="/" className="text-gray-700 hover:text-yellow-600 transition-colors font-medium">
                Trang chủ
              </Link>
              <Link href="/about" className="text-gray-700 hover:text-yellow-600 transition-colors font-medium">
                Giới thiệu
              </Link>
              <Link href="/rooms" className="text-gray-700 hover:text-yellow-600 transition-colors font-medium">
                Phòng
              </Link>
              <Link href="/booking" className="text-yellow-600 hover:text-yellow-700 transition-colors font-medium">
                Đặt phòng
              </Link>
              <Link href="/contact" className="text-gray-700 hover:text-yellow-600 transition-colors font-medium">
                Liên hệ
              </Link>
            </div>
            <Button 
              className="bg-gradient-to-r from-yellow-400 to-yellow-600 text-black hover:from-yellow-500 hover:to-yellow-700 font-semibold rounded-full px-6 py-2"
              asChild
            >
              <Link href="/booking">ĐẶT PHÒNG NGAY</Link>
            </Button>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="pt-24 pb-12 bg-gradient-to-r from-black to-gray-900">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-5xl font-bold text-white mb-6 font-display">
            Đặt{" "}
            <span className="bg-gradient-to-r from-yellow-400 to-yellow-600 bg-clip-text text-transparent">Phòng</span>
          </h1>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">Hoàn tất đặt phòng chỉ trong vài bước đơn giản</p>
        </div>
      </section>

      {/* Progress Steps */}
      <section className="py-8 bg-gradient-to-br from-yellow-50 to-yellow-100">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-center space-x-8">
            {[
              { number: 1, title: "Chọn phòng", icon: Calendar },
              { number: 2, title: "Thông tin", icon: Users },
              { number: 3, title: "Thanh toán", icon: CreditCard },
            ].map((stepItem, index) => (
              <div key={index} className="flex items-center">
                <div
                  className={`flex items-center space-x-3 ${step >= stepItem.number ? "text-yellow-600" : "text-gray-400"}`}
                >
                  <div
                    className={`w-12 h-12 rounded-full flex items-center justify-center shadow-lg ${
                      step >= stepItem.number
                        ? "bg-gradient-to-r from-yellow-400 to-yellow-600 text-black"
                        : "bg-white text-gray-600 border-2 border-gray-300"
                    }`}
                  >
                    {step > stepItem.number ? <Check className="w-6 h-6" /> : <stepItem.icon className="w-6 h-6" />}
                  </div>
                  <span className="font-semibold text-lg">{stepItem.title}</span>
                </div>
                {index < 2 && (
                  <div className={`w-20 h-1 mx-6 rounded-full ${step > stepItem.number ? "bg-yellow-400" : "bg-gray-300"}`}></div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Booking Form */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4 max-w-6xl">
          <div className="grid lg:grid-cols-3 gap-8">
            {/* Main Form */}
            <div className="lg:col-span-2">
              <Card className="border-0 shadow-2xl rounded-3xl overflow-hidden">
                <CardHeader className="bg-gradient-to-r from-yellow-50 to-yellow-100 p-8">
                  <CardTitle className="text-3xl text-black font-display text-center">
                    {step === 1 && "Chọn phòng và ngày"}
                    {step === 2 && "Thông tin khách hàng"}
                    {step === 3 && "Xác nhận và thanh toán"}
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-8 p-8">
                  {step === 1 && (
                    <>
                      <div className="grid md:grid-cols-2 gap-6">
                        <div>
                          <Label htmlFor="checkIn" className="text-lg font-semibold text-black">Ngày nhận phòng</Label>
                          <Input
                            id="checkIn"
                            type="date"
                            value={bookingData.checkIn}
                            min={getMinCheckInDate()}
                            onChange={(e) => handleCheckInChange(e.target.value)}
                            className="mt-2 h-12 text-lg border-2 border-gray-300 focus:border-yellow-500 rounded-xl"
                          />
                          <p className="text-sm text-gray-600 mt-2">Ngày nhận phòng phải từ ngày mai trở đi</p>
                        </div>
                        <div>
                          <Label htmlFor="checkOut" className="text-lg font-semibold text-black">Ngày trả phòng</Label>
                          <Input
                            id="checkOut"
                            type="date"
                            value={bookingData.checkOut}
                            min={getMinCheckOutDate()}
                            onChange={(e) => handleCheckOutChange(e.target.value)}
                            className="mt-2 h-12 text-lg border-2 border-gray-300 focus:border-yellow-500 rounded-xl"
                          />
                          <p className="text-sm text-gray-600 mt-2">Ngày trả phòng phải sau ngày nhận phòng</p>
                        </div>
                      </div>
                      <div className="grid md:grid-cols-2 gap-6">
                        <div>
                          <Label htmlFor="guests" className="text-lg font-semibold text-black">Số khách</Label>
                          <Select
                            value={bookingData.guests}
                            onValueChange={(value) => handleInputChange("guests", value)}
                          >
                            <SelectTrigger className="mt-2 h-12 text-lg border-2 border-gray-300 focus:border-yellow-500 rounded-xl">
                              <SelectValue />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value="1">1 khách</SelectItem>
                              <SelectItem value="2">2 khách</SelectItem>
                              <SelectItem value="3">3 khách</SelectItem>
                              <SelectItem value="4">4 khách</SelectItem>
                              <SelectItem value="5">5+ khách</SelectItem>
                            </SelectContent>
                          </Select>
                        </div>
                        <div>
                          <Label htmlFor="rooms" className="text-lg font-semibold text-black">Số phòng</Label>
                          <Select
                            value={bookingData.rooms}
                            onValueChange={(value) => handleInputChange("rooms", value)}
                          >
                            <SelectTrigger className="mt-2 h-12 text-lg border-2 border-gray-300 focus:border-yellow-500 rounded-xl">
                              <SelectValue />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value="1">1 phòng</SelectItem>
                              <SelectItem value="2">2 phòng</SelectItem>
                              <SelectItem value="3">3 phòng</SelectItem>
                              <SelectItem value="4">4+ phòng</SelectItem>
                            </SelectContent>
                          </Select>
                        </div>
                      </div>
                      <div>
<<<<<<< Updated upstream
                        <Label htmlFor="roomType">Loại phòng</Label>
                        {loading ? (
                          <div className="mt-1 p-3 border rounded-md bg-gray-50 text-center text-gray-500">
                            Đang tải danh sách phòng...
                          </div>
                        ) : (
                          <Select
                            value={bookingData.roomType}
                            onValueChange={(value) => handleInputChange("roomType", value)}
                          >
                            <SelectTrigger className="mt-1">
                              <SelectValue placeholder="Chọn loại phòng" />
                            </SelectTrigger>
                            <SelectContent>
                              {roomTypes.map((room) => (
                                <SelectItem key={room.id} value={room.id}>
                                  {room.name} - {formatPrice(room.price)} VNĐ/đêm
                                </SelectItem>
                              ))}
                            </SelectContent>
                          </Select>
                        )}
                        {searchParams.get("roomType") && !loading && (
                          <p className="text-xs text-blue-600 mt-1">
=======
                        <Label htmlFor="roomType" className="text-lg font-semibold text-black">Loại phòng</Label>
                        <Select
                          value={bookingData.roomType}
                          onValueChange={(value) => handleInputChange("roomType", value)}
                        >
                          <SelectTrigger className="mt-2 h-12 text-lg border-2 border-gray-300 focus:border-yellow-500 rounded-xl">
                            <SelectValue placeholder="Chọn loại phòng" />
                          </SelectTrigger>
                          <SelectContent>
                            {roomTypes.map((room) => (
                              <SelectItem key={room.id} value={room.id.toString()}>
                                {room.name} - {formatPrice(room.base_price)} VNĐ/đêm
                              </SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                        {searchParams.get("roomType") && (
                          <p className="text-sm text-blue-600 mt-2">
>>>>>>> Stashed changes
                            💡 Loại phòng được chọn từ trang chủ, bạn có thể thay đổi tùy ý
                          </p>
                        )}
                      </div>

                      {/* Auto-applied Discounts Display */}
                      {(() => {
                        const totals = calculateTotal()
                        if (totals.appliedDiscounts.length > 0) {
                          return (
                            <div className="bg-gradient-to-r from-green-50 to-green-100 border-2 border-green-200 rounded-2xl p-6">
                              <div className="flex items-center space-x-3 mb-4">
                                <div className="w-10 h-10 bg-green-500 rounded-full flex items-center justify-center">
                                  <Gift className="w-6 h-6 text-white" />
                                </div>
                                <h4 className="font-bold text-green-800 text-xl">Ưu đãi được áp dụng tự động</h4>
                              </div>
                              {totals.appliedDiscounts.map((discount, index) => (
                                <div key={index} className="flex items-center space-x-3 text-green-700 mb-2">
                                  <Check className="w-5 h-5 text-green-600" />
                                  <span className="font-semibold">{discount}</span>
                                </div>
                              ))}
                              {isEarlyBooking() && (
                                <div className="flex items-center space-x-3 text-green-600 mt-3 p-3 bg-green-50 rounded-xl">
                                  <Clock className="w-4 h-4" />
                                  <span className="font-medium">Đặt trước 30 ngày - Tiết kiệm 20%</span>
                                </div>
                              )}
                              {totals.freeNights > 0 && (
                                <div className="flex items-center space-x-3 text-green-600 mt-3 p-3 bg-green-50 rounded-xl">
                                  <Gift className="w-4 h-4" />
                                  <span className="font-medium">Miễn phí {totals.freeNights} đêm cho lưu trú dài ngày</span>
                                </div>
                              )}
                            </div>
                          )
                        }
                        return null
                      })()}
                    </>
                  )}

                  {step === 2 && (
                    <>
                      <div className="grid md:grid-cols-2 gap-6">
                        <div>
                          <Label htmlFor="firstName" className="text-lg font-semibold text-black">Họ</Label>
                          <Input
                            id="firstName"
                            value={bookingData.firstName}
                            onChange={(e) => handleInputChange("firstName", e.target.value)}
                            className="mt-2 h-12 text-lg border-2 border-gray-300 focus:border-yellow-500 rounded-xl"
                            placeholder="Nhập họ"
                          />
                        </div>
                        <div>
                          <Label htmlFor="lastName" className="text-lg font-semibold text-black">Tên</Label>
                          <Input
                            id="lastName"
                            value={bookingData.lastName}
                            onChange={(e) => handleInputChange("lastName", e.target.value)}
                            className="mt-2 h-12 text-lg border-2 border-gray-300 focus:border-yellow-500 rounded-xl"
                            placeholder="Nhập tên"
                          />
                        </div>
                      </div>
                      <div>
                        <Label htmlFor="email" className="text-lg font-semibold text-black">Email</Label>
                        <Input
                          id="email"
                          type="email"
                          value={bookingData.email}
                          onChange={(e) => handleInputChange("email", e.target.value)}
                          className="mt-2 h-12 text-lg border-2 border-gray-300 focus:border-yellow-500 rounded-xl"
                          placeholder="email@example.com"
                        />
                      </div>
                      <div>
                        <Label htmlFor="phone" className="text-lg font-semibold text-black">Số điện thoại</Label>
                        <Input
                          id="phone"
                          value={bookingData.phone}
                          onChange={(e) => handleInputChange("phone", e.target.value)}
                          className="mt-2 h-12 text-lg border-2 border-gray-300 focus:border-yellow-500 rounded-xl"
                          placeholder="0123 456 789"
                        />
                      </div>
                      <div>
                        <Label htmlFor="specialRequests" className="text-lg font-semibold text-black">Yêu cầu đặc biệt</Label>
                        <Textarea
                          id="specialRequests"
                          value={bookingData.specialRequests}
                          onChange={(e) => handleInputChange("specialRequests", e.target.value)}
                          className="mt-2 text-lg border-2 border-gray-300 focus:border-yellow-500 rounded-xl"
                          placeholder="Ví dụ: Phòng tầng cao, giường đôi..."
                          rows={4}
                        />
                      </div>
                    </>
                  )}

                  {step === 3 && (
                    <>
                      <div className="bg-gradient-to-r from-gray-50 to-gray-100 p-8 rounded-2xl border-2 border-gray-200">
                        <h3 className="font-bold text-black mb-6 text-2xl">Thông tin đặt phòng</h3>
                        <div className="space-y-4 text-lg">
                          <div className="flex justify-between items-center py-3 border-b border-gray-300">
                            <span className="font-semibold text-gray-700">Khách hàng:</span>
                            <span className="font-bold text-black">
                              {bookingData.firstName} {bookingData.lastName}
                            </span>
                          </div>
                          <div className="flex justify-between items-center py-3 border-b border-gray-300">
                            <span className="font-semibold text-gray-700">Email:</span>
                            <span className="font-medium text-black">{bookingData.email}</span>
                          </div>
                          <div className="flex justify-between items-center py-3 border-b border-gray-300">
                            <span className="font-semibold text-gray-700">Điện thoại:</span>
                            <span className="font-medium text-black">{bookingData.phone}</span>
                          </div>
                          <div className="flex justify-between items-center py-3 border-b border-gray-300">
                            <span className="font-semibold text-gray-700">Ngày nhận phòng:</span>
                            <span className="font-medium text-black">{bookingData.checkIn}</span>
                          </div>
                          <div className="flex justify-between items-center py-3 border-b border-gray-300">
                            <span className="font-semibold text-gray-700">Ngày trả phòng:</span>
                            <span className="font-medium text-black">{bookingData.checkOut}</span>
                          </div>
                          <div className="flex justify-between items-center py-3">
                            <span className="font-semibold text-gray-700">Loại phòng:</span>
                            <span className="font-medium text-black">{roomTypes.find((r) => r.id.toString() === bookingData.roomType)?.name}</span>
                          </div>
                        </div>
                      </div>
                      <div>
                        <Label htmlFor="paymentMethod" className="text-lg font-semibold text-black">Phương thức thanh toán</Label>
                        <Select
                          value={bookingData.paymentMethod}
                          onValueChange={(value) => handleInputChange("paymentMethod", value)}
                        >
                          <SelectTrigger className="mt-2 h-12 text-lg border-2 border-gray-300 focus:border-yellow-500 rounded-xl">
                            <SelectValue placeholder="Chọn phương thức thanh toán" />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="credit">Thẻ tín dụng</SelectItem>
                            <SelectItem value="debit">Thẻ ghi nợ</SelectItem>
                            <SelectItem value="bank">Chuyển khoản ngân hàng</SelectItem>
                            <SelectItem value="cash">Thanh toán tại khách sạn</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                    </>
                  )}

<<<<<<< Updated upstream
                  {/* Success Message */}
                  {submitSuccess && (
                    <div className="bg-green-50 border border-green-200 rounded-lg p-6 mb-6">
                      <div className="flex items-center space-x-3">
                        <Check className="w-8 h-8 text-green-600" />
                        <div>
                          <h3 className="text-lg font-semibold text-green-800">Đặt phòng thành công!</h3>
                          <p className="text-green-700 mt-1">
                            Mã đặt phòng của bạn: <span className="font-bold">{bookingReference}</span>
                          </p>
                          <p className="text-green-600 text-sm mt-2">
                            Chúng tôi sẽ gửi email xác nhận đến {bookingData.email} trong vài phút tới.
                          </p>
                        </div>
                      </div>
                    </div>
                  )}

                  {/* Error Message */}
                  {submitError && (
                    <div className="bg-red-50 border border-red-200 rounded-lg p-6 mb-6">
                      <div className="flex items-center space-x-3">
                        <div className="w-8 h-8 bg-red-100 rounded-full flex items-center justify-center">
                          <span className="text-red-600 font-bold">!</span>
                        </div>
                        <div>
                          <h3 className="text-lg font-semibold text-red-800">Có lỗi xảy ra</h3>
                          <p className="text-red-700 mt-1">{submitError}</p>
                        </div>
                      </div>
                    </div>
                  )}

                  <div className="flex justify-between pt-6">
                    {step > 1 && !submitSuccess && (
                      <Button variant="outline" onClick={handlePrevious}>
=======
                  <div className="flex justify-between pt-8">
                    {step > 1 && (
                      <Button 
                        variant="outline" 
                        onClick={handlePrevious}
                        className="h-12 px-8 text-lg border-2 border-gray-300 hover:border-yellow-500 rounded-xl"
                      >
>>>>>>> Stashed changes
                        Quay lại
                      </Button>
                    )}
                    <div className="ml-auto">
                      {submitSuccess ? (
                        <Button
                          onClick={() => window.location.href = '/'}
                          className="bg-gradient-to-r from-yellow-400 to-yellow-600 text-black hover:from-yellow-500 hover:to-yellow-700"
                        >
                          Về trang chủ
                        </Button>
                      ) : step < 3 ? (
                        <Button
                          onClick={handleNext}
                          className="bg-gradient-to-r from-yellow-400 to-yellow-600 text-black hover:from-yellow-500 hover:to-yellow-700 h-12 px-8 text-lg font-semibold rounded-xl shadow-lg"
                          disabled={
                            (step === 1 && (!bookingData.checkIn || !bookingData.checkOut || !bookingData.roomType)) ||
                            (step === 2 &&
                              (!bookingData.firstName ||
                                !bookingData.lastName ||
                                !bookingData.email ||
                                !bookingData.phone))
                          }
                        >
                          Tiếp tục
                        </Button>
                      ) : (
                        <Button
                          onClick={handleSubmit}
<<<<<<< Updated upstream
                          className="bg-gradient-to-r from-yellow-400 to-yellow-600 text-black hover:from-yellow-500 hover:to-yellow-700"
                          disabled={!bookingData.paymentMethod || isSubmitting}
                        >
                          {isSubmitting ? "Đang xử lý..." : "Xác nhận đặt phòng"}
=======
                          className="bg-gradient-to-r from-yellow-400 to-yellow-600 text-black hover:from-yellow-500 hover:to-yellow-700 h-12 px-8 text-lg font-semibold rounded-xl shadow-lg"
                          disabled={!bookingData.paymentMethod || submitting}
                        >
                          {submitting ? (
                            <div className="flex items-center space-x-2">
                              <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-black"></div>
                              <span>Đang xử lý...</span>
                            </div>
                          ) : (
                            "Xác nhận đặt phòng"
                          )}
>>>>>>> Stashed changes
                        </Button>
                      )}
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Booking Summary */}
            <div className="lg:col-span-1">
              <Card className="border-0 shadow-2xl rounded-3xl overflow-hidden sticky top-24">
                <CardHeader className="bg-gradient-to-r from-yellow-50 to-yellow-100 p-6">
                  <CardTitle className="text-2xl text-black font-display text-center">Tóm tắt đặt phòng</CardTitle>
                </CardHeader>
                <CardContent className="space-y-6 p-6">
                  {bookingData.roomType && (
                    <>
                      <div className="flex justify-between items-center py-3 border-b border-gray-200">
                        <span className="text-gray-700 font-medium">Loại phòng:</span>
                        <span className="font-bold text-black">
                          {roomTypes.find((r) => r.id.toString() === bookingData.roomType)?.name}
                        </span>
                      </div>
                      <div className="flex justify-between items-center py-3 border-b border-gray-200">
                        <span className="text-gray-700 font-medium">Giá/đêm:</span>
                        <span className="font-bold text-yellow-600">
                          {formatPrice(roomTypes.find((r) => r.id.toString() === bookingData.roomType)?.base_price || 0)} VNĐ
                        </span>
                      </div>
                    </>
                  )}

                  {(() => {
                    const totals = calculateTotal()
                    return (
                      <>
                        <div className="flex justify-between items-center py-3 border-b border-gray-200">
                          <span className="text-gray-700 font-medium">Số đêm:</span>
                          <span className="font-bold text-black">{totals.nights} đêm</span>
                        </div>

                        <div className="flex justify-between items-center py-3 border-b border-gray-200">
                          <span className="text-gray-700 font-medium">Số phòng:</span>
                          <span className="font-bold text-black">{bookingData.rooms}</span>
                        </div>

                        <div className="flex justify-between items-center py-3 border-b border-gray-200">
                          <span className="text-gray-700 font-medium">Số khách:</span>
                          <span className="font-bold text-black">{bookingData.guests}</span>
                        </div>

                        <div className="flex justify-between items-center py-3 border-b border-gray-200">
                          <span className="text-gray-700 font-medium">Tạm tính:</span>
                          <span className="font-bold text-black">{formatPrice(totals.subtotal)} VNĐ</span>
                        </div>

                        {totals.freeNights > 0 && (
                          <div className="flex justify-between items-center text-green-600 py-3 border-b border-gray-200">
                            <span className="font-medium">Miễn phí {totals.freeNights} đêm:</span>
                            <span className="font-bold">-{formatPrice(totals.stay3get1Discount)} VNĐ</span>
                          </div>
                        )}

                        {totals.earlyBookingDiscount > 0 && (
                          <div className="flex justify-between items-center text-green-600 py-3 border-b border-gray-200">
                            <span className="font-medium">Giảm giá đặt sớm (20%):</span>
                            <span className="font-bold">-{formatPrice(totals.earlyBookingDiscount)} VNĐ</span>
                          </div>
                        )}

                        <hr className="my-6 border-gray-300" />

                        <div className="flex justify-between items-center text-2xl font-bold bg-gradient-to-r from-yellow-50 to-yellow-100 p-4 rounded-xl">
                          <span className="text-black">Tổng cộng:</span>
                          <span className="text-yellow-600">{formatPrice(totals.total)} VNĐ</span>
                        </div>
                      </>
                    )
                  })()}

                  <div className="bg-gradient-to-r from-yellow-50 to-yellow-100 p-6 rounded-2xl mt-6 border-2 border-yellow-200">
                    <div className="flex items-center space-x-3 mb-3">
                      <div className="w-8 h-8 bg-yellow-500 rounded-full flex items-center justify-center">
                        <Gift className="w-5 h-5 text-white" />
                      </div>
                      <h4 className="font-bold text-yellow-800 text-lg">Ưu đãi đặc biệt</h4>
                    </div>
                    <p className="text-yellow-800 font-medium">
                      Miễn phí bữa sáng cho đặt phòng trực tiếp!
                    </p>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-black text-white py-16 relative z-10 pointer-events-auto">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-4 gap-8">
            <div>
              <div className="flex items-center space-x-2 mb-6">
                <Image src="/logo.png" alt="Hoa Lu City Hotel" width={40} height={40} />
                <span className="text-yellow-400 font-bold font-display text-lg">HOA LU CITY HOTEL</span>
              </div>
              <p className="text-gray-400 text-sm leading-relaxed mb-6">
                Khách sạn 5 sao hàng đầu tại trung tâm thành phố với dịch vụ đẳng cấp quốc tế.
              </p>
              <div className="flex space-x-4">
                <div className="w-10 h-10 bg-yellow-400 rounded-full flex items-center justify-center">
                  <span className="text-black font-bold text-sm">f</span>
                </div>
                <div className="w-10 h-10 bg-yellow-400 rounded-full flex items-center justify-center">
                  <span className="text-black font-bold text-sm">t</span>
                </div>
                <div className="w-10 h-10 bg-yellow-400 rounded-full flex items-center justify-center">
                  <span className="text-black font-bold text-sm">in</span>
                </div>
              </div>
            </div>
            <div>
              <h4 className="font-semibold mb-6 text-yellow-400 font-display text-lg">Liên kết nhanh</h4>
              <ul className="space-y-3 text-sm">
                <li>
                  <Link href="/" className="text-gray-400 hover:text-yellow-400 transition-colors">
                    Trang chủ
                  </Link>
                </li>
                <li>
                  <Link href="/about" className="text-gray-400 hover:text-yellow-400 transition-colors">
                    Giới thiệu
                  </Link>
                </li>
                <li>
                  <Link href="/rooms" className="text-gray-400 hover:text-yellow-400 transition-colors">
                    Phòng
                  </Link>
                </li>
                <li>
                  <Link href="/booking" className="text-gray-400 hover:text-yellow-400 transition-colors">
                    Đặt phòng
                  </Link>
                </li>
                <li>
                  <Link href="/contact" className="text-gray-400 hover:text-yellow-400 transition-colors">
                    Liên hệ
                  </Link>
                </li>
                <li>
                  <Link href="/admin/login" className="text-gray-400 hover:text-yellow-400 transition-colors">
                    Quản lý
                  </Link>
                </li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-6 text-yellow-400 font-display text-lg">Dịch vụ</h4>
              <ul className="space-y-3 text-sm text-gray-400">
                <li>Nhà hàng cao cấp</li>
                <li>Spa & Wellness</li>
                <li>Hội nghị & Sự kiện</li>
                <li>Dịch vụ concierge</li>
                <li>Fitness Center</li>
                <li>Swimming Pool</li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-6 text-yellow-400 font-display text-lg">Liên hệ</h4>
              <div className="space-y-3 text-sm text-gray-400">
                <p>255 Lê Thái Tổ, Ninh Bình, Việt Nam</p>
                <p>Tel: (028) 1234 5678</p>
                <p>Email: info@hoalucityhotel.com</p>
                <p>Hotline: 1900 1234</p>
              </div>
            </div>
          </div>
          <div className="border-t border-gray-800 mt-12 pt-8 text-center text-sm text-gray-400">
            <p>&copy; 2024 Hoa Lu City Hotel. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  )
}
