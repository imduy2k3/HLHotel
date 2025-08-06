import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Star, Bath, Bed, Users } from "lucide-react"
import Image from "next/image"
import Link from "next/link"

export default function RoomsPage() {
  const rooms = [
    {
      id: 1,
      name: "Standard Room",
      price: "1,800,000",
      originalPrice: "2,200,000",
      image: "/images/twin-room-2.jpg",
      size: "35m²",
      guests: 2,
      bed: "2 Twin Beds",
      amenities: ["Free WiFi", "Air Conditioning", "Mini Bar", "Safe Box", "TV", "City View"],
      features: ["City View", "Non-smoking", "Room Service", "Daily Housekeeping"],
      rating: 4.5,
      reviews: 128,
    },
    {
      id: 2,
      name: "Deluxe Room",
      price: "2,500,000",
      originalPrice: "3,000,000",
      image: "/images/deluxe-room-1.jpg",
      size: "45m²",
      guests: 2,
      bed: "1 King Bed",
      amenities: ["Free WiFi", "Premium Amenities", "Mini Bar", "Safe Box", "Smart TV", "Modern Bathroom"],
      features: ["City View", "Premium Bedding", "Complimentary Breakfast", "Ceiling Fan"],
      rating: 4.7,
      reviews: 89,
      popular: true,
    },
    {
      id: 3,
      name: "Twin Superior Room",
      price: "2,200,000",
      originalPrice: "2,800,000",
      image: "/images/twin-room-1.jpg",
      size: "40m²",
      guests: 2,
      bed: "2 Twin Beds",
      amenities: ["Free WiFi", "Air Conditioning", "Mini Bar", "Safe Box", "Smart TV", "Premium Linens"],
      features: ["Large Windows", "Natural Light", "Modern Furniture", "Landscape Artwork"],
      rating: 4.6,
      reviews: 156,
    },
    {
      id: 4,
      name: "Executive Suite",
      price: "4,200,000",
      originalPrice: "5,000,000",
      image: "/images/hotel-lobby.jpg",
      size: "75m²",
      guests: 4,
      bed: "1 King Bed + Sofa Bed",
      amenities: [
        "Free WiFi",
        "Living Room",
        "Kitchenette",
        "Premium Amenities",
        "Smart TV",
        "Marble Reception Access",
      ],
      features: ["Ocean View", "Separate Living Room", "Butler Service", "Executive Lounge Access"],
      rating: 4.8,
      reviews: 56,
      luxury: true,
    },
  ]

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
              <Link href="/rooms" className="text-yellow-400 hover:text-yellow-300 transition-colors">
                Phòng
              </Link>
              <Link href="/booking" className="text-white hover:text-yellow-400 transition-colors">
                Đặt phòng
              </Link>
              <Link href="/contact" className="text-white hover:text-yellow-400 transition-colors">
                Liên hệ
              </Link>
            </div>
            <Button className="bg-gradient-to-r from-yellow-400 to-yellow-600 text-black hover:from-yellow-500 hover:to-yellow-700 font-semibold">
              ĐẶT PHÒNG NGAY
            </Button>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="pt-24 pb-12 bg-gradient-to-r from-black to-gray-900">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-5xl font-bold text-white mb-6">
            Phòng &{" "}
            <span className="bg-gradient-to-r from-yellow-400 to-yellow-600 bg-clip-text text-transparent">Suites</span>
          </h1>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            Khám phá các loại phòng sang trọng với thiết kế tinh tế và tiện nghi đẳng cấp
          </p>
        </div>
      </section>

      {/* Rooms Grid */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-8">
            {rooms.map((room) => (
              <Card
                key={room.id}
                className="overflow-hidden hover:shadow-2xl transition-all duration-300 border-0 bg-white relative"
              >
                {room.popular && (
                  <Badge className="absolute top-4 left-4 z-10 bg-gradient-to-r from-yellow-400 to-yellow-600 text-black font-semibold">
                    Phổ biến nhất
                  </Badge>
                )}
                {room.luxury && (
                  <Badge className="absolute top-4 left-4 z-10 bg-gradient-to-r from-purple-600 to-purple-800 text-white font-semibold">
                    Hạng sang
                  </Badge>
                )}

                <div className="relative h-80">
                  <Image src={room.image || "/placeholder.svg"} alt={room.name} fill className="object-cover" />
                  <div className="absolute top-4 right-4 bg-black/80 text-white px-3 py-2 rounded-lg">
                    <div className="text-sm line-through text-gray-400">{room.originalPrice} VNĐ</div>
                    <div className="text-lg font-bold text-yellow-400">{room.price} VNĐ/đêm</div>
                  </div>
                </div>

                <CardContent className="p-6">
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="text-2xl font-bold text-black">{room.name}</h3>
                    <div className="flex items-center space-x-1">
                      <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                      <span className="font-semibold">{room.rating}</span>
                      <span className="text-gray-500 text-sm">({room.reviews} đánh giá)</span>
                    </div>
                  </div>

                  <div className="grid grid-cols-3 gap-4 mb-6 text-sm">
                    <div className="flex items-center space-x-2">
                      <div className="w-8 h-8 bg-yellow-100 rounded-full flex items-center justify-center">
                        <Bath className="w-4 h-4 text-yellow-600" />
                      </div>
                      <span className="text-gray-600">{room.size}</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <div className="w-8 h-8 bg-yellow-100 rounded-full flex items-center justify-center">
                        <Users className="w-4 h-4 text-yellow-600" />
                      </div>
                      <span className="text-gray-600">{room.guests} khách</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <div className="w-8 h-8 bg-yellow-100 rounded-full flex items-center justify-center">
                        <Bed className="w-4 h-4 text-yellow-600" />
                      </div>
                      <span className="text-gray-600">{room.bed}</span>
                    </div>
                  </div>

                  <div className="mb-6">
                    <h4 className="font-semibold text-black mb-3">Tiện nghi phòng:</h4>
                    <div className="grid grid-cols-2 gap-2">
                      {room.amenities.map((amenity, index) => (
                        <div key={index} className="flex items-center space-x-2 text-sm text-gray-600">
                          <div className="w-2 h-2 bg-yellow-400 rounded-full"></div>
                          <span>{amenity}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="mb-6">
                    <h4 className="font-semibold text-black mb-3">Đặc điểm nổi bật:</h4>
                    <div className="flex flex-wrap gap-2">
                      {room.features.map((feature, index) => (
                        <Badge key={index} variant="outline" className="border-yellow-400 text-yellow-600">
                          {feature}
                        </Badge>
                      ))}
                    </div>
                  </div>

                  <div className="flex space-x-3">
                    <Button
                      className="flex-1 bg-gradient-to-r from-yellow-400 to-yellow-600 text-black hover:from-yellow-500 hover:to-yellow-700 font-semibold"
                      asChild
                    >
                      <Link
                        href={`/booking?roomType=${room.id === 1 ? "standard" : room.id === 2 ? "deluxe" : room.id === 3 ? "deluxe" : "executive"}`}
                      >
                        Đặt phòng ngay
                      </Link>
                    </Button>
                    <Button
                      variant="outline"
                      className="border-yellow-400 text-yellow-600 hover:bg-yellow-400 hover:text-black bg-transparent"
                    >
                      Xem chi tiết
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Hotel Lobby Showcase */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-black mb-4">Không gian khách sạn</h2>
            <p className="text-lg text-gray-600">Trải nghiệm không gian sang trọng và đẳng cấp</p>
          </div>
          <div className="max-w-4xl mx-auto">
            <Card className="overflow-hidden border-0 shadow-2xl">
              <div className="relative h-96">
                <Image src="/images/hotel-lobby.jpg" alt="Hotel Lobby" fill className="object-cover" />
                <div className="absolute inset-0 bg-black/30 flex items-center justify-center">
                  <div className="text-center text-white">
                    <h3 className="text-3xl font-bold mb-2">Sảnh Lễ Tân Sang Trọng</h3>
                    <p className="text-lg">Chào đón quý khách với phong cách đẳng cấp quốc tế</p>
                  </div>
                </div>
              </div>
            </Card>
          </div>
        </div>
      </section>

      {/* Special Offers */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-black mb-4">Ưu đãi đặc biệt</h2>
            <p className="text-lg text-gray-600">Tiết kiệm hơn với các gói ưu đãi hấp dẫn</p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            <Card className="p-6 border-0 shadow-lg bg-gradient-to-br from-yellow-50 to-yellow-100">
              <CardContent className="p-0 text-center">
                <div className="text-3xl font-bold text-yellow-600 mb-2">20%</div>
                <h3 className="text-xl font-bold text-black mb-3">Ưu đãi sớm</h3>
                <p className="text-gray-700 mb-4">Đặt trước 30 ngày và tiết kiệm 20%</p>
                <Button className="bg-gradient-to-r from-yellow-400 to-yellow-600 text-black hover:from-yellow-500 hover:to-yellow-700">
                  Áp dụng ngay
                </Button>
              </CardContent>
            </Card>
            <Card className="p-6 border-0 shadow-lg bg-gradient-to-br from-purple-50 to-purple-100">
              <CardContent className="p-0 text-center">
                <div className="text-3xl font-bold text-purple-600 mb-2">3+1</div>
                <h3 className="text-xl font-bold text-black mb-3">Ở 3 đêm tặng 1</h3>
                <p className="text-gray-700 mb-4">Nghỉ dưỡng dài ngày với ưu đãi hấp dẫn</p>
                <Button className="bg-gradient-to-r from-purple-500 to-purple-700 text-white hover:from-purple-600 hover:to-purple-800">
                  Khám phá
                </Button>
              </CardContent>
            </Card>
            <Card className="p-6 border-0 shadow-lg bg-gradient-to-br from-green-50 to-green-100">
              <CardContent className="p-0 text-center">
                <div className="text-3xl font-bold text-green-600 mb-2">VIP</div>
                <h3 className="text-xl font-bold text-black mb-3">Gói trải nghiệm</h3>
                <p className="text-gray-700 mb-4">Bao gồm spa, ăn uống và tour city</p>
                <Button className="bg-gradient-to-r from-green-500 to-green-700 text-white hover:from-green-600 hover:to-green-800">
                  Tìm hiểu
                </Button>
              </CardContent>
            </Card>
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
