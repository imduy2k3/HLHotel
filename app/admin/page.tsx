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
<<<<<<< Updated upstream
  image_url: string
=======
  images: string[]
  image_url?: string
>>>>>>> Stashed changes
  is_active: boolean
  created_at: string
  updated_at: string
}

<<<<<<< Updated upstream
// BookingTable Component
function BookingTable({ bookings, updateBookingStatus, formatPrice, getStatusBadge }: {
  bookings: Booking[]
  updateBookingStatus: (id: number, status: string) => void
  formatPrice: (price: number) => string
  getStatusBadge: (status: string) => JSX.Element
}) {
  if (bookings.length === 0) {
=======
interface Analytics {
  overview: {
    totalBookings: number
    confirmedBookings: number
    pendingBookings: number
    cancelledBookings: number
    totalRevenue: number
    confirmedRevenue: number
    avgBookingValue: number
    occupancyRate: number
    averageDailyRate: number
  }
  rooms: {
    totalRooms: number
    availableRooms: number
    occupiedRooms: number
    maintenanceRooms: number
    cleaningRooms: number
  }
  customers: {
    totalCustomers: number
    regularCustomers: number
    vipCustomers: number
    corporateCustomers: number
    avgLoyaltyPoints: number
  }
  revenueByRoomType: any[]
  monthlyTrend: any[]
  statusDistribution: any[]
}

export default function AdminPage() {
  const router = useRouter()
  const [isAuthenticated, setIsAuthenticated] = useState(false)
  const [isLoading, setIsLoading] = useState(true)
  const [user, setUser] = useState<any>(null)
  
  const [bookings, setBookings] = useState<Booking[]>([])
  const [allBookings, setAllBookings] = useState<Booking[]>([])
  const [customers, setCustomers] = useState<Customer[]>([])
  const [rooms, setRooms] = useState<Room[]>([])
  const [roomTypes, setRoomTypes] = useState<RoomType[]>([])
  const [analytics, setAnalytics] = useState<Analytics | null>(null)
  const [loading, setLoading] = useState(true)
  const [activeTab, setActiveTab] = useState("bookings")
  const [bookingStatusFilter, setBookingStatusFilter] = useState<string>("all")
  const [selectedStatus, setSelectedStatus] = useState<string>("all")
  const [searchTerm, setSearchTerm] = useState("")
  const [showAddRoomDialog, setShowAddRoomDialog] = useState(false)
  const [showAddRoomTypeDialog, setShowAddRoomTypeDialog] = useState(false)
  const [newRoom, setNewRoom] = useState({
    room_number: '',
    room_type_id: '',
    floor: '',
    status: 'available',
    view_type: ''
  })
  const [newRoomType, setNewRoomType] = useState({
    name: '',
    name_en: '',
    description: '',
    description_en: '',
    base_price: '',
    amenities: [] as string[],
    features: [] as string[],
    images: [] as string[],
    image_url: ''
  })
  const [editingRoomType, setEditingRoomType] = useState<any>(null)
  const [showEditRoomTypeDialog, setShowEditRoomTypeDialog] = useState(false)
  const [availableRooms, setAvailableRooms] = useState<any[]>([])
  const [showRoomAssignmentDialog, setShowRoomAssignmentDialog] = useState(false)
  const [selectedBooking, setSelectedBooking] = useState<any>(null)
  const [editingRoom, setEditingRoom] = useState<any>(null)
  const [showEditRoomDialog, setShowEditRoomDialog] = useState(false)
  const [showAddBookingDialog, setShowAddBookingDialog] = useState(false)
  const [showEditBookingDialog, setShowEditBookingDialog] = useState(false)
  const [editingBooking, setEditingBooking] = useState<any>(null)
  const [showAddCustomerDialog, setShowAddCustomerDialog] = useState(false)
  const [showEditCustomerDialog, setShowEditCustomerDialog] = useState(false)
  const [editingCustomer, setEditingCustomer] = useState<any>(null)
  const [bookingPage, setBookingPage] = useState(1)
  const [bookingTotalPages, setBookingTotalPages] = useState(1)
  const [bookingTotal, setBookingTotal] = useState(0)
  const [newBooking, setNewBooking] = useState({
    customer_id: '',
    check_in_date: '',
    check_out_date: '',
    adults: 1,
    children: 0,
    total_amount: '',
    status: 'pending',
    special_requests: ''
  })
  const [newCustomer, setNewCustomer] = useState({
    first_name: '',
    last_name: '',
    email: '',
    phone: '',
    nationality: '',
    id_number: '',
    address: '',
    city: '',
    country: '',
    customer_type: 'regular'
  })

  // Authentication check
  useEffect(() => {
    const checkAuth = async () => {
      // Check if we're in browser environment
      if (typeof window === 'undefined') {
        setIsLoading(false)
        return
      }
      
      const token = localStorage.getItem('admin_token')
      if (!token) {
        router.push('/admin/login')
        return
      }

      try {
        const response = await fetch('/api/admin/auth/verify', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({ token }),
        })

        const data = await response.json()
        if (data.success) {
          setIsAuthenticated(true)
          setUser(data.user)
        } else {
          localStorage.removeItem('admin_token')
          localStorage.removeItem('admin_user')
          router.push('/admin/login')
        }
      } catch (error) {
        console.error('Auth check error:', error)
        localStorage.removeItem('admin_token')
        localStorage.removeItem('admin_user')
        router.push('/admin/login')
      } finally {
        setIsLoading(false)
      }
    }

    checkAuth()
  }, [router])

  // Fetch data from API
  const fetchBookings = async (status?: string) => {
    try {
      const params = new URLSearchParams()
      if (status && status !== 'all') params.append('status', status)
      const response = await fetch(`/api/admin/bookings?${params}`)
      const data = await response.json()
      if (data.success) {
        setBookings(data.data)
      }
    } catch (error) {
      console.error('Error fetching bookings:', error)
    }
  }

  // Fetch all bookings for tab counts
  const fetchAllBookings = async () => {
    try {
      const response = await fetch('/api/admin/bookings?limit=100')
      const data = await response.json()
      if (data.success) {
        setAllBookings(data.data)
        setBookings(data.data)
      }
    } catch (error) {
      console.error('Error fetching all bookings:', error)
    }
  }

  // Fetch bookings by sub tab
  const fetchBookingsBySubTab = async (subTab: string, page: number = 1) => {
    try {
      const params = new URLSearchParams()
      if (subTab && subTab !== 'all') {
        params.append('status', subTab)
      }
      params.append('page', page.toString())
      params.append('limit', '10') // 10 bookings per page
      const response = await fetch(`/api/admin/bookings?${params}`)
      const data = await response.json()
      if (data.success) {
        setBookings(data.data)
        setBookingTotalPages(data.totalPages || 1)
        setBookingTotal(data.total || 0)
        setBookingPage(page)
      }
    } catch (error) {
      console.error('Error fetching bookings by sub tab:', error)
    }
  }

  const fetchCustomers = async (search?: string) => {
    try {
      const params = new URLSearchParams()
      if (search) params.append('search', search)
      const response = await fetch(`/api/admin/customers?${params}`)
      const data = await response.json()
      if (data.success) {
        setCustomers(data.data)
      }
    } catch (error) {
      console.error('Error fetching customers:', error)
    }
  }

  const fetchRooms = async (status?: string) => {
    try {
      const params = new URLSearchParams()
      if (status && status !== 'all') params.append('status', status)
      params.append('limit', '100') // Get all rooms (increase limit)
      const response = await fetch(`/api/admin/rooms?${params}`)
      const data = await response.json()
      if (data.success) {
        setRooms(data.data)
      }
    } catch (error) {
      console.error('Error fetching rooms:', error)
    }
  }

  const fetchRoomTypes = async () => {
    try {
      const response = await fetch('/api/admin/room-types?limit=100')
      const data = await response.json()
      if (data.success) {
        setRoomTypes(data.data)
      }
    } catch (error) {
      console.error('Error fetching room types:', error)
    }
  }

  const fetchAnalytics = async () => {
    try {
      const response = await fetch('/api/admin/analytics')
      const data = await response.json()
      if (data.success) {
        setAnalytics(data.data)
      }
    } catch (error) {
      console.error('Error fetching analytics:', error)
    }
  }

  useEffect(() => {
    const loadData = async () => {
      setLoading(true)
      await Promise.all([
        fetchAllBookings(),
        fetchCustomers(),
        fetchRooms(),
        fetchRoomTypes(),
        fetchAnalytics()
      ])
      setLoading(false)
    }
    loadData()
  }, [])

  useEffect(() => {
    if (activeTab === "customers") {
      fetchCustomers(searchTerm)
    } else if (activeTab === "rooms") {
      fetchRooms(selectedStatus)
    } else if (activeTab === "bookings") {
      setBookingPage(1) // Reset to first page when filter changes
      fetchBookingsBySubTab(bookingStatusFilter, 1)
    }
  }, [activeTab, selectedStatus, searchTerm, bookingStatusFilter])

  // Handle adding new room
  const handleAddRoom = async () => {
    try {
      const response = await fetch('/api/admin/rooms', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          room_number: newRoom.room_number,
          room_type_id: parseInt(newRoom.room_type_id),
          floor: parseInt(newRoom.floor),
          status: newRoom.status,
          view_type: newRoom.view_type || null
        }),
      })

      const data = await response.json()
      if (data.success) {
        setShowAddRoomDialog(false)
        setNewRoom({
          room_number: '',
          room_type_id: '',
          floor: '',
          status: 'available',
          view_type: ''
        })
        fetchRooms(selectedStatus)
      } else {
        alert('Lỗi khi thêm phòng: ' + data.error)
      }
    } catch (error) {
      console.error('Error adding room:', error)
      alert('Lỗi khi thêm phòng')
    }
  }

  // Handle adding new room type
  const handleAddRoomType = async () => {
    try {
      const response = await fetch('/api/admin/room-types', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          name: newRoomType.name,
          name_en: newRoomType.name_en,
          description: newRoomType.description || null,
          description_en: newRoomType.description_en || null,
          base_price: parseFloat(newRoomType.base_price),
          amenities: newRoomType.amenities,
          features: newRoomType.features,
          images: newRoomType.images
        }),
      })

      const data = await response.json()
      if (data.success) {
        setShowAddRoomTypeDialog(false)
        setNewRoomType({
          name: '',
          name_en: '',
          description: '',
          description_en: '',
          base_price: '',
          amenities: [],
          features: [],
          images: [],
          image_url: ''
        })
        fetchRoomTypes()
      } else {
        alert('Lỗi khi thêm loại phòng: ' + data.error)
      }
    } catch (error) {
      console.error('Error adding room type:', error)
      alert('Lỗi khi thêm loại phòng')
    }
  }

  // Handle editing room type
  const handleEditRoomType = async () => {
    try {
      const response = await fetch('/api/admin/room-types', {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          id: editingRoomType.id,
          name: editingRoomType.name,
          name_en: editingRoomType.name_en,
          description: editingRoomType.description || null,
          description_en: editingRoomType.description_en || null,
          base_price: parseFloat(editingRoomType.base_price),
          amenities: editingRoomType.amenities,
          features: editingRoomType.features,
          images: editingRoomType.images
        }),
      })

      const data = await response.json()
      if (data.success) {
        setShowEditRoomTypeDialog(false)
        setEditingRoomType(null)
        fetchRoomTypes()
      } else {
        alert('Lỗi khi sửa loại phòng: ' + data.error)
      }
    } catch (error) {
      console.error('Error editing room type:', error)
      alert('Lỗi khi sửa loại phòng')
    }
  }

  // Open edit room type dialog
  const openEditRoomTypeDialog = (roomType: any) => {
    setEditingRoomType({ ...roomType, image_url: roomType.image_url || '' })
    setShowEditRoomTypeDialog(true)
  }

  // Handle editing room
  const handleEditRoom = async () => {
    try {
      const response = await fetch('/api/admin/rooms', {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(editingRoom),
      })

      const data = await response.json()
      if (data.success) {
        setShowEditRoomDialog(false)
        setEditingRoom(null)
        fetchRooms(selectedStatus)
        alert('Cập nhật phòng thành công!')
      } else {
        alert('Lỗi khi cập nhật phòng: ' + data.error)
      }
    } catch (error) {
      console.error('Error editing room:', error)
      alert('Lỗi khi cập nhật phòng')
    }
  }

  // Handle deleting room
  const handleDeleteRoom = async (roomId: number) => {
    if (!confirm('Bạn có chắc chắn muốn xóa phòng này?')) {
      return
    }

    try {
      const response = await fetch(`/api/admin/rooms?id=${roomId}`, {
        method: 'DELETE',
      })

      const data = await response.json()
      if (data.success) {
        fetchRooms(selectedStatus)
        alert('Xóa phòng thành công!')
      } else {
        alert('Lỗi khi xóa phòng: ' + data.error)
      }
    } catch (error) {
      console.error('Error deleting room:', error)
      alert('Lỗi khi xóa phòng')
    }
  }

  // Open edit room dialog
  const openEditRoomDialog = (room: any) => {
    setEditingRoom({ ...room })
    setShowEditRoomDialog(true)
  }

  // Handle adding new booking
  const handleAddBooking = async () => {
    try {
      const response = await fetch('/api/admin/bookings', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(newBooking)
      })

      const data = await response.json()
      if (data.success) {
        setShowAddBookingDialog(false)
        setNewBooking({
          customer_id: '',
          check_in_date: '',
          check_out_date: '',
          adults: 1,
          children: 0,
          total_amount: '',
          status: 'pending',
          special_requests: ''
        })
        fetchAllBookings()
        fetchBookingsBySubTab(bookingStatusFilter, bookingPage)
        alert('Thêm đặt phòng thành công!')
      } else {
        alert('Lỗi khi thêm đặt phòng: ' + data.error)
      }
    } catch (error) {
      console.error('Error adding booking:', error)
      alert('Lỗi khi thêm đặt phòng')
    }
  }

  // Handle editing booking
  const handleEditBooking = async () => {
    try {
      const response = await fetch('/api/admin/bookings', {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          id: editingBooking.id,
          ...editingBooking
        })
      })

      const data = await response.json()
      if (data.success) {
        setShowEditBookingDialog(false)
        setEditingBooking(null)
        fetchAllBookings()
        fetchBookingsBySubTab(bookingStatusFilter, bookingPage)
        alert('Cập nhật đặt phòng thành công!')
      } else {
        alert('Lỗi khi cập nhật đặt phòng: ' + data.error)
      }
    } catch (error) {
      console.error('Error updating booking:', error)
      alert('Lỗi khi cập nhật đặt phòng')
    }
  }

  // Open edit booking dialog
  const openEditBookingDialog = (booking: any) => {
    setEditingBooking({ ...booking })
    setShowEditBookingDialog(true)
  }

  // Handle adding new customer
  const handleAddCustomer = async () => {
    try {
      const response = await fetch('/api/admin/customers', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(newCustomer)
      })

      const data = await response.json()
      if (data.success) {
        setShowAddCustomerDialog(false)
        setNewCustomer({
          first_name: '',
          last_name: '',
          email: '',
          phone: '',
          nationality: '',
          id_number: '',
          address: '',
          city: '',
          country: '',
          customer_type: 'regular'
        })
        fetchCustomers(searchTerm)
        alert('Thêm khách hàng thành công!')
      } else {
        alert('Lỗi khi thêm khách hàng: ' + data.error)
      }
    } catch (error) {
      console.error('Error adding customer:', error)
      alert('Lỗi khi thêm khách hàng')
    }
  }

  // Handle editing customer
  const handleEditCustomer = async () => {
    try {
      const response = await fetch('/api/admin/customers', {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          id: editingCustomer.id,
          ...editingCustomer
        })
      })

      const data = await response.json()
      if (data.success) {
        setShowEditCustomerDialog(false)
        setEditingCustomer(null)
        fetchCustomers(searchTerm)
        alert('Cập nhật khách hàng thành công!')
      } else {
        alert('Lỗi khi cập nhật khách hàng: ' + data.error)
      }
    } catch (error) {
      console.error('Error updating customer:', error)
      alert('Lỗi khi cập nhật khách hàng')
    }
  }

  // Open edit customer dialog
  const openEditCustomerDialog = (customer: any) => {
    setEditingCustomer({ ...customer })
    setShowEditCustomerDialog(true)
  }

  // Handle booking pagination
  const handleBookingPageChange = (newPage: number) => {
    fetchBookingsBySubTab(bookingStatusFilter, newPage)
  }

  // Group rooms by floor
  const roomsByFloor = rooms.reduce((acc, room) => {
    const floor = room.floor
    if (!acc[floor]) {
      acc[floor] = []
    }
    acc[floor].push(room)
    return acc
  }, {} as Record<number, Room[]>)

  // Handle quick status update
  const handleStatusUpdate = async (bookingId: number, newStatus: string) => {
    try {
      const response = await fetch('/api/admin/bookings', {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          id: bookingId,
          status: newStatus
        }),
      })

      const data = await response.json()
      if (data.success) {
        fetchAllBookings()
        fetchBookingsBySubTab(bookingStatusFilter, bookingPage)
      } else {
        alert('Lỗi khi cập nhật trạng thái: ' + data.error)
      }
    } catch (error) {
      console.error('Error updating status:', error)
      alert('Lỗi khi cập nhật trạng thái')
    }
  }

  // Handle room assignment
  const handleRoomAssignment = async (bookingId: number, roomId: number) => {
    try {
      const response = await fetch('/api/admin/bookings', {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          id: bookingId,
          roomId: roomId
        }),
      })

      const data = await response.json()
      if (data.success) {
        setShowRoomAssignmentDialog(false)
        setSelectedBooking(null)
        fetchAllBookings()
        fetchBookingsBySubTab(bookingStatusFilter, bookingPage)
        alert('Gán phòng thành công!')
      } else {
        alert('Lỗi khi gán phòng: ' + data.error)
      }
    } catch (error) {
      console.error('Error assigning room:', error)
      alert('Lỗi khi gán phòng: ' + (error instanceof Error ? error.message : 'Unknown error'))
    }
  }

  // Fetch available rooms for assignment
  const fetchAvailableRooms = async (roomTypeId: number, checkInDate: string, checkOutDate: string) => {
    try {
      const response = await fetch(`/api/admin/available-rooms?roomTypeId=${roomTypeId}&checkInDate=${checkInDate}&checkOutDate=${checkOutDate}`)
      const data = await response.json()
      if (data.success) {
        setAvailableRooms(data.data)
      }
    } catch (error) {
      console.error('Error fetching available rooms:', error)
    }
  }

  // Open room assignment dialog
  const openRoomAssignmentDialog = (booking: any) => {
    setSelectedBooking(booking)
    fetchAvailableRooms(booking.room_type_id, booking.check_in_date, booking.check_out_date)
    setShowRoomAssignmentDialog(true)
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'confirmed': return 'bg-green-100 text-green-800'
      case 'pending': return 'bg-yellow-100 text-yellow-800'
      case 'cancelled': return 'bg-red-100 text-red-800'
      case 'checked_in': return 'bg-blue-100 text-blue-800'
      case 'checked_out': return 'bg-gray-100 text-gray-800'
      case 'available': return 'bg-green-100 text-green-800'
      case 'occupied': return 'bg-red-100 text-red-800'
      case 'maintenance': return 'bg-orange-100 text-orange-800'
      case 'cleaning': return 'bg-purple-100 text-purple-800'
      case 'regular': return 'bg-blue-100 text-blue-800'
      case 'vip': return 'bg-yellow-100 text-yellow-800'
      case 'corporate': return 'bg-purple-100 text-purple-800'
      default: return 'bg-gray-100 text-gray-800'
    }
  }

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'confirmed': return <CheckCircle className="w-4 h-4" />
      case 'pending': return <Clock className="w-4 h-4" />
      case 'cancelled': return <XCircle className="w-4 h-4" />
      case 'checked_in': return <UserCheck className="w-4 h-4" />
      case 'checked_out': return <CheckCircle className="w-4 h-4" />
      default: return null
    }
  }

  const getStatusText = (status: string) => {
    switch (status) {
      case 'pending': return 'Chờ xác nhận'
      case 'confirmed': return 'Đã xác nhận'
      case 'checked_in': return 'Đã nhận phòng'
      case 'checked_out': return 'Đã trả phòng'
      case 'cancelled': return 'Đã hủy'
      case 'available': return 'Trống'
      case 'occupied': return 'Có khách'
      case 'maintenance': return 'Bảo trì'
      case 'cleaning': return 'Đang dọn'
      case 'regular': return 'Thường'
      case 'vip': return 'VIP'
      case 'corporate': return 'Doanh nghiệp'
      default: return status
    }
  }

  const stats = analytics ? [
    {
      title: "Tổng đặt phòng",
      value: analytics.overview.totalBookings.toString(),
      icon: Calendar,
      color: "text-blue-600"
    },
    {
      title: "Doanh thu",
      value: `${analytics.overview.totalRevenue.toLocaleString()} VNĐ`,
      icon: DollarSign,
      color: "text-green-600"
    },
    {
      title: "Phòng trống",
      value: analytics.rooms.availableRooms.toString(),
      icon: Bed,
      color: "text-purple-600"
    },
    {
      title: "Tỷ lệ lấp đầy",
      value: `${analytics.overview.occupancyRate}%`,
      icon: TrendingUp,
      color: "text-orange-600"
    }
  ] : []

  // Show loading screen while checking authentication
  if (isLoading) {
>>>>>>> Stashed changes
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
<<<<<<< Updated upstream
              <h1 className="text-2xl font-bold text-gray-900">🏨 Admin Dashboard</h1>
              <span className="text-sm text-gray-500">Hoa Lu City Hotel</span>
=======
              <Link href="/" className="text-yellow-600 hover:text-yellow-700 font-bold text-xl">
                ← Quay lại trang chủ
              </Link>
              <h1 className="text-2xl font-bold text-gray-900">Quản lý khách sạn</h1>
            </div>
            <div className="flex items-center space-x-4">
              <span className="text-sm text-gray-600">Xin chào, {user?.name || 'Admin'}</span>
              <div className="w-8 h-8 bg-yellow-600 rounded-full flex items-center justify-center">
                <Users className="w-4 h-4 text-white" />
              </div>
              <Button
                variant="outline"
                size="sm"
                onClick={() => {
                  if (typeof window !== 'undefined') {
                    localStorage.removeItem('admin_token')
                    localStorage.removeItem('admin_user')
                  }
                  router.push('/admin/login')
                }}
                className="text-red-600 border-red-200 hover:bg-red-50"
              >
                Đăng xuất
              </Button>
>>>>>>> Stashed changes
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
<<<<<<< Updated upstream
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
=======
          <TabsContent value="bookings" className="space-y-6">
            <Card>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <CardTitle>Quản lý đơn đặt phòng</CardTitle>
                  <Button 
                    className="bg-yellow-600 hover:bg-yellow-700"
                    onClick={() => setShowAddBookingDialog(true)}
                  >
                    <Plus className="w-4 h-4 mr-2" />
                    Thêm đặt phòng
                  </Button>
                </div>
              </CardHeader>
              <CardContent>
                {/* Booking Filter */}
                <div className="mb-6">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-4">
                      <Select value={bookingStatusFilter} onValueChange={setBookingStatusFilter}>
                        <SelectTrigger className="w-48">
                          <SelectValue placeholder="Lọc theo trạng thái" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="all">Tất cả đơn đặt phòng</SelectItem>
                          <SelectItem value="pending">Chờ xác nhận ({allBookings.filter(b => b.status === 'pending').length})</SelectItem>
                          <SelectItem value="confirmed">Đã xác nhận ({allBookings.filter(b => b.status === 'confirmed').length})</SelectItem>
                          <SelectItem value="checked_in">Đã nhận phòng ({allBookings.filter(b => b.status === 'checked_in').length})</SelectItem>
                          <SelectItem value="checked_out">Đã trả phòng ({allBookings.filter(b => b.status === 'checked_out').length})</SelectItem>
                          <SelectItem value="cancelled">Đã hủy ({allBookings.filter(b => b.status === 'cancelled').length})</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    <div className="flex items-center space-x-2 text-sm text-gray-600">
                      <span>Tổng: {allBookings.length} đơn</span>
                    </div>
                  </div>
                </div>

                {/* Summary for current filter */}
                <div className="mb-4 p-4 bg-gray-50 rounded-lg">
                  <div className="flex items-center justify-between">
                    <div>
                      <h3 className="font-semibold text-lg">
                        {bookingStatusFilter === 'all' && 'Tất cả đơn đặt phòng'}
                        {bookingStatusFilter === 'pending' && 'Đơn chờ xác nhận'}
                        {bookingStatusFilter === 'confirmed' && 'Đơn đã xác nhận'}
                        {bookingStatusFilter === 'checked_in' && 'Đơn đã nhận phòng'}
                        {bookingStatusFilter === 'checked_out' && 'Đơn đã trả phòng'}
                        {bookingStatusFilter === 'cancelled' && 'Đơn đã hủy'}
                      </h3>
                      <p className="text-sm text-gray-600">
                        Tổng cộng: {bookingStatusFilter === 'all' 
                          ? allBookings.length 
                          : allBookings.filter(b => b.status === bookingStatusFilter).length} đơn
                      </p>
                    </div>
                    <div className="text-right">
                      <p className="text-sm text-gray-600">Tổng doanh thu:</p>
                      <p className="font-semibold text-lg text-yellow-600">
                        {bookingStatusFilter === 'all'
                          ? allBookings.reduce((sum, b) => sum + Number(b.total_amount), 0)
                          : allBookings
                              .filter(b => b.status === bookingStatusFilter)
                              .reduce((sum, b) => sum + Number(b.total_amount), 0)
                        .toLocaleString()} VNĐ
                      </p>
                    </div>
                  </div>
                </div>

                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead>
                      <tr className="border-b">
                        <th className="text-left py-3 px-4">Mã đặt phòng</th>
                        <th className="text-left py-3 px-4">Khách hàng</th>
                        <th className="text-left py-3 px-4">Loại phòng</th>
                        <th className="text-left py-3 px-4">Ngày nhận/trả</th>
                        <th className="text-left py-3 px-4">Số khách</th>
                        <th className="text-left py-3 px-4">Tổng tiền</th>
                        <th className="text-left py-3 px-4">Trạng thái</th>
                        <th className="text-left py-3 px-4">Phòng được gán</th>
                        <th className="text-left py-3 px-4">Thao tác</th>
                      </tr>
                    </thead>
                    <tbody>
                      {bookings.length === 0 ? (
                        <tr>
                          <td colSpan={9} className="py-8 text-center text-gray-500">
                            <div className="flex flex-col items-center space-y-2">
                              <Calendar className="w-12 h-12 text-gray-400" />
                              <p>Không có đơn đặt phòng nào trong mục này</p>
                            </div>
                          </td>
                        </tr>
                      ) : (
                        bookings.map((booking) => (
                          <tr key={booking.id} className="border-b hover:bg-gray-50">
                          <td className="py-3 px-4">
                            <p className="font-mono text-sm">{booking.booking_reference}</p>
                          </td>
                          <td className="py-3 px-4">
                            <div>
                              <p className="font-medium">{booking.first_name} {booking.last_name}</p>
                              <p className="text-sm text-gray-600">{booking.email}</p>
                              <p className="text-sm text-gray-600">{booking.phone}</p>
                            </div>
                          </td>
                          <td className="py-3 px-4">{booking.room_type_name}</td>
                          <td className="py-3 px-4">
                            <div>
                              <p className="text-sm">Nhận: {new Date(booking.check_in_date).toLocaleDateString('vi-VN')}</p>
                              <p className="text-sm">Trả: {new Date(booking.check_out_date).toLocaleDateString('vi-VN')}</p>
                            </div>
                          </td>
                          <td className="py-3 px-4">
                            <div>
                              <p className="text-sm">{booking.adults} người lớn</p>
                              {booking.children > 0 && <p className="text-sm">{booking.children} trẻ em</p>}
                            </div>
                          </td>
                          <td className="py-3 px-4 font-medium">
                            {booking.total_amount.toLocaleString()} VNĐ
                          </td>
                          <td className="py-3 px-4">
                            <Select 
                              value={booking.status} 
                              onValueChange={(value) => handleStatusUpdate(booking.id, value)}
                            >
                              <SelectTrigger className="w-36">
                                <SelectValue />
                              </SelectTrigger>
                              <SelectContent>
                                <SelectItem value="pending">Chờ xác nhận</SelectItem>
                                <SelectItem value="confirmed">Đã xác nhận</SelectItem>
                                <SelectItem value="checked_in">Đã nhận phòng</SelectItem>
                                <SelectItem value="checked_out">Đã trả phòng</SelectItem>
                                <SelectItem value="cancelled">Đã hủy</SelectItem>
                              </SelectContent>
                            </Select>
                          </td>
                          <td className="py-3 px-4">
                            {booking.room_number ? (
                              <div className="flex items-center space-x-2">
                                <Badge variant="outline" className="text-green-600">
                                  {booking.room_number} (Tầng {booking.floor})
                                </Badge>
                              </div>
                            ) : (
                              <Button 
                                size="sm" 
                                variant="outline" 
                                onClick={() => openRoomAssignmentDialog(booking)}
                                className="text-blue-600 hover:text-blue-700"
                              >
                                <Home className="w-4 h-4 mr-1" />
                                Gán phòng
                              </Button>
                            )}
                          </td>
                          <td className="py-3 px-4">
                            <div className="flex space-x-2">
                              <Button 
                                size="sm" 
                                variant="outline" 
                                onClick={() => openEditBookingDialog(booking)}
                                className="text-blue-600 hover:text-blue-700"
                              >
                                <Edit className="w-3 h-3 mr-1" />
                                Sửa
                              </Button>
                            </div>
                          </td>
                        </tr>
                        ))
>>>>>>> Stashed changes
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
<<<<<<< Updated upstream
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
=======
                
                {/* Booking Pagination */}
                {bookingTotalPages > 1 && (
                  <div className="flex items-center justify-between mt-4 px-4">
                    <div className="text-sm text-gray-600">
                      Hiển thị {((bookingPage - 1) * 10) + 1} - {Math.min(bookingPage * 10, bookingTotal)} trong tổng số {bookingTotal} đơn đặt phòng
                    </div>
                    <div className="flex items-center space-x-2">
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => handleBookingPageChange(bookingPage - 1)}
                        disabled={bookingPage === 1}
                      >
                        Trước
                      </Button>
                      {Array.from({ length: bookingTotalPages }, (_, i) => i + 1).map((page) => (
                        <Button
                          key={page}
                          variant={page === bookingPage ? "default" : "outline"}
                          size="sm"
                          onClick={() => handleBookingPageChange(page)}
                          className={page === bookingPage ? "bg-yellow-600 hover:bg-yellow-700" : ""}
                        >
                          {page}
                        </Button>
                      ))}
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => handleBookingPageChange(bookingPage + 1)}
                        disabled={bookingPage === bookingTotalPages}
                      >
                        Sau
                      </Button>
                    </div>
                  </div>
                )}
              </CardContent>
            </Card>
>>>>>>> Stashed changes
          </TabsContent>

          {/* Customers Tab */}
          <TabsContent value="customers">
            <Card>
              <CardHeader>
<<<<<<< Updated upstream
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
=======
                <div className="flex items-center justify-between">
                  <CardTitle>Quản lý khách hàng</CardTitle>
                  <div className="flex items-center space-x-4">
                    <div className="relative">
                      <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                      <Input
                        placeholder="Tìm kiếm khách hàng..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        className="pl-10 w-64"
                      />
                    </div>
                    <Button 
                      className="bg-yellow-600 hover:bg-yellow-700"
                      onClick={() => setShowAddCustomerDialog(true)}
                    >
                      <Plus className="w-4 h-4 mr-2" />
                      Thêm khách hàng
                    </Button>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead>
                      <tr className="border-b">
                        <th className="text-left py-3 px-4">Khách hàng</th>
                        <th className="text-left py-3 px-4">Thông tin liên hệ</th>
                        <th className="text-left py-3 px-4">Loại khách</th>
                        <th className="text-left py-3 px-4">Số đặt phòng</th>
                        <th className="text-left py-3 px-4">Tổng chi tiêu</th>
                        <th className="text-left py-3 px-4">Thao tác</th>
                      </tr>
                    </thead>
                    <tbody>
                      {customers.map((customer) => (
                        <tr key={customer.id} className="border-b hover:bg-gray-50">
                          <td className="py-3 px-4">
                            <div>
                              <p className="font-medium">{customer.first_name} {customer.last_name}</p>
                              <p className="text-sm text-gray-600">ID: {customer.id}</p>
                            </div>
                          </td>
                          <td className="py-3 px-4">
                            <div>
                              <p className="text-sm">{customer.email}</p>
                              <p className="text-sm">{customer.phone}</p>
                              {customer.city && <p className="text-sm text-gray-500">{customer.city}, {customer.country}</p>}
                            </div>
                          </td>
                          <td className="py-3 px-4">
                            <Badge className={getStatusColor(customer.customer_type)}>
                              {getStatusText(customer.customer_type)}
                            </Badge>
                          </td>
                          <td className="py-3 px-4">
                            <span className="font-medium">{customer.total_bookings}</span>
                          </td>
                          <td className="py-3 px-4 font-medium">
                            {customer.total_spent.toLocaleString()} VNĐ
                          </td>
                          <td className="py-3 px-4">
                            <div className="flex space-x-2">
                              <Button size="sm" variant="outline">
                                <Eye className="w-4 h-4" />
                              </Button>
                              <Button 
                                size="sm" 
                                variant="outline"
                                onClick={() => openEditCustomerDialog(customer)}
                                className="text-blue-600 hover:text-blue-700"
                              >
                                <Edit className="w-4 h-4" />
                              </Button>
                            </div>
                          </td>
>>>>>>> Stashed changes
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
<<<<<<< Updated upstream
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
=======
                {Object.keys(roomsByFloor).length === 0 ? (
                  <div className="text-center py-8 text-gray-500">
                    <Bed className="w-12 h-12 mx-auto mb-4 text-gray-400" />
                    <p>Chưa có phòng nào</p>
                  </div>
                ) : (
                  <div className="space-y-8">
                    {Object.entries(roomsByFloor)
                      .sort(([a], [b]) => parseInt(a) - parseInt(b))
                      .map(([floor, floorRooms]) => (
                        <div key={floor}>
                          <h3 className="text-xl font-bold text-gray-900 mb-4 flex items-center">
                            <Home className="w-5 h-5 mr-2" />
                            Tầng {floor} ({floorRooms.length} phòng)
                          </h3>
                          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
                            {floorRooms.map((room) => (
                              <Card key={room.id} className="hover:shadow-lg transition-shadow">
                                <CardContent className="p-4">
                                  <div className="flex items-center justify-between mb-3">
                                    <h4 className="font-semibold text-lg">{room.room_number}</h4>
                                    <Badge className={getStatusColor(room.status)}>
                                      {getStatusText(room.status)}
                                    </Badge>
                                  </div>
                                  <p className="text-gray-600 mb-2 text-sm">{room.room_type_name}</p>
                                  <p className="text-lg font-bold text-yellow-600 mb-3">
                                    {room.base_price.toLocaleString()} VNĐ/đêm
                                  </p>
                                  <div className="space-y-1 mb-4 text-xs text-gray-500">
                                    <p>Tối đa: {room.max_guests} khách</p>
                                    {room.view_type && <p>View: {room.view_type}</p>}
                                  </div>
                                  <div className="flex space-x-2">
                                    <Button 
                                      size="sm" 
                                      variant="outline" 
                                      className="flex-1 text-xs"
                                      onClick={() => openEditRoomDialog(room)}
                                    >
                                      <Edit className="w-3 h-3 mr-1" />
                                      Sửa
                                    </Button>
                                    <Button 
                                      size="sm" 
                                      variant="outline" 
                                      className="text-red-600 hover:text-red-700 text-xs"
                                      onClick={() => handleDeleteRoom(room.id)}
                                    >
                                      <Trash2 className="w-3 h-3" />
                                    </Button>
                                  </div>
                                </CardContent>
                              </Card>
                            ))}
                          </div>
                        </div>
                      ))}
                  </div>
                )}
>>>>>>> Stashed changes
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

<<<<<<< Updated upstream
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
=======
      {/* Add Room Dialog */}
      <Dialog open={showAddRoomDialog} onOpenChange={setShowAddRoomDialog}>
        <DialogContent className="max-w-md">
          <DialogHeader>
            <DialogTitle>Thêm phòng mới</DialogTitle>
          </DialogHeader>
          <div className="space-y-4">
            <div>
              <Label htmlFor="room_number">Số phòng</Label>
              <Input
                id="room_number"
                value={newRoom.room_number}
                onChange={(e) => setNewRoom({...newRoom, room_number: e.target.value})}
                placeholder="VD: 101, 201, 301..."
              />
            </div>
            <div>
              <Label htmlFor="room_type">Loại phòng</Label>
              <Select value={newRoom.room_type_id} onValueChange={(value) => setNewRoom({...newRoom, room_type_id: value})}>
                <SelectTrigger>
                  <SelectValue placeholder="Chọn loại phòng" />
                </SelectTrigger>
                <SelectContent>
                  {roomTypes.map((type) => (
                    <SelectItem key={type.id} value={type.id.toString()}>
                      {type.name} - {type.base_price.toLocaleString()} VNĐ
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div>
              <Label htmlFor="floor">Tầng</Label>
              <Input
                id="floor"
                type="number"
                value={newRoom.floor}
                onChange={(e) => setNewRoom({...newRoom, floor: e.target.value})}
                placeholder="VD: 1, 2, 3..."
              />
            </div>
            <div>
              <Label htmlFor="view_type">Loại view</Label>
              <Input
                id="view_type"
                value={newRoom.view_type}
                onChange={(e) => setNewRoom({...newRoom, view_type: e.target.value})}
                placeholder="VD: City View, Garden View..."
              />
            </div>
            <div>
              <Label htmlFor="status">Trạng thái</Label>
              <Select value={newRoom.status} onValueChange={(value) => setNewRoom({...newRoom, status: value})}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="available">Trống</SelectItem>
                  <SelectItem value="occupied">Có khách</SelectItem>
                  <SelectItem value="maintenance">Bảo trì</SelectItem>
                  <SelectItem value="cleaning">Đang dọn</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="flex space-x-2 pt-4">
              <Button onClick={handleAddRoom} className="flex-1 bg-yellow-600 hover:bg-yellow-700">
                Thêm phòng
              </Button>
              <Button variant="outline" onClick={() => setShowAddRoomDialog(false)}>
                Hủy
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>

      {/* Add Room Type Dialog */}
      <Dialog open={showAddRoomTypeDialog} onOpenChange={setShowAddRoomTypeDialog}>
        <DialogContent className="max-w-2xl max-h-[80vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>Thêm loại phòng mới</DialogTitle>
          </DialogHeader>
          <div className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label htmlFor="name">Tên phòng (Tiếng Việt)</Label>
                <Input
                  id="name"
                  value={newRoomType.name}
                  onChange={(e) => setNewRoomType({...newRoomType, name: e.target.value})}
                  placeholder="VD: Phòng Standard"
                />
              </div>
              <div>
                <Label htmlFor="name_en">Tên phòng (Tiếng Anh)</Label>
                <Input
                  id="name_en"
                  value={newRoomType.name_en}
                  onChange={(e) => setNewRoomType({...newRoomType, name_en: e.target.value})}
                  placeholder="VD: Standard Room"
                />
              </div>
            </div>
            <div>
              <Label htmlFor="base_price">Giá cơ bản (VNĐ)</Label>
              <Input
                id="base_price"
                type="number"
                value={newRoomType.base_price}
                onChange={(e) => setNewRoomType({...newRoomType, base_price: e.target.value})}
                placeholder="VD: 1800000"
              />
            </div>
            <div>
              <Label htmlFor="image_url">Đường dẫn ảnh</Label>
              <Input
                id="image_url"
                type="url"
                value={newRoomType.image_url}
                onChange={(e) => setNewRoomType({...newRoomType, image_url: e.target.value})}
                placeholder="VD: https://example.com/room-image.jpg hoặc /images/room-1.jpg"
              />
              <p className="text-xs text-gray-500 mt-1">
                Nhập URL ảnh hoặc đường dẫn tương đối từ thư mục public
              </p>
            </div>
            <div>
              <Label htmlFor="description">Mô tả (Tiếng Việt)</Label>
              <Textarea
                id="description"
                value={newRoomType.description}
                onChange={(e) => setNewRoomType({...newRoomType, description: e.target.value})}
                placeholder="Mô tả về loại phòng..."
                rows={3}
              />
            </div>
            <div>
              <Label htmlFor="description_en">Mô tả (Tiếng Anh)</Label>
              <Textarea
                id="description_en"
                value={newRoomType.description_en}
                onChange={(e) => setNewRoomType({...newRoomType, description_en: e.target.value})}
                placeholder="Room description..."
                rows={3}
              />
            </div>
            <div className="flex space-x-2 pt-4">
              <Button onClick={handleAddRoomType} className="flex-1 bg-yellow-600 hover:bg-yellow-700">
                Thêm loại phòng
              </Button>
              <Button variant="outline" onClick={() => setShowAddRoomTypeDialog(false)}>
                Hủy
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>

      {/* Room Assignment Dialog */}
      <Dialog open={showRoomAssignmentDialog} onOpenChange={setShowRoomAssignmentDialog}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle>Gán phòng cho đặt phòng</DialogTitle>
          </DialogHeader>
          {selectedBooking && (
            <div className="space-y-4">
              <div className="bg-gray-50 p-4 rounded-lg">
                <h4 className="font-semibold mb-2">Thông tin đặt phòng</h4>
                <div className="grid grid-cols-2 gap-4 text-sm">
                  <div>
                    <p><strong>Mã đặt phòng:</strong> {selectedBooking.booking_reference}</p>
                    <p><strong>Khách hàng:</strong> {selectedBooking.first_name} {selectedBooking.last_name}</p>
                    <p><strong>Loại phòng:</strong> {selectedBooking.room_type_name}</p>
>>>>>>> Stashed changes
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

<<<<<<< Updated upstream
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
=======
      {/* Edit Room Type Dialog */}
      <Dialog open={showEditRoomTypeDialog} onOpenChange={setShowEditRoomTypeDialog}>
        <DialogContent className="max-w-2xl max-h-[80vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>Sửa loại phòng</DialogTitle>
          </DialogHeader>
          {editingRoomType && (
            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="edit_name">Tên phòng (Tiếng Việt)</Label>
                  <Input
                    id="edit_name"
                    value={editingRoomType.name}
                    onChange={(e) => setEditingRoomType({...editingRoomType, name: e.target.value})}
                    placeholder="VD: Phòng Standard"
                  />
                </div>
                <div>
                  <Label htmlFor="edit_name_en">Tên phòng (Tiếng Anh)</Label>
                  <Input
                    id="edit_name_en"
                    value={editingRoomType.name_en}
                    onChange={(e) => setEditingRoomType({...editingRoomType, name_en: e.target.value})}
                    placeholder="VD: Standard Room"
                  />
                </div>
              </div>
              <div>
                <Label htmlFor="edit_base_price">Giá cơ bản (VNĐ)</Label>
                <Input
                  id="edit_base_price"
                  type="number"
                  value={editingRoomType.base_price}
                  onChange={(e) => setEditingRoomType({...editingRoomType, base_price: e.target.value})}
                  placeholder="VD: 1800000"
                />
              </div>
              <div>
                <Label htmlFor="edit_image_url">Đường dẫn ảnh</Label>
                <Input
                  id="edit_image_url"
                  type="url"
                  value={editingRoomType.image_url || ''}
                  onChange={(e) => setEditingRoomType({...editingRoomType, image_url: e.target.value})}
                  placeholder="VD: https://example.com/room-image.jpg hoặc /images/room-1.jpg"
                />
                <p className="text-xs text-gray-500 mt-1">
                  Nhập URL ảnh hoặc đường dẫn tương đối từ thư mục public
                </p>
              </div>
              <div>
                <Label htmlFor="edit_description">Mô tả (Tiếng Việt)</Label>
                <Textarea
                  id="edit_description"
                  value={editingRoomType.description || ''}
                  onChange={(e) => setEditingRoomType({...editingRoomType, description: e.target.value})}
                  placeholder="Mô tả về loại phòng..."
                  rows={3}
                />
              </div>
              <div>
                <Label htmlFor="edit_description_en">Mô tả (Tiếng Anh)</Label>
                <Textarea
                  id="edit_description_en"
                  value={editingRoomType.description_en || ''}
                  onChange={(e) => setEditingRoomType({...editingRoomType, description_en: e.target.value})}
                  placeholder="Room description..."
                  rows={3}
                />
              </div>
              <div className="flex space-x-2 pt-4">
                <Button onClick={handleEditRoomType} className="flex-1 bg-yellow-600 hover:bg-yellow-700">
                  Cập nhật loại phòng
                </Button>
                <Button variant="outline" onClick={() => setShowEditRoomTypeDialog(false)}>
                  Hủy
                </Button>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>

      {/* Edit Room Dialog */}
      <Dialog open={showEditRoomDialog} onOpenChange={setShowEditRoomDialog}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle>Sửa phòng</DialogTitle>
          </DialogHeader>
          {editingRoom && (
            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="edit_room_number">Số phòng</Label>
                  <Input
                    id="edit_room_number"
                    value={editingRoom.room_number}
                    onChange={(e) => setEditingRoom({...editingRoom, room_number: e.target.value})}
                    placeholder="VD: 101"
                  />
                </div>
                <div>
                  <Label htmlFor="edit_floor">Tầng</Label>
                  <Input
                    id="edit_floor"
                    type="number"
                    value={editingRoom.floor}
                    onChange={(e) => setEditingRoom({...editingRoom, floor: e.target.value})}
                    placeholder="VD: 1"
                  />
                </div>
              </div>
              <div>
                <Label htmlFor="edit_room_type">Loại phòng</Label>
                <Select
                  value={editingRoom.room_type_id?.toString()}
                  onValueChange={(value) => setEditingRoom({...editingRoom, room_type_id: parseInt(value)})}
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Chọn loại phòng" />
                  </SelectTrigger>
                  <SelectContent>
                    {roomTypes.map((roomType) => (
                      <SelectItem key={roomType.id} value={roomType.id.toString()}>
                        {roomType.name}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="edit_status">Trạng thái</Label>
                  <Select
                    value={editingRoom.status}
                    onValueChange={(value) => setEditingRoom({...editingRoom, status: value})}
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="Chọn trạng thái" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="available">Trống</SelectItem>
                      <SelectItem value="occupied">Có khách</SelectItem>
                      <SelectItem value="maintenance">Bảo trì</SelectItem>
                      <SelectItem value="cleaning">Đang dọn</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <Label htmlFor="edit_view_type">Loại view</Label>
                  <Input
                    id="edit_view_type"
                    value={editingRoom.view_type || ''}
                    onChange={(e) => setEditingRoom({...editingRoom, view_type: e.target.value})}
                    placeholder="VD: City View, Ocean View"
                  />
                </div>
              </div>
              <div className="flex space-x-2 pt-4">
                <Button onClick={handleEditRoom} className="flex-1 bg-yellow-600 hover:bg-yellow-700">
                  Cập nhật phòng
                </Button>
                <Button variant="outline" onClick={() => setShowEditRoomDialog(false)}>
                  Hủy
                </Button>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>

      {/* Add Booking Dialog */}
      <Dialog open={showAddBookingDialog} onOpenChange={setShowAddBookingDialog}>
        <DialogContent className="max-w-2xl max-h-[80vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>Thêm đặt phòng</DialogTitle>
          </DialogHeader>
          <div className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label htmlFor="customer_id">Khách hàng</Label>
                <Select value={newBooking.customer_id} onValueChange={(value) => setNewBooking({...newBooking, customer_id: value})}>
                  <SelectTrigger>
                    <SelectValue placeholder="Chọn khách hàng" />
                  </SelectTrigger>
                  <SelectContent>
                    {customers.map((customer) => (
                      <SelectItem key={customer.id} value={customer.id.toString()}>
                        {customer.first_name} {customer.last_name} - {customer.email}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div>
                <Label htmlFor="status">Trạng thái</Label>
                <Select value={newBooking.status} onValueChange={(value) => setNewBooking({...newBooking, status: value})}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="pending">Chờ xác nhận</SelectItem>
                    <SelectItem value="confirmed">Đã xác nhận</SelectItem>
                    <SelectItem value="checked_in">Đã nhận phòng</SelectItem>
                    <SelectItem value="checked_out">Đã trả phòng</SelectItem>
                    <SelectItem value="cancelled">Đã hủy</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label htmlFor="check_in_date">Ngày nhận phòng</Label>
                <Input
                  id="check_in_date"
                  type="date"
                  value={newBooking.check_in_date}
                  onChange={(e) => setNewBooking({...newBooking, check_in_date: e.target.value})}
                />
              </div>
              <div>
                <Label htmlFor="check_out_date">Ngày trả phòng</Label>
                <Input
                  id="check_out_date"
                  type="date"
                  value={newBooking.check_out_date}
                  onChange={(e) => setNewBooking({...newBooking, check_out_date: e.target.value})}
                />
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label htmlFor="adults">Số người lớn</Label>
                <Input
                  id="adults"
                  type="number"
                  min="1"
                  value={newBooking.adults}
                  onChange={(e) => setNewBooking({...newBooking, adults: parseInt(e.target.value)})}
                />
              </div>
              <div>
                <Label htmlFor="children">Số trẻ em</Label>
                <Input
                  id="children"
                  type="number"
                  min="0"
                  value={newBooking.children}
                  onChange={(e) => setNewBooking({...newBooking, children: parseInt(e.target.value)})}
                />
              </div>
            </div>
            <div>
              <Label htmlFor="total_amount">Tổng tiền (VNĐ)</Label>
              <Input
                id="total_amount"
                type="number"
                value={newBooking.total_amount}
                onChange={(e) => setNewBooking({...newBooking, total_amount: e.target.value})}
              />
            </div>
            <div>
              <Label htmlFor="special_requests">Yêu cầu đặc biệt</Label>
              <Textarea
                id="special_requests"
                value={newBooking.special_requests}
                onChange={(e) => setNewBooking({...newBooking, special_requests: e.target.value})}
                rows={3}
              />
            </div>
            <div className="flex justify-end space-x-2">
              <Button variant="outline" onClick={() => setShowAddBookingDialog(false)}>
                Hủy
              </Button>
              <Button onClick={handleAddBooking} className="bg-yellow-600 hover:bg-yellow-700">
                Thêm đặt phòng
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>

      {/* Edit Booking Dialog */}
      <Dialog open={showEditBookingDialog} onOpenChange={setShowEditBookingDialog}>
        <DialogContent className="max-w-2xl max-h-[80vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>Sửa đặt phòng</DialogTitle>
          </DialogHeader>
          {editingBooking && (
            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="edit_customer_id">Khách hàng</Label>
                  <Select value={editingBooking.customer_id?.toString()} onValueChange={(value) => setEditingBooking({...editingBooking, customer_id: parseInt(value)})}>
                    <SelectTrigger>
                      <SelectValue placeholder="Chọn khách hàng" />
                    </SelectTrigger>
                    <SelectContent>
                      {customers.map((customer) => (
                        <SelectItem key={customer.id} value={customer.id.toString()}>
                          {customer.first_name} {customer.last_name} - {customer.email}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <Label htmlFor="edit_status">Trạng thái</Label>
                  <Select value={editingBooking.status} onValueChange={(value) => setEditingBooking({...editingBooking, status: value})}>
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="pending">Chờ xác nhận</SelectItem>
                      <SelectItem value="confirmed">Đã xác nhận</SelectItem>
                      <SelectItem value="checked_in">Đã nhận phòng</SelectItem>
                      <SelectItem value="checked_out">Đã trả phòng</SelectItem>
                      <SelectItem value="cancelled">Đã hủy</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="edit_check_in_date">Ngày nhận phòng</Label>
                  <Input
                    id="edit_check_in_date"
                    type="date"
                    value={editingBooking.check_in_date}
                    onChange={(e) => setEditingBooking({...editingBooking, check_in_date: e.target.value})}
                  />
                </div>
                <div>
                  <Label htmlFor="edit_check_out_date">Ngày trả phòng</Label>
                  <Input
                    id="edit_check_out_date"
                    type="date"
                    value={editingBooking.check_out_date}
                    onChange={(e) => setEditingBooking({...editingBooking, check_out_date: e.target.value})}
                  />
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="edit_adults">Số người lớn</Label>
                  <Input
                    id="edit_adults"
                    type="number"
                    min="1"
                    value={editingBooking.adults}
                    onChange={(e) => setEditingBooking({...editingBooking, adults: parseInt(e.target.value)})}
                  />
                </div>
                <div>
                  <Label htmlFor="edit_children">Số trẻ em</Label>
                  <Input
                    id="edit_children"
                    type="number"
                    min="0"
                    value={editingBooking.children}
                    onChange={(e) => setEditingBooking({...editingBooking, children: parseInt(e.target.value)})}
                  />
                </div>
              </div>
              <div>
                <Label htmlFor="edit_total_amount">Tổng tiền (VNĐ)</Label>
                <Input
                  id="edit_total_amount"
                  type="number"
                  value={editingBooking.total_amount}
                  onChange={(e) => setEditingBooking({...editingBooking, total_amount: e.target.value})}
                />
              </div>
              <div>
                <Label htmlFor="edit_special_requests">Yêu cầu đặc biệt</Label>
                <Textarea
                  id="edit_special_requests"
                  value={editingBooking.special_requests || ''}
                  onChange={(e) => setEditingBooking({...editingBooking, special_requests: e.target.value})}
                  rows={3}
                />
              </div>
              <div className="flex justify-end space-x-2">
                <Button variant="outline" onClick={() => setShowEditBookingDialog(false)}>
                  Hủy
                </Button>
                <Button onClick={handleEditBooking} className="bg-yellow-600 hover:bg-yellow-700">
                  Cập nhật đặt phòng
                </Button>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>

      {/* Add Customer Dialog */}
      <Dialog open={showAddCustomerDialog} onOpenChange={setShowAddCustomerDialog}>
        <DialogContent className="max-w-2xl max-h-[80vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>Thêm khách hàng</DialogTitle>
          </DialogHeader>
          <div className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label htmlFor="first_name">Tên</Label>
                <Input
                  id="first_name"
                  value={newCustomer.first_name}
                  onChange={(e) => setNewCustomer({...newCustomer, first_name: e.target.value})}
                />
              </div>
              <div>
                <Label htmlFor="last_name">Họ</Label>
                <Input
                  id="last_name"
                  value={newCustomer.last_name}
                  onChange={(e) => setNewCustomer({...newCustomer, last_name: e.target.value})}
                />
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label htmlFor="email">Email</Label>
                <Input
                  id="email"
                  type="email"
                  value={newCustomer.email}
                  onChange={(e) => setNewCustomer({...newCustomer, email: e.target.value})}
                />
              </div>
              <div>
                <Label htmlFor="phone">Số điện thoại</Label>
                <Input
                  id="phone"
                  value={newCustomer.phone}
                  onChange={(e) => setNewCustomer({...newCustomer, phone: e.target.value})}
                />
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label htmlFor="nationality">Quốc tịch</Label>
                <Input
                  id="nationality"
                  value={newCustomer.nationality}
                  onChange={(e) => setNewCustomer({...newCustomer, nationality: e.target.value})}
                />
              </div>
              <div>
                <Label htmlFor="id_number">Số CMND/CCCD</Label>
                <Input
                  id="id_number"
                  value={newCustomer.id_number}
                  onChange={(e) => setNewCustomer({...newCustomer, id_number: e.target.value})}
                />
              </div>
            </div>
            <div>
              <Label htmlFor="address">Địa chỉ</Label>
              <Input
                id="address"
                value={newCustomer.address}
                onChange={(e) => setNewCustomer({...newCustomer, address: e.target.value})}
              />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label htmlFor="city">Thành phố</Label>
                <Input
                  id="city"
                  value={newCustomer.city}
                  onChange={(e) => setNewCustomer({...newCustomer, city: e.target.value})}
                />
              </div>
              <div>
                <Label htmlFor="country">Quốc gia</Label>
                <Input
                  id="country"
                  value={newCustomer.country}
                  onChange={(e) => setNewCustomer({...newCustomer, country: e.target.value})}
                />
              </div>
            </div>
            <div>
              <Label htmlFor="customer_type">Loại khách hàng</Label>
              <Select value={newCustomer.customer_type} onValueChange={(value) => setNewCustomer({...newCustomer, customer_type: value})}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="regular">Thường</SelectItem>
                  <SelectItem value="vip">VIP</SelectItem>
                  <SelectItem value="corporate">Doanh nghiệp</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="flex justify-end space-x-2">
              <Button variant="outline" onClick={() => setShowAddCustomerDialog(false)}>
                Hủy
              </Button>
              <Button onClick={handleAddCustomer} className="bg-yellow-600 hover:bg-yellow-700">
                Thêm khách hàng
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>

      {/* Edit Customer Dialog */}
      <Dialog open={showEditCustomerDialog} onOpenChange={setShowEditCustomerDialog}>
        <DialogContent className="max-w-2xl max-h-[80vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>Sửa khách hàng</DialogTitle>
          </DialogHeader>
          {editingCustomer && (
            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="edit_first_name">Tên</Label>
                  <Input
                    id="edit_first_name"
                    value={editingCustomer.first_name}
                    onChange={(e) => setEditingCustomer({...editingCustomer, first_name: e.target.value})}
                  />
                </div>
                <div>
                  <Label htmlFor="edit_last_name">Họ</Label>
                  <Input
                    id="edit_last_name"
                    value={editingCustomer.last_name}
                    onChange={(e) => setEditingCustomer({...editingCustomer, last_name: e.target.value})}
                  />
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="edit_email">Email</Label>
                  <Input
                    id="edit_email"
                    type="email"
                    value={editingCustomer.email}
                    onChange={(e) => setEditingCustomer({...editingCustomer, email: e.target.value})}
                  />
                </div>
                <div>
                  <Label htmlFor="edit_phone">Số điện thoại</Label>
                  <Input
                    id="edit_phone"
                    value={editingCustomer.phone}
                    onChange={(e) => setEditingCustomer({...editingCustomer, phone: e.target.value})}
                  />
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="edit_nationality">Quốc tịch</Label>
                  <Input
                    id="edit_nationality"
                    value={editingCustomer.nationality || ''}
                    onChange={(e) => setEditingCustomer({...editingCustomer, nationality: e.target.value})}
                  />
                </div>
                <div>
                  <Label htmlFor="edit_id_number">Số CMND/CCCD</Label>
                  <Input
                    id="edit_id_number"
                    value={editingCustomer.id_number || ''}
                    onChange={(e) => setEditingCustomer({...editingCustomer, id_number: e.target.value})}
                  />
                </div>
              </div>
              <div>
                <Label htmlFor="edit_address">Địa chỉ</Label>
                <Input
                  id="edit_address"
                  value={editingCustomer.address || ''}
                  onChange={(e) => setEditingCustomer({...editingCustomer, address: e.target.value})}
                />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="edit_city">Thành phố</Label>
                  <Input
                    id="edit_city"
                    value={editingCustomer.city || ''}
                    onChange={(e) => setEditingCustomer({...editingCustomer, city: e.target.value})}
                  />
                </div>
                <div>
                  <Label htmlFor="edit_country">Quốc gia</Label>
                  <Input
                    id="edit_country"
                    value={editingCustomer.country || ''}
                    onChange={(e) => setEditingCustomer({...editingCustomer, country: e.target.value})}
                  />
                </div>
              </div>
              <div>
                <Label htmlFor="edit_customer_type">Loại khách hàng</Label>
                <Select value={editingCustomer.customer_type} onValueChange={(value) => setEditingCustomer({...editingCustomer, customer_type: value})}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="regular">Thường</SelectItem>
                    <SelectItem value="vip">VIP</SelectItem>
                    <SelectItem value="corporate">Doanh nghiệp</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="flex justify-end space-x-2">
                <Button variant="outline" onClick={() => setShowEditCustomerDialog(false)}>
                  Hủy
                </Button>
                <Button onClick={handleEditCustomer} className="bg-yellow-600 hover:bg-yellow-700">
                  Cập nhật khách hàng
                </Button>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
>>>>>>> Stashed changes
  )
}
