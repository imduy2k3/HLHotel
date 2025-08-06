"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Badge } from "@/components/ui/badge"
import { Users, Calendar, DollarSign, Star, Hotel, Settings, BarChart3, Eye, Edit, Trash2, Plus, LogOut } from 'lucide-react'

interface DashboardStats {
  confirmed_bookings: number
  checked_in_bookings: number
  available_rooms: number
  occupied_rooms: number
  total_customers: number
  total_revenue: number
  average_rating: number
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
  loyalty_points: number
  created_at: string
}

interface Room {
  id: number
  room_number: string
  room_type: string
  floor: number
  status: string
  current_status: string
  view_type: string
}

export default function AdminPage() {
  const [isAuthenticated, setIsAuthenticated] = useState(false)
  const [username, setUsername] = useState("")
  const [password, setPassword] = useState("")
  const [stats, setStats] = useState<DashboardStats | null>(null)
  const [bookings, setBookings] = useState<Booking[]>([])
  const [customers, setCustomers] = useState<Customer[]>([])
  const [rooms, setRooms] = useState<Room[]>([])
  const [loading, setLoading] = useState(false)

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
        setBookings(bookingsData.bookings)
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
    } catch (error) {
      console.error("Error loading dashboard data:", error)
    } finally {
      setLoading(false)
    }
  }

  const updateBookingStatus = async (bookingId: number, status: string) => {
    try {
      const response = await fetch("/api/admin/bookings", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ bookingId, status }),
      })

      if (response.ok) {
        loadDashboardData()
        alert("Cập nhật trạng thái thành công!")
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
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            <Card>
              <CardContent className="p-6">
                <div className="flex items-center">
                  <div className="p-2 bg-blue-100 rounded-lg">
                    <Calendar className="w-6 h-6 text-blue-600" />
                  </div>
                  <div className="ml-4">
                    <p className="text-sm font-medium text-gray-600">Đặt phòng đã xác nhận</p>
                    <p className="text-2xl font-bold text-gray-900">{stats.confirmed_bookings}</p>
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
                    <p className="text-2xl font-bold text-gray-900">{stats.available_rooms}</p>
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
                    <p className="text-2xl font-bold text-gray-900">{stats.total_customers}</p>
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
                    <p className="text-2xl font-bold text-gray-900">{formatPrice(stats.total_revenue)} VNĐ</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        )}

        {/* Main Content */}
        <Tabs defaultValue="bookings" className="space-y-6">
          <TabsList className="grid w-full grid-cols-4">
            <TabsTrigger value="bookings">Đặt phòng</TabsTrigger>
            <TabsTrigger value="customers">Khách hàng</TabsTrigger>
            <TabsTrigger value="rooms">Phòng</TabsTrigger>
            <TabsTrigger value="analytics">Thống kê</TabsTrigger>
          </TabsList>

          {/* Bookings Tab */}
          <TabsContent value="bookings">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <Calendar className="w-5 h-5" />
                  <span>Quản lý đặt phòng</span>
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
                )}
              </CardContent>
            </Card>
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
                          <th className="text-left py-3 px-4">Điểm tích lũy</th>
                          <th className="text-left py-3 px-4">Ngày tạo</th>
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
                            <td className="py-3 px-4">{customer.loyalty_points}</td>
                            <td className="py-3 px-4">
                              {new Date(customer.created_at).toLocaleDateString("vi-VN")}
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
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
                    {rooms.map((room) => (
                      <Card key={room.id} className="border">
                        <CardContent className="p-4">
                          <div className="flex justify-between items-start mb-2">
                            <div>
                              <h3 className="font-bold text-lg">Phòng {room.room_number}</h3>
                              <p className="text-sm text-gray-600">{room.room_type}</p>
                              <p className="text-xs text-gray-500">Tầng {room.floor}</p>
                            </div>
                            {getStatusBadge(room.status)}
                          </div>
                          <div className="mt-3">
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
                        <span>Đặt phòng đã xác nhận:</span>
                        <span className="font-bold">{stats.confirmed_bookings}</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Khách đang lưu trú:</span>
                        <span className="font-bold">{stats.checked_in_bookings}</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Phòng trống:</span>
                        <span className="font-bold">{stats.available_rooms}</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Phòng đang sử dụng:</span>
                        <span className="font-bold">{stats.occupied_rooms}</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Tổng khách hàng:</span>
                        <span className="font-bold">{stats.total_customers}</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Đánh giá trung bình:</span>
                        <span className="font-bold flex items-center">
                          <Star className="w-4 h-4 text-yellow-400 mr-1" />
                          {stats.average_rating ? stats.average_rating.toFixed(1) : "N/A"}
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
                        {formatPrice(stats.total_revenue)} VNĐ
                      </div>
                      <p className="text-gray-600">Tổng doanh thu từ đặt phòng</p>
                    </div>
                  )}
                </CardContent>
              </Card>
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  )
}
