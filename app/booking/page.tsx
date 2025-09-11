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

export default function BookingPage() {
  const searchParams = useSearchParams()
  const [step, setStep] = useState(1)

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
    roomType: "1",
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    specialRequests: "",
    paymentMethod: "",
  })

  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitSuccess, setSubmitSuccess] = useState(false)
  const [bookingReference, setBookingReference] = useState("")
  const [submitError, setSubmitError] = useState("")
  const [roomTypes, setRoomTypes] = useState<Array<{id: string, name: string, price: number, image: string}>>([])
  const [loading, setLoading] = useState(true)

  // Fetch room types from API
  useEffect(() => {
    const fetchRoomTypes = async () => {
      try {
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
      } finally {
        setLoading(false)
      }
    }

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

  // Function to check if booking is made 30 days in advance
  const isEarlyBooking = useCallback(() => {
    const checkInDate = new Date(bookingData.checkIn)
    const today = new Date()
    const daysDifference = Math.ceil((checkInDate.getTime() - today.getTime()) / (1000 * 60 * 60 * 24))
    return daysDifference >= 30
  }, [bookingData.checkIn])

  const calculateTotal = useCallback(() => {
    const room = roomTypes.find((r) => r.id === bookingData.roomType)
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

    const subtotal = room.price * nights * rooms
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
      stay3get1Discount = freeNights * room.price * rooms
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
    setIsSubmitting(true)
    setSubmitError("")
    
    try {
      const response = await fetch('/api/bookings', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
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
      })

      const result = await response.json()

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

  return (
    <div className="min-h-screen bg-white">
      {/* Navigation */}
      <nav className="bg-black/95 backdrop-blur-sm fixed w-full z-50 border-b border-yellow-500/20">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <Image src="/logo.png" alt="Hoa Lu City Hotel" width={60} height={60} />
              <span className="text-yellow-400 font-bold text-xl">HOA LU CITY HOTEL</span>
            </div>
            <div className="hidden md:flex items-center space-x-8">
              <Link href="/" className="text-white hover:text-yellow-400 transition-colors">
                Trang chủ
              </Link>
              <Link href="/about" className="text-white hover:text-yellow-400 transition-colors">
                Giới thiệu
              </Link>
              <Link href="/rooms" className="text-white hover:text-yellow-400 transition-colors">
                Phòng
              </Link>
              <Link href="/booking" className="text-yellow-400 hover:text-yellow-300 transition-colors">
                Đặt phòng
              </Link>
              <Link href="/contact" className="text-white hover:text-yellow-400 transition-colors">
                Liên hệ
              </Link>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="pt-24 pb-12 bg-gradient-to-r from-black to-gray-900">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-5xl font-bold text-white mb-6">
            Đặt{" "}
            <span className="bg-gradient-to-r from-yellow-400 to-yellow-600 bg-clip-text text-transparent">Phòng</span>
          </h1>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">Hoàn tất đặt phòng chỉ trong vài bước đơn giản</p>
        </div>
      </section>

      {/* Progress Steps */}
      <section className="py-8 bg-gray-50">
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
                    className={`w-10 h-10 rounded-full flex items-center justify-center ${
                      step >= stepItem.number
                        ? "bg-gradient-to-r from-yellow-400 to-yellow-600 text-black"
                        : "bg-gray-300 text-gray-600"
                    }`}
                  >
                    {step > stepItem.number ? <Check className="w-5 h-5" /> : <stepItem.icon className="w-5 h-5" />}
                  </div>
                  <span className="font-semibold">{stepItem.title}</span>
                </div>
                {index < 2 && (
                  <div className={`w-16 h-1 mx-4 ${step > stepItem.number ? "bg-yellow-400" : "bg-gray-300"}`}></div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Booking Form */}
      <section className="py-20">
        <div className="container mx-auto px-4 max-w-4xl">
          <div className="grid lg:grid-cols-3 gap-8">
            {/* Main Form */}
            <div className="lg:col-span-2">
              <Card className="border-0 shadow-lg">
                <CardHeader>
                  <CardTitle className="text-2xl text-black">
                    {step === 1 && "Chọn phòng và ngày"}
                    {step === 2 && "Thông tin khách hàng"}
                    {step === 3 && "Xác nhận và thanh toán"}
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-6">
                  {step === 1 && (
                    <>
                      <div className="grid md:grid-cols-2 gap-4">
                        <div>
                          <Label htmlFor="checkIn">Ngày nhận phòng</Label>
                          <Input
                            id="checkIn"
                            type="date"
                            value={bookingData.checkIn}
                            min={getMinCheckInDate()}
                            onChange={(e) => handleCheckInChange(e.target.value)}
                            className="mt-1"
                          />
                          <p className="text-xs text-gray-500 mt-1">Ngày nhận phòng phải từ ngày mai trở đi</p>
                        </div>
                        <div>
                          <Label htmlFor="checkOut">Ngày trả phòng</Label>
                          <Input
                            id="checkOut"
                            type="date"
                            value={bookingData.checkOut}
                            min={getMinCheckOutDate()}
                            onChange={(e) => handleCheckOutChange(e.target.value)}
                            className="mt-1"
                          />
                          <p className="text-xs text-gray-500 mt-1">Ngày trả phòng phải sau ngày nhận phòng</p>
                        </div>
                      </div>
                      <div className="grid md:grid-cols-2 gap-4">
                        <div>
                          <Label htmlFor="guests">Số khách</Label>
                          <Select
                            value={bookingData.guests}
                            onValueChange={(value) => handleInputChange("guests", value)}
                          >
                            <SelectTrigger className="mt-1">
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
                          <Label htmlFor="rooms">Số phòng</Label>
                          <Select
                            value={bookingData.rooms}
                            onValueChange={(value) => handleInputChange("rooms", value)}
                          >
                            <SelectTrigger className="mt-1">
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
                            💡 Loại phòng được chọn từ trang chủ, bạn có thể thay đổi tùy ý
                          </p>
                        )}
                      </div>

                      {/* Auto-applied Discounts Display */}
                      {(() => {
                        const totals = calculateTotal()
                        if (totals.appliedDiscounts.length > 0) {
                          return (
                            <div className="bg-green-50 border border-green-200 rounded-lg p-4">
                              <div className="flex items-center space-x-2 mb-2">
                                <Gift className="w-5 h-5 text-green-600" />
                                <h4 className="font-semibold text-green-800">Ưu đãi được áp dụng tự động</h4>
                              </div>
                              {totals.appliedDiscounts.map((discount, index) => (
                                <div key={index} className="flex items-center space-x-2 text-sm text-green-700">
                                  <Check className="w-4 h-4" />
                                  <span>{discount}</span>
                                </div>
                              ))}
                              {isEarlyBooking() && (
                                <div className="flex items-center space-x-2 text-xs text-green-600 mt-2">
                                  <Clock className="w-3 h-3" />
                                  <span>Đặt trước 30 ngày - Tiết kiệm 20%</span>
                                </div>
                              )}
                              {totals.freeNights > 0 && (
                                <div className="flex items-center space-x-2 text-xs text-green-600 mt-2">
                                  <Gift className="w-3 h-3" />
                                  <span>Miễn phí {totals.freeNights} đêm cho lưu trú dài ngày</span>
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
                      <div className="grid md:grid-cols-2 gap-4">
                        <div>
                          <Label htmlFor="firstName">Họ</Label>
                          <Input
                            id="firstName"
                            value={bookingData.firstName}
                            onChange={(e) => handleInputChange("firstName", e.target.value)}
                            className="mt-1"
                            placeholder="Nhập họ"
                          />
                        </div>
                        <div>
                          <Label htmlFor="lastName">Tên</Label>
                          <Input
                            id="lastName"
                            value={bookingData.lastName}
                            onChange={(e) => handleInputChange("lastName", e.target.value)}
                            className="mt-1"
                            placeholder="Nhập tên"
                          />
                        </div>
                      </div>
                      <div>
                        <Label htmlFor="email">Email</Label>
                        <Input
                          id="email"
                          type="email"
                          value={bookingData.email}
                          onChange={(e) => handleInputChange("email", e.target.value)}
                          className="mt-1"
                          placeholder="email@example.com"
                        />
                      </div>
                      <div>
                        <Label htmlFor="phone">Số điện thoại</Label>
                        <Input
                          id="phone"
                          value={bookingData.phone}
                          onChange={(e) => handleInputChange("phone", e.target.value)}
                          className="mt-1"
                          placeholder="0123 456 789"
                        />
                      </div>
                      <div>
                        <Label htmlFor="specialRequests">Yêu cầu đặc biệt</Label>
                        <Textarea
                          id="specialRequests"
                          value={bookingData.specialRequests}
                          onChange={(e) => handleInputChange("specialRequests", e.target.value)}
                          className="mt-1"
                          placeholder="Ví dụ: Phòng tầng cao, giường đôi..."
                          rows={3}
                        />
                      </div>
                    </>
                  )}

                  {step === 3 && (
                    <>
                      <div className="bg-gray-50 p-6 rounded-lg">
                        <h3 className="font-semibold text-black mb-4">Thông tin đặt phòng</h3>
                        <div className="space-y-2 text-sm">
                          <div className="flex justify-between">
                            <span>Khách hàng:</span>
                            <span className="font-semibold">
                              {bookingData.firstName} {bookingData.lastName}
                            </span>
                          </div>
                          <div className="flex justify-between">
                            <span>Email:</span>
                            <span>{bookingData.email}</span>
                          </div>
                          <div className="flex justify-between">
                            <span>Điện thoại:</span>
                            <span>{bookingData.phone}</span>
                          </div>
                          <div className="flex justify-between">
                            <span>Ngày nhận phòng:</span>
                            <span>{bookingData.checkIn}</span>
                          </div>
                          <div className="flex justify-between">
                            <span>Ngày trả phòng:</span>
                            <span>{bookingData.checkOut}</span>
                          </div>
                          <div className="flex justify-between">
                            <span>Loại phòng:</span>
                            <span>{roomTypes.find((r) => r.id === bookingData.roomType)?.name}</span>
                          </div>
                        </div>
                      </div>
                      <div>
                        <Label htmlFor="paymentMethod">Phương thức thanh toán</Label>
                        <Select
                          value={bookingData.paymentMethod}
                          onValueChange={(value) => handleInputChange("paymentMethod", value)}
                        >
                          <SelectTrigger className="mt-1">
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
                          className="bg-gradient-to-r from-yellow-400 to-yellow-600 text-black hover:from-yellow-500 hover:to-yellow-700"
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
                          className="bg-gradient-to-r from-yellow-400 to-yellow-600 text-black hover:from-yellow-500 hover:to-yellow-700"
                          disabled={!bookingData.paymentMethod || isSubmitting}
                        >
                          {isSubmitting ? "Đang xử lý..." : "Xác nhận đặt phòng"}
                        </Button>
                      )}
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Booking Summary */}
            <div className="lg:col-span-1">
              <Card className="border-0 shadow-lg sticky top-24">
                <CardHeader>
                  <CardTitle className="text-xl text-black">Tóm tắt đặt phòng</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  {bookingData.roomType && (
                    <>
                      <div className="flex justify-between items-center">
                        <span className="text-gray-600">Loại phòng:</span>
                        <span className="font-semibold">
                          {roomTypes.find((r) => r.id === bookingData.roomType)?.name}
                        </span>
                      </div>
                      <div className="flex justify-between items-center">
                        <span className="text-gray-600">Giá/đêm:</span>
                        <span className="font-semibold">
                          {formatPrice(roomTypes.find((r) => r.id === bookingData.roomType)?.price || 0)} VNĐ
                        </span>
                      </div>
                    </>
                  )}

                  {(() => {
                    const totals = calculateTotal()
                    return (
                      <>
                        <div className="flex justify-between items-center">
                          <span className="text-gray-600">Số đêm:</span>
                          <span className="font-semibold">{totals.nights} đêm</span>
                        </div>

                        <div className="flex justify-between items-center">
                          <span className="text-gray-600">Số phòng:</span>
                          <span className="font-semibold">{bookingData.rooms}</span>
                        </div>

                        <div className="flex justify-between items-center">
                          <span className="text-gray-600">Số khách:</span>
                          <span className="font-semibold">{bookingData.guests}</span>
                        </div>

                        <div className="flex justify-between items-center">
                          <span className="text-gray-600">Tạm tính:</span>
                          <span className="font-semibold">{formatPrice(totals.subtotal)} VNĐ</span>
                        </div>

                        {totals.freeNights > 0 && (
                          <div className="flex justify-between items-center text-green-600">
                            <span>Miễn phí {totals.freeNights} đêm:</span>
                            <span className="font-semibold">-{formatPrice(totals.stay3get1Discount)} VNĐ</span>
                          </div>
                        )}

                        {totals.earlyBookingDiscount > 0 && (
                          <div className="flex justify-between items-center text-green-600">
                            <span>Giảm giá đặt sớm (20%):</span>
                            <span className="font-semibold">-{formatPrice(totals.earlyBookingDiscount)} VNĐ</span>
                          </div>
                        )}

                        <hr className="my-4" />

                        <div className="flex justify-between items-center text-lg font-bold">
                          <span>Tổng cộng:</span>
                          <span className="text-yellow-600">{formatPrice(totals.total)} VNĐ</span>
                        </div>
                      </>
                    )
                  })()}

                  <div className="bg-yellow-50 p-4 rounded-lg mt-4">
                    <p className="text-sm text-yellow-800">
                      <strong>Ưu đãi đặc biệt:</strong> Miễn phí bữa sáng cho đặt phòng trực tiếp!
                    </p>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-4 gap-8">
            <div>
              <div className="flex items-center space-x-2 mb-4">
                <Image src="/logo.png" alt="Hoa Lu City Hotel" width={40} height={40} />
                <span className="text-yellow-400 font-bold">HOA LU CITY HOTEL</span>
              </div>
              <p className="text-gray-400 text-sm">
                Khách sạn 5 sao hàng đầu tại trung tâm thành phố với dịch vụ đẳng cấp quốc tế.
              </p>
            </div>
            <div>
              <h4 className="font-semibold mb-4 text-yellow-400">Liên kết nhanh</h4>
              <ul className="space-y-2 text-sm">
                <li>
                  <Link href="/about" className="text-gray-400 hover:text-yellow-400">
                    Giới thiệu
                  </Link>
                </li>
                <li>
                  <Link href="/rooms" className="text-gray-400 hover:text-yellow-400">
                    Phòng
                  </Link>
                </li>
                <li>
                  <Link href="/booking" className="text-gray-400 hover:text-yellow-400">
                    Đặt phòng
                  </Link>
                </li>
                <li>
                  <Link href="/contact" className="text-gray-400 hover:text-yellow-400">
                    Liên hệ
                  </Link>
                </li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4 text-yellow-400">Dịch vụ</h4>
              <ul className="space-y-2 text-sm text-gray-400">
                <li>Nhà hàng cao cấp</li>
                <li>Spa & Wellness</li>
                <li>Hội nghị & Sự kiện</li>
                <li>Dịch vụ concierge</li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4 text-yellow-400">Liên hệ</h4>
              <div className="space-y-2 text-sm text-gray-400">
                <p>255 Lê Thái Tổ, Ninh Bình, Việt Nam</p>
                <p>Tel: (028) 1234 5678</p>
                <p>Email: info@hoalucityhotel.com</p>
              </div>
            </div>
          </div>
          <div className="border-t border-gray-800 mt-8 pt-8 text-center text-sm text-gray-400">
            <p>&copy; 2024 Hoa Lu City Hotel. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  )
}
