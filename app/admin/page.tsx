"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Badge } from "@/components/ui/badge"
import { Users, Calendar, DollarSign, Star, Hotel, Settings, BarChart3, Eye, Edit, Trash2, Plus, LogOut, Check } from 'lucide-react'

// Predefined amenities and features for room form
const PREDEFINED_AMENITIES = [
  'Free WiFi',
  'Air Conditioning',
  'Mini Bar',
  'Safe',
  'TV',
  'Telephone',
  'Hair Dryer',
  'Iron',
  'Coffee Machine',
  'Refrigerator',
  'Balcony',
  'Desk',
  'Sofa',
  'Wardrobe',
  'Bathroom',
  'Shower',
  'Bathtub',
  'Toiletries',
  'Towels',
  'Room Service'
]

const PREDEFINED_FEATURES = [
  'City View',
  'Ocean View',
  'Mountain View',
  'Garden View',
  'Pool View',
  'Non-smoking',
  'Smoking Allowed',
  'Pet Friendly',
  'Wheelchair Accessible',
  'High Floor',
  'Low Floor',
  'Corner Room',
  'Connecting Rooms',
  'Soundproof',
  'Blackout Curtains',
  'Natural Light',
  'Large Windows',
  'Premium Bedding',
  'Modern Design',
  'Classic Design'
]

interface DashboardStats {
  totalBookings: number
  confirmedBookings: number
  checkedInBookings: number
  totalCustomers: number
  totalRooms: number
  occupiedRooms: number
  availableRooms: number
  totalRevenue: number
  averageRating: number
  occupancyRate: number
}

interface Booking {
  id: number
  booking_reference: string
  customer_name: string
  customer_email: string
  room_type_name: string
  check_in_date: string
  check_out_date: string
  total_amount: number
  status: string
  payment_status: string
}

interface Customer {
  id: number
  first_name: string
  last_name: string
  email: string
  phone: string
  customer_type: string
  created_at: string
}

interface Room {
  id: number
  room_number: string
  room_type: string
  room_type_id: number
  floor: number
  status: string
  current_status: string
  view_type: string
  special_features: string[]
}

interface RoomType {
  id: number
  name: string
  description: string
  base_price: number
  capacity: number
  amenities: string[]
  features: string[]
  image_url: string
  is_active: boolean
  created_at: string
  updated_at: string
}

// BookingTable Component
function BookingTable({ bookings, updateBookingStatus, formatPrice, getStatusBadge }: {
  bookings: Booking[]
  updateBookingStatus: (id: number, status: string) => void
  formatPrice: (price: number) => string
  getStatusBadge: (status: string) => JSX.Element
}) {
  if (bookings.length === 0) {
    return (
      <div className="text-center py-8 text-gray-500">
        Không có đặt phòng nào
      </div>
    )
  }

  return (
    <div className="overflow-x-auto">
      <table className="w-full text-sm">
        <thead>
          <tr className="border-b">
            <th className="text-left py-3 px-4">Mã đặt phòng</th>
            <th className="text-left py-3 px-4">Khách hàng</th>
            <th className="text-left py-3 px-4">Loại phòng</th>
            <th className="text-left py-3 px-4">Ngày</th>
            <th className="text-left py-3 px-4">Tổng tiền</th>
            <th className="text-left py-3 px-4">Trạng thái</th>
            <th className="text-left py-3 px-4">Hành động</th>
          </tr>
        </thead>
        <tbody>
          {bookings.map((booking) => (
            <tr key={booking.id} className="border-b hover:bg-gray-50">
              <td className="py-3 px-4 font-medium">{booking.booking_reference}</td>
              <td className="py-3 px-4">
                <div>
                  <div className="font-medium">{booking.customer_name}</div>
                  <div className="text-gray-500 text-xs">{booking.customer_email}</div>
                </div>
              </td>
              <td className="py-3 px-4">{booking.room_type_name}</td>
              <td className="py-3 px-4">
                <div className="text-xs">
                  <div>Nhận: {new Date(booking.check_in_date).toLocaleDateString("vi-VN")}</div>
                  <div>Trả: {new Date(booking.check_out_date).toLocaleDateString("vi-VN")}</div>
                </div>
              </td>
              <td className="py-3 px-4 font-medium">{formatPrice(booking.total_amount)} VNĐ</td>
              <td className="py-3 px-4">{getStatusBadge(booking.status)}</td>
              <td className="py-3 px-4">
                <div className="flex space-x-2">
                  <select
                    value={booking.status}
                    onChange={(e) => updateBookingStatus(booking.id, e.target.value)}
                    className="text-xs border rounded px-2 py-1"
                  >
                    <option value="pending">Chờ xác nhận</option>
                    <option value="confirmed">Đã xác nhận</option>
                    <option value="checked_in">Đã nhận phòng</option>
                    <option value="checked_out">Đã trả phòng</option>
                    <option value="cancelled">Đã hủy</option>
                  </select>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

export default function AdminPage() {
  const [isAuthenticated, setIsAuthenticated] = useState(false)
  const [username, setUsername] = useState("")
  const [password, setPassword] = useState("")
  const [stats, setStats] = useState<DashboardStats | null>(null)
  const [bookings, setBookings] = useState<Booking[]>([])
  const [currentGuests, setCurrentGuests] = useState<any[]>([])
  const [currentGuestsStats, setCurrentGuestsStats] = useState<any>(null)
  const [customers, setCustomers] = useState<Customer[]>([])
  const [rooms, setRooms] = useState<Room[]>([])
  const [roomTypes, setRoomTypes] = useState<RoomType[]>([])
  const [loading, setLoading] = useState(false)
  const [showRoomTypeForm, setShowRoomTypeForm] = useState(false)
  const [editingRoomType, setEditingRoomType] = useState<RoomType | null>(null)
  const [roomTypeForm, setRoomTypeForm] = useState({
    name: "",
    description: "",
    base_price: "",
    capacity: "",
    amenities: [] as string[],
    features: [] as string[],
    image_url: "",
    is_active: true
  })
  const [showRoomForm, setShowRoomForm] = useState(false)
  const [editingRoom, setEditingRoom] = useState<Room | null>(null)
  const [roomForm, setRoomForm] = useState({
    room_number: "",
    room_type_id: "",
    floor: "",
    status: "available",
    view_type: "",
    special_features: [] as string[]
  })
  const [selectedAmenities, setSelectedAmenities] = useState<string[]>([])
  const [selectedFeatures, setSelectedFeatures] = useState<string[]>([])

  // Customer form states
  const [showCustomerForm, setShowCustomerForm] = useState(false)
  const [editingCustomer, setEditingCustomer] = useState<Customer | null>(null)
  const [customerForm, setCustomerForm] = useState({
    first_name: "",
    last_name: "",
    email: "",
    phone: "",
    customer_type: "regular"
  })

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault()
    if (username === "admin" && password === "HoaLuAdmin2024") {
      setIsAuthenticated(true)
      loadDashboardData()
    } else {
      alert("Sai tên đăng nhập hoặc mật khẩu!")
    }
  }

  const handleLogout = () => {
    setIsAuthenticated(false)
    setUsername("")
    setPassword("")
  }

  const loadDashboardData = async () => {
    setLoading(true)
    try {
      // Load dashboard stats
      const statsResponse = await fetch("/api/admin/stats")
      if (statsResponse.ok) {
        const statsData = await statsResponse.json()
        setStats(statsData.stats)
      }

      // Load bookings
      const bookingsResponse = await fetch("/api/admin/bookings")
      if (bookingsResponse.ok) {
        const bookingsData = await bookingsResponse.json()
        
        // Check for duplicate booking references
        const bookingRefs = new Set<string>()
        const duplicates: string[] = []
        
        bookingsData.bookings.forEach((booking: any) => {
          if (bookingRefs.has(booking.booking_reference)) {
            duplicates.push(booking.booking_reference)
          } else {
            bookingRefs.add(booking.booking_reference)
          }
        })
        
        if (duplicates.length > 0) {
          console.warn("Duplicate booking references found:", duplicates)
          // You could show a warning to the user here if needed
        }
        
        setBookings(bookingsData.bookings)
      }

      // Load current guests
      const currentGuestsResponse = await fetch("/api/admin/current-guests")
      if (currentGuestsResponse.ok) {
        const currentGuestsData = await currentGuestsResponse.json()
        setCurrentGuests(currentGuestsData.currentGuests)
      }

      // Load current guests stats
      const currentGuestsStatsResponse = await fetch("/api/admin/current-guests-stats")
      if (currentGuestsStatsResponse.ok) {
        const currentGuestsStatsData = await currentGuestsStatsResponse.json()
        setCurrentGuestsStats(currentGuestsStatsData.stats)
      }

      // Load customers
      const customersResponse = await fetch("/api/admin/customers")
      if (customersResponse.ok) {
        const customersData = await customersResponse.json()
        setCustomers(customersData.customers)
      }

      // Load rooms
      const roomsResponse = await fetch("/api/admin/rooms")
      if (roomsResponse.ok) {
        const roomsData = await roomsResponse.json()
        setRooms(roomsData.rooms)
      }

      // Load room types
      const roomTypesResponse = await fetch("/api/admin/room-types")
      if (roomTypesResponse.ok) {
        const roomTypesData = await roomTypesResponse.json()
        setRoomTypes(roomTypesData.roomTypes)
      }
    } catch (error) {
      console.error("Error loading dashboard data:", error)
    } finally {
      setLoading(false)
    }
  }

  const updateBookingStatus = async (bookingId: number, status: string) => {
    try {
      // Use new booking actions API for check-in, check-out, and cancel
      if (['checked_in', 'checked_out', 'cancelled'].includes(status)) {
        const action = status === 'checked_in' ? 'check_in' : 
                      status === 'checked_out' ? 'check_out' : 'cancel'
        
        const response = await fetch("/api/admin/booking-actions", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ bookingId, action }),
        })

        if (response.ok) {
          loadDashboardData()
          alert(`Thực hiện ${action === 'check_in' ? 'nhận phòng' : action === 'check_out' ? 'trả phòng' : 'hủy đặt phòng'} thành công!`)
        } else {
          const errorData = await response.json()
          alert(`Lỗi: ${errorData.error}`)
        }
      } else {
        // Use old API for other status updates
        const response = await fetch("/api/admin/bookings", {
          method: "PUT",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ bookingId, status }),
        })

        if (response.ok) {
          loadDashboardData()
          alert("Cập nhật trạng thái thành công!")
        }
      }
    } catch (error) {
      console.error("Error updating booking status:", error)
      alert("Có lỗi xảy ra!")
    }
  }

  const updateRoomStatus = async (roomId: number, status: string) => {
    try {
      const response = await fetch("/api/admin/rooms", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ roomId, status }),
      })

      if (response.ok) {
        loadDashboardData()
        alert("Cập nhật trạng thái phòng thành công!")
      }
    } catch (error) {
      console.error("Error updating room status:", error)
      alert("Có lỗi xảy ra!")
    }
  }

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat("vi-VN").format(price)
  }

  const handleRoomTypeSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    try {
      const url = editingRoomType ? "/api/admin/room-types" : "/api/admin/room-types"
      const method = editingRoomType ? "PUT" : "POST"
      const body = editingRoomType 
        ? { roomTypeId: editingRoomType.id, roomTypeData: roomTypeForm }
        : roomTypeForm

      const response = await fetch(url, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body),
      })

      if (response.ok) {
        loadDashboardData()
        setShowRoomTypeForm(false)
        setEditingRoomType(null)
        setRoomTypeForm({
          name: "",
          description: "",
          base_price: "",
          capacity: "",
          amenities: [],
          features: [],
          image_url: "",
          is_active: true
        })
        alert(editingRoomType ? "Cập nhật loại phòng thành công!" : "Tạo loại phòng thành công!")
      }
    } catch (error) {
      console.error("Error saving room type:", error)
      alert("Có lỗi xảy ra!")
    }
  }

  const handleEditRoomType = (roomType: RoomType) => {
    console.log('Editing room type:', roomType)
    setEditingRoomType(roomType)
    setRoomTypeForm({
      name: roomType.name || "",
      description: roomType.description || "",
      base_price: roomType.base_price ? roomType.base_price.toString() : "",
      capacity: roomType.capacity ? roomType.capacity.toString() : "",
      amenities: roomType.amenities || [],
      features: roomType.features || [],
      image_url: roomType.image_url || "",
      is_active: roomType.is_active !== undefined ? roomType.is_active : true
    })
    setShowRoomTypeForm(true)
  }

  const handleDeleteRoomType = async (roomTypeId: number) => {
    if (!confirm("Bạn có chắc chắn muốn xóa loại phòng này?")) return

    try {
      const response = await fetch(`/api/admin/room-types?id=${roomTypeId}`, {
        method: "DELETE",
      })

      if (response.ok) {
        loadDashboardData()
        alert("Xóa loại phòng thành công!")
      }
    } catch (error) {
      console.error("Error deleting room type:", error)
      alert("Có lỗi xảy ra!")
    }
  }

  const addAmenity = (amenity: string) => {
    if (amenity && !roomTypeForm.amenities.includes(amenity)) {
      setRoomTypeForm(prev => ({
        ...prev,
        amenities: [...prev.amenities, amenity]
      }))
    }
  }

  const removeAmenity = (index: number) => {
    setRoomTypeForm(prev => ({
      ...prev,
      amenities: prev.amenities.filter((_, i) => i !== index)
    }))
  }

  const addFeature = (feature: string) => {
    if (feature && !roomTypeForm.features.includes(feature)) {
      setRoomTypeForm(prev => ({
        ...prev,
        features: [...prev.features, feature]
      }))
    }
  }

  const removeFeature = (index: number) => {
    setRoomTypeForm(prev => ({
      ...prev,
      features: prev.features.filter((_, i) => i !== index)
    }))
  }

  // Room management functions
  const handleAddRoom = (floor: number) => {
    setEditingRoom(null)
    setRoomForm({
      room_number: "",
      room_type_id: "",
      floor: floor.toString(),
      status: "available",
      view_type: "",
      special_features: []
    })
    setSelectedAmenities([])
    setSelectedFeatures([])
    setShowRoomForm(true)
  }

  const handleEditRoom = (room: Room) => {
    setEditingRoom(room)
    setRoomForm({
      room_number: room.room_number,
      room_type_id: room.room_type_id?.toString() || "",
      floor: room.floor.toString(),
      status: room.status,
      view_type: room.view_type || "",
      special_features: room.special_features || []
    })
    setSelectedAmenities(room.special_features || [])
    setSelectedFeatures([])
    setShowRoomForm(true)
  }

  const handleSaveRoom = async (e: React.FormEvent) => {
    e.preventDefault()

    try {
      const allFeatures = [...selectedAmenities, ...selectedFeatures]
      const roomData = {
        room_number: roomForm.room_number,
        room_type_id: parseInt(roomForm.room_type_id),
        floor: parseInt(roomForm.floor),
        status: roomForm.status,
        view_type: roomForm.view_type || null,
        special_features: allFeatures.length > 0 ? allFeatures : null
      }

      let response;
      if (editingRoom) {
        // Update existing room
        response = await fetch("/api/admin/rooms", {
          method: "PUT",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            roomId: editingRoom.id,
            roomData: roomData
          })
        })
      } else {
        // Create new room
        response = await fetch("/api/admin/rooms", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(roomData)
        })
      }

      if (response.ok) {
        const result = await response.json()
        if (editingRoom) {
          setRooms(rooms.map(r => 
            r.id === editingRoom.id ? result.room : r
          ))
        } else {
          setRooms([...rooms, result.room])
        }
        setShowRoomForm(false)
        setEditingRoom(null)
        setRoomForm({
          room_number: "",
          room_type_id: "",
          floor: "",
          status: "available",
          view_type: "",
          special_features: []
        })
        setSelectedAmenities([])
        setSelectedFeatures([])
      } else {
        alert("Lỗi khi lưu thông tin phòng")
      }
    } catch (error) {
      console.error("Error saving room:", error)
      alert("Lỗi khi lưu thông tin phòng")
    }
  }

  const handleDeleteRoom = async (roomId: number) => {
    if (!confirm("Bạn có chắc chắn muốn xóa phòng này?")) return

    try {
      const response = await fetch("/api/admin/rooms", {
        method: "DELETE",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ roomId })
      })

      if (response.ok) {
        setRooms(rooms.filter(r => r.id !== roomId))
        alert("Xóa phòng thành công!")
      } else {
        alert("Lỗi khi xóa phòng")
      }
    } catch (error) {
      console.error("Error deleting room:", error)
      alert("Lỗi khi xóa phòng")
    }
  }

  // Customer management functions
  const handleEditCustomer = (customer: Customer) => {
    setEditingCustomer(customer)
    setCustomerForm({
      first_name: customer.first_name,
      last_name: customer.last_name,
      email: customer.email,
      phone: customer.phone,
      customer_type: customer.customer_type
    })
    setShowCustomerForm(true)
  }

  const handleSaveCustomer = async (e: React.FormEvent) => {
    e.preventDefault()

    try {
      const response = await fetch("/api/admin/customers", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          customerId: editingCustomer?.id,
          customerData: customerForm
        })
      })

      if (response.ok) {
        loadDashboardData()
        setShowCustomerForm(false)
        setEditingCustomer(null)
        setCustomerForm({
          first_name: "",
          last_name: "",
          email: "",
          phone: "",
          customer_type: "regular"
        })
        alert("Cập nhật thông tin khách hàng thành công!")
      } else {
        alert("Có lỗi xảy ra khi cập nhật!")
      }
    } catch (error) {
      console.error("Error updating customer:", error)
      alert("Có lỗi xảy ra!")
    }
  }

  // Amenities and Features management for room form
  const addRoomAmenity = (amenity: string) => {
    if (!selectedAmenities.includes(amenity)) {
      setSelectedAmenities([...selectedAmenities, amenity])
    }
  }

  const removeRoomAmenity = (amenity: string) => {
    setSelectedAmenities(selectedAmenities.filter(a => a !== amenity))
  }

  const addRoomFeature = (feature: string) => {
    if (!selectedFeatures.includes(feature)) {
      setSelectedFeatures([...selectedFeatures, feature])
    }
  }

  const removeRoomFeature = (feature: string) => {
    setSelectedFeatures(selectedFeatures.filter(f => f !== feature))
  }

  const getStatusBadge = (status: string) => {
    const statusColors: Record<string, string> = {
      pending: "bg-yellow-100 text-yellow-800",
      confirmed: "bg-blue-100 text-blue-800",
      checked_in: "bg-green-100 text-green-800",
      checked_out: "bg-gray-100 text-gray-800",
      cancelled: "bg-red-100 text-red-800",
      available: "bg-green-100 text-green-800",
      occupied: "bg-red-100 text-red-800",
      maintenance: "bg-orange-100 text-orange-800",
      cleaning: "bg-blue-100 text-blue-800",
    }

    return (
      <Badge className={`${statusColors[status] || "bg-gray-100 text-gray-800"} border-0`}>
        {status === "pending" && "Chờ xác nhận"}
        {status === "confirmed" && "Đã xác nhận"}
        {status === "checked_in" && "Đã nhận phòng"}
        {status === "checked_out" && "Đã trả phòng"}
        {status === "cancelled" && "Đã hủy"}
        {status === "available" && "Có sẵn"}
        {status === "occupied" && "Đang sử dụng"}
        {status === "maintenance" && "Bảo trì"}
        {status === "cleaning" && "Đang dọn dẹp"}
      </Badge>
    )
  }

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <Card className="w-full max-w-md">
          <CardHeader>
            <CardTitle className="text-center text-2xl font-bold">
              🏨 Admin Dashboard
              <br />
              <span className="text-lg font-normal text-gray-600">Hoa Lu City Hotel</span>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleLogin} className="space-y-4">
              <div>
                <Label htmlFor="username">Tên đăng nhập</Label>
                <Input
                  id="username"
                  type="text"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  placeholder="admin"
                  required
                />
              </div>
              <div>
                <Label htmlFor="password">Mật khẩu</Label>
                <Input
                  id="password"
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  required
                />
              </div>
              <Button type="submit" className="w-full bg-yellow-600 hover:bg-yellow-700">
                Đăng nhập
              </Button>
            </form>
          </CardContent>
        </Card>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-4">
            <div className="flex items-center space-x-4">
              <h1 className="text-2xl font-bold text-gray-900">🏨 Admin Dashboard</h1>
              <span className="text-sm text-gray-500">Hoa Lu City Hotel</span>
            </div>
            <Button onClick={handleLogout} variant="outline" className="flex items-center space-x-2">
              <LogOut className="w-4 h-4" />
              <span>Đăng xuất</span>
            </Button>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Dashboard Stats */}
        {stats && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6 mb-8">
            <Card>
              <CardContent className="p-6">
                <div className="flex items-center">
                  <div className="p-2 bg-blue-100 rounded-lg">
                    <Calendar className="w-6 h-6 text-blue-600" />
                  </div>
                  <div className="ml-4">
                    <p className="text-sm font-medium text-gray-600">Đặt phòng đã xác nhận</p>
                    <p className="text-2xl font-bold text-gray-900">{stats.confirmedBookings}</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-6">
                <div className="flex items-center">
                  <div className="p-2 bg-green-100 rounded-lg">
                    <Hotel className="w-6 h-6 text-green-600" />
                  </div>
                  <div className="ml-4">
                    <p className="text-sm font-medium text-gray-600">Phòng có sẵn</p>
                    <p className="text-2xl font-bold text-gray-900">{stats.availableRooms}</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-6">
                <div className="flex items-center">
                  <div className="p-2 bg-yellow-100 rounded-lg">
                    <Users className="w-6 h-6 text-yellow-600" />
                  </div>
                  <div className="ml-4">
                    <p className="text-sm font-medium text-gray-600">Tổng khách hàng</p>
                    <p className="text-2xl font-bold text-gray-900">{stats.totalCustomers}</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-6">
                <div className="flex items-center">
                  <div className="p-2 bg-purple-100 rounded-lg">
                    <DollarSign className="w-6 h-6 text-purple-600" />
                  </div>
                  <div className="ml-4">
                    <p className="text-sm font-medium text-gray-600">Tổng doanh thu</p>
                    <p className="text-2xl font-bold text-gray-900">{formatPrice(stats.totalRevenue)} VNĐ</p>
                  </div>
                </div>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-6">
                <div className="flex items-center">
                  <div className="p-2 bg-green-100 rounded-lg">
                    <BarChart3 className="w-6 h-6 text-green-600" />
                  </div>
                  <div className="ml-4">
                    <p className="text-sm font-medium text-gray-600">Tỷ lệ lấp đầy</p>
                    <p className="text-2xl font-bold text-gray-900">{stats.occupancyRate}%</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        )}

        {/* Main Content */}
        <Tabs defaultValue="bookings" className="space-y-6">
          <TabsList className="grid w-full grid-cols-6">
            <TabsTrigger value="bookings">Đặt phòng</TabsTrigger>
            <TabsTrigger value="current-guests">Khách đang lưu trú</TabsTrigger>
            <TabsTrigger value="customers">Khách hàng</TabsTrigger>
            <TabsTrigger value="rooms">Phòng</TabsTrigger>
            <TabsTrigger value="room-types">Loại phòng</TabsTrigger>
            <TabsTrigger value="analytics">Thống kê</TabsTrigger>
          </TabsList>

          {/* Bookings Tab */}
          <TabsContent value="bookings">
            <div className="space-y-6">
              {/* Booking Status Tabs */}
              <Tabs defaultValue="pending" className="space-y-4">
                <TabsList className="grid w-full grid-cols-4">
                  <TabsTrigger value="pending">Chờ xác nhận ({bookings.filter(b => b.status === 'pending').length})</TabsTrigger>
                  <TabsTrigger value="active">Đang sử dụng ({bookings.filter(b => ['confirmed', 'checked_in'].includes(b.status)).length})</TabsTrigger>
                  <TabsTrigger value="completed">Hoàn thành ({bookings.filter(b => ['checked_out', 'cancelled'].includes(b.status)).length})</TabsTrigger>
                  <TabsTrigger value="all">Tất cả ({bookings.length})</TabsTrigger>
                </TabsList>

                {/* Pending Bookings */}
                <TabsContent value="pending">
                  <Card>
                    <CardHeader>
                      <CardTitle className="flex items-center space-x-2">
                        <Calendar className="w-5 h-5" />
                        <span>Đặt phòng chờ xác nhận</span>
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      {loading ? (
                        <div className="text-center py-8">Đang tải...</div>
                      ) : (
                        <BookingTable 
                          bookings={bookings.filter(b => b.status === 'pending')}
                          updateBookingStatus={updateBookingStatus}
                          formatPrice={formatPrice}
                          getStatusBadge={getStatusBadge}
                        />
                      )}
                    </CardContent>
                  </Card>
                </TabsContent>

                {/* Active Bookings (Confirmed + Checked In) */}
                <TabsContent value="active">
                  <Card>
                    <CardHeader>
                      <CardTitle className="flex items-center space-x-2">
                        <Users className="w-5 h-5" />
                        <span>Đặt phòng đang sử dụng</span>
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      {loading ? (
                        <div className="text-center py-8">Đang tải...</div>
                      ) : (
                        <BookingTable 
                          bookings={bookings.filter(b => ['confirmed', 'checked_in'].includes(b.status))}
                          updateBookingStatus={updateBookingStatus}
                          formatPrice={formatPrice}
                          getStatusBadge={getStatusBadge}
                        />
                      )}
                    </CardContent>
                  </Card>
                </TabsContent>

                {/* Completed Bookings (Checked Out + Cancelled) */}
                <TabsContent value="completed">
                  <Card>
                    <CardHeader>
                      <CardTitle className="flex items-center space-x-2">
                        <Check className="w-5 h-5" />
                        <span>Đặt phòng hoàn thành</span>
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      {loading ? (
                        <div className="text-center py-8">Đang tải...</div>
                      ) : (
                        <BookingTable 
                          bookings={bookings.filter(b => ['checked_out', 'cancelled'].includes(b.status))}
                          updateBookingStatus={updateBookingStatus}
                          formatPrice={formatPrice}
                          getStatusBadge={getStatusBadge}
                        />
                      )}
                    </CardContent>
                  </Card>
                </TabsContent>

                {/* All Bookings */}
                <TabsContent value="all">
                  <Card>
                    <CardHeader>
                      <CardTitle className="flex items-center justify-between">
                        <div className="flex items-center space-x-2">
                          <Calendar className="w-5 h-5" />
                          <span>Tất cả đặt phòng</span>
                        </div>
                        <div className="text-sm text-gray-500">
                          Tổng: {bookings.length} đơn đặt phòng
                        </div>
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      {loading ? (
                        <div className="text-center py-8">Đang tải...</div>
                      ) : (
                        <BookingTable 
                          bookings={bookings}
                          updateBookingStatus={updateBookingStatus}
                          formatPrice={formatPrice}
                          getStatusBadge={getStatusBadge}
                        />
                      )}
                    </CardContent>
                  </Card>
                </TabsContent>
              </Tabs>
            </div>
          </TabsContent>

          {/* Current Guests Tab */}
          <TabsContent value="current-guests">
            <div className="space-y-6">
              {/* Statistics Cards */}
              {currentGuestsStats && (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                  <Card>
                    <CardContent className="p-6">
                      <div className="flex items-center space-x-2">
                        <Users className="w-8 h-8 text-blue-600" />
                        <div>
                          <p className="text-sm font-medium text-gray-600">Tổng khách đang lưu trú</p>
                          <p className="text-2xl font-bold text-blue-600">{currentGuestsStats.totalCurrentGuests}</p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                  
                  <Card>
                    <CardContent className="p-6">
                      <div className="flex items-center space-x-2">
                        <Hotel className="w-8 h-8 text-green-600" />
                        <div>
                          <p className="text-sm font-medium text-gray-600">Phòng đang sử dụng</p>
                          <p className="text-2xl font-bold text-green-600">{currentGuestsStats.totalRoomsOccupied}</p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                  
                  <Card>
                    <CardContent className="p-6">
                      <div className="flex items-center space-x-2">
                        <DollarSign className="w-8 h-8 text-yellow-600" />
                        <div>
                          <p className="text-sm font-medium text-gray-600">Doanh thu hiện tại</p>
                          <p className="text-2xl font-bold text-yellow-600">{formatPrice(currentGuestsStats.totalRevenueToday)} VNĐ</p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                  
                  <Card>
                    <CardContent className="p-6">
                      <div className="flex items-center space-x-2">
                        <BarChart3 className="w-8 h-8 text-purple-600" />
                        <div>
                          <p className="text-sm font-medium text-gray-600">Thời gian lưu trú TB</p>
                          <p className="text-2xl font-bold text-purple-600">{currentGuestsStats.averageStayDuration.toFixed(1)} đêm</p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </div>
              )}

              {/* Detailed Statistics */}
              {currentGuestsStats && (
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                  {/* Guests by Room Type */}
                  <Card>
                    <CardHeader>
                      <CardTitle className="text-lg">Khách theo loại phòng</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-3">
                        {currentGuestsStats.guestsByRoomType.map((item: any, index: number) => (
                          <div key={index} className="flex justify-between items-center p-3 bg-gray-50 rounded-lg">
                            <div>
                              <p className="font-medium">{item.room_type_name}</p>
                              <p className="text-sm text-gray-600">{item.guest_count} khách</p>
                            </div>
                            <div className="text-right">
                              <p className="font-bold text-green-600">{formatPrice(item.total_revenue)} VNĐ</p>
                            </div>
                          </div>
                        ))}
                      </div>
                    </CardContent>
                  </Card>

                  {/* Guests by Age Group */}
                  <Card>
                    <CardHeader>
                      <CardTitle className="text-lg">Khách theo nhóm tuổi</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-3">
                        {currentGuestsStats.guestsByAgeGroup.map((item: any, index: number) => (
                          <div key={index} className="flex justify-between items-center p-3 bg-gray-50 rounded-lg">
                            <p className="font-medium">{item.age_group}</p>
                            <p className="font-bold text-blue-600">{item.guest_count} khách</p>
                          </div>
                        ))}
                      </div>
                    </CardContent>
                  </Card>
                </div>
              )}

              {/* Current Guests List */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center justify-between">
                    <div className="flex items-center space-x-2">
                      <Users className="w-5 h-5" />
                      <span>Danh sách khách đang lưu trú</span>
                    </div>
                    <div className="text-sm text-gray-500">
                      Tổng: {currentGuests.length} khách
                    </div>
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  {loading ? (
                    <div className="text-center py-8">Đang tải...</div>
                  ) : currentGuests.length === 0 ? (
                    <div className="text-center py-8 text-gray-500">Không có khách đang lưu trú</div>
                  ) : (
                    <div className="overflow-x-auto">
                      <table className="w-full text-sm">
                        <thead>
                          <tr className="border-b">
                            <th className="text-left py-3 px-4 font-medium">Mã đặt phòng</th>
                            <th className="text-left py-3 px-4 font-medium">Khách hàng</th>
                            <th className="text-left py-3 px-4 font-medium">Loại phòng</th>
                            <th className="text-left py-3 px-4 font-medium">Số phòng</th>
                            <th className="text-left py-3 px-4 font-medium">Ngày nhận phòng</th>
                            <th className="text-left py-3 px-4 font-medium">Thời gian lưu trú</th>
                            <th className="text-left py-3 px-4 font-medium">Tổng tiền</th>
                            <th className="text-left py-3 px-4 font-medium">Thao tác</th>
                          </tr>
                        </thead>
                        <tbody>
                          {currentGuests.map((guest) => (
                            <tr key={guest.id} className="border-b hover:bg-gray-50">
                              <td className="py-3 px-4 font-medium">{guest.booking_reference}</td>
                              <td className="py-3 px-4">
                                <div>
                                  <div className="font-medium">{guest.customer_name}</div>
                                  <div className="text-gray-500 text-xs">{guest.email}</div>
                                </div>
                              </td>
                              <td className="py-3 px-4">{guest.room_type_name}</td>
                              <td className="py-3 px-4">
                                {guest.room_number ? `Phòng ${guest.room_number}` : 'Chưa xếp phòng'}
                              </td>
                              <td className="py-3 px-4">
                                <div className="text-xs">
                                  <div>Nhận: {new Date(guest.check_in_date).toLocaleDateString("vi-VN")}</div>
                                  <div>Trả: {new Date(guest.check_out_date).toLocaleDateString("vi-VN")}</div>
                                </div>
                              </td>
                              <td className="py-3 px-4">{guest.total_nights} đêm</td>
                              <td className="py-3 px-4 font-medium">{formatPrice(guest.total_amount)} VNĐ</td>
                              <td className="py-3 px-4">
                                <div className="flex space-x-2">
                                  <Button
                                    size="sm"
                                    variant="outline"
                                    onClick={() => updateBookingStatus(guest.id, 'checked_out')}
                                    className="text-xs"
                                  >
                                    Trả phòng
                                  </Button>
                                  {!guest.room_number && (
                                    <Button
                                      size="sm"
                                      variant="secondary"
                                      onClick={async () => {
                                        try {
                                          const response = await fetch("/api/admin/booking-actions", {
                                            method: "POST",
                                            headers: { "Content-Type": "application/json" },
                                            body: JSON.stringify({ bookingId: guest.id, action: 'auto_assign' }),
                                          })
                                          if (response.ok) {
                                            loadDashboardData()
                                            alert("Tự động xếp phòng thành công!")
                                          } else {
                                            const errorData = await response.json()
                                            alert(`Lỗi: ${errorData.error}`)
                                          }
                                        } catch (error) {
                                          alert("Có lỗi xảy ra!")
                                        }
                                      }}
                                      className="text-xs"
                                    >
                                      Xếp phòng
                                    </Button>
                                  )}
                                </div>
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  )}
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          {/* Customers Tab */}
          <TabsContent value="customers">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <Users className="w-5 h-5" />
                  <span>Quản lý khách hàng</span>
                </CardTitle>
              </CardHeader>
              <CardContent>
                {loading ? (
                  <div className="text-center py-8">Đang tải...</div>
                ) : (
                  <div className="overflow-x-auto">
                    <table className="w-full text-sm">
                      <thead>
                        <tr className="border-b">
                          <th className="text-left py-3 px-4">Tên</th>
                          <th className="text-left py-3 px-4">Email</th>
                          <th className="text-left py-3 px-4">Điện thoại</th>
                          <th className="text-left py-3 px-4">Loại KH</th>
                          <th className="text-left py-3 px-4">Ngày tạo</th>
                          <th className="text-left py-3 px-4">Thao tác</th>
                        </tr>
                      </thead>
                      <tbody>
                        {customers.map((customer) => (
                          <tr key={customer.id} className="border-b hover:bg-gray-50">
                            <td className="py-3 px-4 font-medium">
                              {customer.first_name} {customer.last_name}
                            </td>
                            <td className="py-3 px-4">{customer.email}</td>
                            <td className="py-3 px-4">{customer.phone}</td>
                            <td className="py-3 px-4">
                              <Badge
                                className={
                                  customer.customer_type === "vip"
                                    ? "bg-yellow-100 text-yellow-800 border-0"
                                    : customer.customer_type === "corporate"
                                      ? "bg-blue-100 text-blue-800 border-0"
                                      : "bg-gray-100 text-gray-800 border-0"
                                }
                              >
                                {customer.customer_type === "vip" && "VIP"}
                                {customer.customer_type === "corporate" && "Doanh nghiệp"}
                                {customer.customer_type === "regular" && "Thường"}
                              </Badge>
                            </td>
                            <td className="py-3 px-4">
                              {new Date(customer.created_at).toLocaleDateString("vi-VN")}
                            </td>
                            <td className="py-3 px-4">
                              <Button
                                variant="outline"
                                size="sm"
                                onClick={() => handleEditCustomer(customer)}
                                className="text-blue-600 hover:text-blue-800"
                              >
                                <Edit className="w-4 h-4 mr-1" />
                                Chỉnh sửa
                              </Button>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}
              </CardContent>
            </Card>
          </TabsContent>

          {/* Rooms Tab */}
          <TabsContent value="rooms">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <Hotel className="w-5 h-5" />
                  <span>Quản lý phòng</span>
                </CardTitle>
              </CardHeader>
              <CardContent>
                {loading ? (
                  <div className="text-center py-8">Đang tải...</div>
                  ) : (
                   <div className="space-y-6">
                     {(() => {
                       // Group rooms by floor
                       const roomsByFloor = rooms.reduce((acc, room) => {
                         if (!acc[room.floor]) {
                           acc[room.floor] = [];
                         }
                         acc[room.floor].push(room);
                         return acc;
                       }, {} as Record<number, Room[]>);

                       // Sort floors
                       const sortedFloors = Object.keys(roomsByFloor)
                         .map(Number)
                         .sort((a, b) => a - b);

                       return sortedFloors.map(floor => (
                         <div key={floor} className="border rounded-lg p-4">
                           <div className="flex justify-between items-center mb-4 border-b pb-2">
                             <h3 className="text-lg font-semibold text-gray-800">
                               🏢 Tầng {floor} ({roomsByFloor[floor].length} phòng)
                             </h3>
                             <Button
                               onClick={() => handleAddRoom(floor)}
                               className="bg-green-600 hover:bg-green-700 text-white"
                               size="sm"
                             >
                               <Plus className="w-4 h-4 mr-1" />
                               Thêm phòng
                             </Button>
                           </div>
                           <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
                             {roomsByFloor[floor].map((room) => (
                               <Card key={room.id} className="border hover:shadow-md transition-shadow">
                                 <CardContent className="p-4">
                                   <div className="flex justify-between items-start mb-2">
                                     <div>
                                       <h4 className="font-bold text-lg">Phòng {room.room_number}</h4>
                                       <p className="text-sm text-gray-600">{room.room_type}</p>
                                       <p className="text-xs text-gray-500">Tầng {room.floor}</p>
                                     </div>
                                     {getStatusBadge(room.status)}
                                   </div>
                                   <div className="mt-3 space-y-2">
                                     <select
                                       value={room.status}
                                       onChange={(e) => updateRoomStatus(room.id, e.target.value)}
                                       className="w-full text-xs border rounded px-2 py-1"
                                     >
                                       <option value="available">Có sẵn</option>
                                       <option value="occupied">Đang sử dụng</option>
                                       <option value="maintenance">Bảo trì</option>
                                       <option value="cleaning">Đang dọn dẹp</option>
                                     </select>
                                     <div className="flex space-x-1">
                                       <Button
                                         variant="outline"
                                         size="sm"
                                         onClick={() => handleEditRoom(room)}
                                         className="flex-1 text-blue-600 hover:text-blue-700 text-xs"
                                       >
                                         <Edit className="w-3 h-3 mr-1" />
                                         Sửa
                                       </Button>
                                       <Button
                                         variant="outline"
                                         size="sm"
                                         onClick={() => handleDeleteRoom(room.id)}
                                         className="flex-1 text-red-600 hover:text-red-700 text-xs"
                                       >
                                         <Trash2 className="w-3 h-3 mr-1" />
                                         Xóa
                                       </Button>
                                     </div>
                                   </div>
                                 </CardContent>
                               </Card>
                             ))}
                           </div>
                         </div>
                       ));
                     })()}
                   </div>
                  )}
              </CardContent>
            </Card>
          </TabsContent>

          {/* Room Types Tab */}
          <TabsContent value="room-types">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center justify-between">
                  <div className="flex items-center space-x-2">
                    <Hotel className="w-5 h-5" />
                    <span>Quản lý loại phòng</span>
                  </div>
                  <Button
                    onClick={() => {
                      setEditingRoomType(null)
                      setRoomTypeForm({
                        name: "",
                        description: "",
                        base_price: "",
                        capacity: "",
                        amenities: [],
                        features: [],
                        image_url: "",
                        is_active: true
                      })
                      setShowRoomTypeForm(true)
                    }}
                    className="bg-gradient-to-r from-yellow-400 to-yellow-600 text-black hover:from-yellow-500 hover:to-yellow-700"
                  >
                    Thêm loại phòng
                  </Button>
                </CardTitle>
              </CardHeader>
              <CardContent>
                {loading ? (
                  <div className="text-center py-8">Đang tải...</div>
                ) : (
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {roomTypes.map((roomType) => (
                      <Card key={roomType.id} className="border">
                        <CardContent className="p-4">
                          <div className="flex justify-between items-start mb-3">
                            <div>
                              <h3 className="font-bold text-lg">{roomType.name}</h3>
                              <p className="text-sm text-gray-600">{roomType.description}</p>
                              <p className="text-lg font-bold text-yellow-600">
                                {formatPrice(roomType.base_price)} VNĐ/đêm
                              </p>
                            </div>
                            <Badge className={roomType.is_active ? "bg-green-100 text-green-800" : "bg-red-100 text-red-800"}>
                              {roomType.is_active ? "Hoạt động" : "Tạm dừng"}
                            </Badge>
                          </div>
                          
                          <div className="space-y-2 mb-4">
                            <div className="flex items-center space-x-2">
                              <Users className="w-4 h-4 text-gray-500" />
                              <span className="text-sm">{roomType.capacity} khách</span>
                            </div>
                            <div className="text-sm text-gray-600">
                              <strong>Tiện nghi:</strong> {roomType.amenities.slice(0, 3).join(", ")}
                              {roomType.amenities.length > 3 && "..."}
                            </div>
                            <div className="text-sm text-gray-600">
                              <strong>Đặc điểm:</strong> {roomType.features.slice(0, 2).join(", ")}
                              {roomType.features.length > 2 && "..."}
                            </div>
                          </div>

                          <div className="flex space-x-2">
                            <Button
                              variant="outline"
                              size="sm"
                              onClick={() => handleEditRoomType(roomType)}
                              className="flex-1"
                            >
                              Chỉnh sửa
                            </Button>
                            <Button
                              variant="outline"
                              size="sm"
                              onClick={() => handleDeleteRoomType(roomType.id)}
                              className="text-red-600 hover:text-red-700"
                            >
                              Xóa
                            </Button>
                          </div>
                        </CardContent>
                      </Card>
                    ))}
                  </div>
                )}
              </CardContent>
            </Card>
          </TabsContent>

          {/* Analytics Tab */}
          <TabsContent value="analytics">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center space-x-2">
                    <BarChart3 className="w-5 h-5" />
                    <span>Thống kê tổng quan</span>
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  {stats && (
                    <div className="space-y-4">
                      <div className="flex justify-between">
                        <span>Tổng đặt phòng:</span>
                        <span className="font-bold">{stats.totalBookings}</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Đặt phòng đã xác nhận:</span>
                        <span className="font-bold">{stats.confirmedBookings}</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Khách đang lưu trú:</span>
                        <span className="font-bold">{stats.checkedInBookings}</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Phòng trống:</span>
                        <span className="font-bold">{stats.availableRooms}</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Phòng đang sử dụng:</span>
                        <span className="font-bold">{stats.occupiedRooms}</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Tổng khách hàng:</span>
                        <span className="font-bold">{stats.totalCustomers}</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Tổng số phòng:</span>
                        <span className="font-bold">{stats.totalRooms}</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Tỷ lệ lấp đầy:</span>
                        <span className="font-bold text-green-600">{stats.occupancyRate}%</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Đánh giá trung bình:</span>
                        <span className="font-bold flex items-center">
                          <Star className="w-4 h-4 text-yellow-400 mr-1" />
                          {stats.averageRating ? stats.averageRating.toFixed(1) : "N/A"}
                        </span>
                      </div>
                    </div>
                  )}
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Doanh thu</CardTitle>
                </CardHeader>
                <CardContent>
                  {stats && (
                    <div className="text-center">
                      <div className="text-3xl font-bold text-green-600 mb-2">
                        {formatPrice(stats.totalRevenue)} VNĐ
                      </div>
                      <p className="text-gray-600">Tổng doanh thu từ đặt phòng</p>
                    </div>
                  )}
                </CardContent>
              </Card>
            </div>
          </TabsContent>
        </Tabs>

        {/* Room Type Form Modal */}
        {showRoomTypeForm && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
            <Card className="w-full max-w-2xl max-h-[90vh] overflow-y-auto">
              <CardHeader>
                <CardTitle>
                  {editingRoomType ? "Chỉnh sửa loại phòng" : "Thêm loại phòng mới"}
                </CardTitle>
              </CardHeader>
              <CardContent>
                <form onSubmit={handleRoomTypeSubmit} className="space-y-4">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <Label htmlFor="name">Tên loại phòng *</Label>
                      <Input
                        id="name"
                        value={roomTypeForm.name}
                        onChange={(e) => setRoomTypeForm(prev => ({ ...prev, name: e.target.value }))}
                        required
                      />
                    </div>
                    <div>
                      <Label htmlFor="base_price">Giá cơ bản (VNĐ) *</Label>
                      <Input
                        id="base_price"
                        type="number"
                        value={roomTypeForm.base_price}
                        onChange={(e) => setRoomTypeForm(prev => ({ ...prev, base_price: e.target.value }))}
                        required
                      />
                    </div>
                  </div>

                  <div>
                    <Label htmlFor="description">Mô tả *</Label>
                    <Textarea
                      id="description"
                      value={roomTypeForm.description}
                      onChange={(e) => setRoomTypeForm(prev => ({ ...prev, description: e.target.value }))}
                      required
                      rows={3}
                    />
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <Label htmlFor="capacity">Sức chứa (khách) *</Label>
                      <Input
                        id="capacity"
                        type="number"
                        value={roomTypeForm.capacity}
                        onChange={(e) => setRoomTypeForm(prev => ({ ...prev, capacity: e.target.value }))}
                        required
                      />
                    </div>
                    <div>
                      <Label htmlFor="image_url">URL hình ảnh</Label>
                      <Input
                        id="image_url"
                        value={roomTypeForm.image_url}
                        onChange={(e) => setRoomTypeForm(prev => ({ ...prev, image_url: e.target.value }))}
                        placeholder="/images/room.jpg"
                      />
                    </div>
                  </div>

                    <div>
                      <Label>Tiện nghi</Label>
                      <div className="space-y-2">
                        <select
                          onChange={(e) => {
                            if (e.target.value) {
                              addAmenity(e.target.value)
                              e.target.value = ""
                            }
                          }}
                          className="w-full p-2 border border-gray-300 rounded-md"
                        >
                          <option value="">Chọn tiện nghi để thêm</option>
                          {PREDEFINED_AMENITIES.filter(amenity => !roomTypeForm.amenities.includes(amenity)).map(amenity => (
                            <option key={amenity} value={amenity}>{amenity}</option>
                          ))}
                        </select>
                        <div className="flex flex-wrap gap-2">
                          {roomTypeForm.amenities.map((amenity, index) => (
                            <Badge key={index} className="bg-blue-100 text-blue-800 border-0">
                              {amenity}
                              <button
                                type="button"
                                onClick={() => removeAmenity(index)}
                                className="ml-1 text-blue-600 hover:text-blue-800"
                              >
                                ×
                              </button>
                            </Badge>
                          ))}
                        </div>
                      </div>
                    </div>

                  <div>
                    <Label>Đặc điểm nổi bật</Label>
                    <div className="space-y-2">
                      <select
                        onChange={(e) => {
                          if (e.target.value) {
                            addFeature(e.target.value)
                            e.target.value = ""
                          }
                        }}
                        className="w-full p-2 border border-gray-300 rounded-md"
                      >
                        <option value="">Chọn đặc điểm để thêm</option>
                        {PREDEFINED_FEATURES.filter(feature => !roomTypeForm.features.includes(feature)).map(feature => (
                          <option key={feature} value={feature}>{feature}</option>
                        ))}
                      </select>
                      <div className="flex flex-wrap gap-2">
                        {roomTypeForm.features.map((feature, index) => (
                          <Badge key={index} className="bg-green-100 text-green-800 border-0">
                            {feature}
                            <button
                              type="button"
                              onClick={() => removeFeature(index)}
                              className="ml-1 text-green-600 hover:text-green-800"
                            >
                              ×
                            </button>
                          </Badge>
                        ))}
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center space-x-2">
                    <input
                      type="checkbox"
                      id="is_active"
                      checked={roomTypeForm.is_active}
                      onChange={(e) => setRoomTypeForm(prev => ({ ...prev, is_active: e.target.checked }))}
                    />
                    <Label htmlFor="is_active">Loại phòng đang hoạt động</Label>
                  </div>

                  <div className="flex space-x-4 pt-4">
                    <Button
                      type="submit"
                      className="flex-1 bg-gradient-to-r from-yellow-400 to-yellow-600 text-black hover:from-yellow-500 hover:to-yellow-700"
                    >
                      {editingRoomType ? "Cập nhật" : "Tạo mới"}
                    </Button>
                    <Button
                      type="button"
                      variant="outline"
                      onClick={() => {
                        setShowRoomTypeForm(false)
                        setEditingRoomType(null)
                      }}
                      className="flex-1"
                    >
                      Hủy
                    </Button>
                  </div>
                </form>
              </CardContent>
            </Card>
            </div>
          )}

          {/* Room Edit/Create Modal */}
          {showRoomForm && (
            <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
              <Card className="w-full max-w-md mx-4">
                <CardHeader>
                  <CardTitle>{editingRoom ? 'Chỉnh sửa phòng' : 'Thêm phòng mới'}</CardTitle>
                </CardHeader>
                <CardContent>
                  <form onSubmit={handleSaveRoom} className="space-y-4">
                    <div>
                      <Label htmlFor="room_number">Số phòng *</Label>
                      <Input
                        id="room_number"
                        value={roomForm.room_number}
                        onChange={(e) => setRoomForm(prev => ({ ...prev, room_number: e.target.value }))}
                        required
                        placeholder="VD: 201, 301, 401"
                      />
                    </div>

                    <div>
                      <Label htmlFor="room_type_id">Loại phòng *</Label>
                      <select
                        id="room_type_id"
                        value={roomForm.room_type_id}
                        onChange={(e) => setRoomForm(prev => ({ ...prev, room_type_id: e.target.value }))}
                        className="w-full p-2 border border-gray-300 rounded-md"
                        required
                      >
                        <option value="">Chọn loại phòng</option>
                        {roomTypes.map(roomType => (
                          <option key={roomType.id} value={roomType.id}>
                            {roomType.name}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <Label htmlFor="floor">Tầng *</Label>
                      <Input
                        id="floor"
                        type="number"
                        value={roomForm.floor}
                        onChange={(e) => setRoomForm(prev => ({ ...prev, floor: e.target.value }))}
                        required
                        min="1"
                        max="20"
                      />
                    </div>

                    <div>
                      <Label htmlFor="status">Trạng thái</Label>
                      <select
                        id="status"
                        value={roomForm.status}
                        onChange={(e) => setRoomForm(prev => ({ ...prev, status: e.target.value }))}
                        className="w-full p-2 border border-gray-300 rounded-md"
                      >
                        <option value="available">Có sẵn</option>
                        <option value="occupied">Đang sử dụng</option>
                        <option value="maintenance">Bảo trì</option>
                        <option value="cleaning">Đang dọn dẹp</option>
                      </select>
                    </div>

                    <div>
                      <Label htmlFor="view_type">Loại view</Label>
                      <select
                        id="view_type"
                        value={roomForm.view_type}
                        onChange={(e) => setRoomForm(prev => ({ ...prev, view_type: e.target.value }))}
                        className="w-full p-2 border border-gray-300 rounded-md"
                      >
                        <option value="">Chọn loại view</option>
                        <option value="City View">City View</option>
                        <option value="Ocean View">Ocean View</option>
                        <option value="Mountain View">Mountain View</option>
                        <option value="Garden View">Garden View</option>
                        <option value="Pool View">Pool View</option>
                      </select>
                    </div>

                    <div>
                      <Label>Tiện nghi</Label>
                      <div className="space-y-2">
                        <select
                          onChange={(e) => {
                            if (e.target.value) {
                              addRoomAmenity(e.target.value)
                              e.target.value = ""
                            }
                          }}
                          className="w-full p-2 border border-gray-300 rounded-md"
                        >
                          <option value="">Chọn tiện nghi để thêm</option>
                          {PREDEFINED_AMENITIES.filter(amenity => !selectedAmenities.includes(amenity)).map(amenity => (
                            <option key={amenity} value={amenity}>{amenity}</option>
                          ))}
                        </select>
                        <div className="flex flex-wrap gap-2">
                          {selectedAmenities.map((amenity, index) => (
                            <Badge key={index} className="bg-blue-100 text-blue-800 border-0">
                              {amenity}
                              <button
                                type="button"
                                onClick={() => removeRoomAmenity(amenity)}
                                className="ml-1 text-blue-600 hover:text-blue-800"
                              >
                                ×
                              </button>
                            </Badge>
                          ))}
                        </div>
                      </div>
                    </div>

                    <div>
                      <Label>Đặc điểm nổi bật</Label>
                      <div className="space-y-2">
                        <select
                          onChange={(e) => {
                            if (e.target.value) {
                              addRoomFeature(e.target.value)
                              e.target.value = ""
                            }
                          }}
                          className="w-full p-2 border border-gray-300 rounded-md"
                        >
                          <option value="">Chọn đặc điểm để thêm</option>
                          {PREDEFINED_FEATURES.filter(feature => !selectedFeatures.includes(feature)).map(feature => (
                            <option key={feature} value={feature}>{feature}</option>
                          ))}
                        </select>
                        <div className="flex flex-wrap gap-2">
                          {selectedFeatures.map((feature, index) => (
                            <Badge key={index} className="bg-green-100 text-green-800 border-0">
                              {feature}
                              <button
                                type="button"
                                onClick={() => removeRoomFeature(feature)}
                                className="ml-1 text-green-600 hover:text-green-800"
                              >
                                ×
                              </button>
                            </Badge>
                          ))}
                        </div>
                      </div>
                    </div>

                    <div className="flex space-x-4 pt-4">
                      <Button
                        type="submit"
                        className="flex-1 bg-gradient-to-r from-green-400 to-green-600 text-white hover:from-green-500 hover:to-green-700"
                      >
                        {editingRoom ? 'Cập nhật' : 'Tạo mới'}
                      </Button>
                      <Button
                        type="button"
                        variant="outline"
                        onClick={() => {
                          setShowRoomForm(false)
                          setEditingRoom(null)
                        }}
                        className="flex-1"
                      >
                        Hủy
                      </Button>
                    </div>
                  </form>
                </CardContent>
              </Card>
            </div>
          )}

          {/* Customer Edit Modal */}
          {showCustomerForm && (
            <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
              <Card className="w-full max-w-md mx-4">
                <CardHeader>
                  <CardTitle>Chỉnh sửa thông tin khách hàng</CardTitle>
                </CardHeader>
                <CardContent>
                  <form onSubmit={handleSaveCustomer} className="space-y-4">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <Label htmlFor="first_name">Tên *</Label>
                        <Input
                          id="first_name"
                          value={customerForm.first_name}
                          onChange={(e) => setCustomerForm(prev => ({ ...prev, first_name: e.target.value }))}
                          required
                        />
                      </div>
                      <div>
                        <Label htmlFor="last_name">Họ *</Label>
                        <Input
                          id="last_name"
                          value={customerForm.last_name}
                          onChange={(e) => setCustomerForm(prev => ({ ...prev, last_name: e.target.value }))}
                          required
                        />
                      </div>
                    </div>

                    <div>
                      <Label htmlFor="email">Email *</Label>
                      <Input
                        id="email"
                        type="email"
                        value={customerForm.email}
                        onChange={(e) => setCustomerForm(prev => ({ ...prev, email: e.target.value }))}
                        required
                      />
                    </div>

                    <div>
                      <Label htmlFor="phone">Số điện thoại *</Label>
                      <Input
                        id="phone"
                        value={customerForm.phone}
                        onChange={(e) => setCustomerForm(prev => ({ ...prev, phone: e.target.value }))}
                        required
                        placeholder="VD: 0123456789"
                      />
                    </div>

                    <div>
                      <Label htmlFor="customer_type">Loại khách hàng</Label>
                      <select
                        id="customer_type"
                        value={customerForm.customer_type}
                        onChange={(e) => setCustomerForm(prev => ({ ...prev, customer_type: e.target.value }))}
                        className="w-full p-2 border border-gray-300 rounded-md"
                      >
                        <option value="regular">Thường</option>
                        <option value="vip">VIP</option>
                        <option value="corporate">Doanh nghiệp</option>
                      </select>
                    </div>

                    <div className="flex space-x-4 pt-4">
                      <Button
                        type="submit"
                        className="flex-1 bg-gradient-to-r from-blue-400 to-blue-600 text-white hover:from-blue-500 hover:to-blue-700"
                      >
                        Cập nhật
                      </Button>
                      <Button
                        type="button"
                        variant="outline"
                        onClick={() => {
                          setShowCustomerForm(false)
                          setEditingCustomer(null)
                          setCustomerForm({
                            first_name: "",
                            last_name: "",
                            email: "",
                            phone: "",
                            customer_type: "regular"
                          })
                        }}
                        className="flex-1"
                      >
                        Hủy
                      </Button>
                    </div>
                  </form>
                </CardContent>
              </Card>
            </div>
          )}
        </div>
      </div>
  )
}
