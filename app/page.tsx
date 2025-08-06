"use client"

import { useState, useEffect, useRef } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Star, Wifi, Car, Coffee, Utensils, Dumbbell, Waves, ChevronLeft, ChevronRight } from "lucide-react"
import Image from "next/image"
import Link from "next/link"

export default function HomePage() {
  const [currentSlide, setCurrentSlide] = useState(0)
  const popularRoomsRef = useRef<HTMLElement>(null)

  const heroImages = [
    {
      src: "/images/lobby-3.jpg",
      title: "Sảnh đón tiếp sang trọng",
      description: "Không gian đón tiếp đẳng cấp với thiết kế hiện đại",
    },
    {
      src: "/images/room-5.jpg",
      title: "Phòng Suite cao cấp",
      description: "Phòng suite với view thành phố và nội thất sang trọng",
    },
    {
      src: "/images/room-2.jpg",
      title: "Phòng đôi tiện nghi",
      description: "Phòng đôi với đầy đủ tiện nghi hiện đại",
    },
    {
      src: "/images/lobby-1.jpg",
      title: "Khu vực lễ tân",
      description: "Dịch vụ lễ tân chuyên nghiệp 24/7",
    },
    {
      src: "/images/room-4.jpg",
      title: "Phòng twin bed",
      description: "Phòng twin bed với view đẹp và ánh sáng tự nhiên",
    },
    {
      src: "/images/room-1.jpg",
      title: "Phòng Standard",
      description: "Phòng standard với view thành phố tuyệt đẹp",
    },
  ]

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % heroImages.length)
    }, 5000)
    return () => clearInterval(timer)
  }, [heroImages.length])

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % heroImages.length)
  }

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + heroImages.length) % heroImages.length)
  }

  const scrollToPopularRooms = () => {
    popularRoomsRef.current?.scrollIntoView({
      behavior: "smooth",
      block: "start",
    })
  }

  const popularRooms = [
    {
      id: 1,
      name: "Deluxe Twin Room",
      price: "2,500,000",
      image: "/images/deluxe-twin-1.jpg",
      roomType: "deluxe", // Thêm roomType
      amenities: ["Twin Beds", "City View", "Free WiFi", "Air Conditioning", "Smart TV", "Mini Bar"],
    },
    {
      id: 2,
      name: "Superior Twin Room",
      price: "2,800,000",
      image: "/images/deluxe-twin-2.jpg",
      roomType: "deluxe", // Thêm roomType
      amenities: ["Twin Beds", "Premium View", "Wooden Flooring", "Modern Furniture", "Ceiling Fan", "Artwork"],
    },
    {
      id: 3,
      name: "Executive Suite",
      price: "4,200,000",
      image: "/images/lobby-reception.jpg",
      roomType: "executive", // Thêm roomType
      amenities: [
        "Luxury Lobby Access",
        "Premium Service",
        "Marble Reception",
        "Concierge Service",
        "VIP Treatment",
        "24/7 Support",
      ],
    },
  ]

  const amenities = [
    { icon: Wifi, name: "Free WiFi" },
    { icon: Car, name: "Valet Parking" },
    { icon: Coffee, name: "24/7 Room Service" },
    { icon: Utensils, name: "Fine Dining" },
    { icon: Dumbbell, name: "Fitness Center" },
    { icon: Waves, name: "Swimming Pool" },
  ]

  return (
    <div className="min-h-screen bg-white">
      {/* Navigation */}
      <nav className="bg-black/95 backdrop-blur-sm fixed w-full z-50 border-b border-yellow-500/20">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <Image src="/logo.png" alt="Hoa Lu City Hotel" width={60} height={60} />
              <span className="text-yellow-400 font-bold text-xl font-heading">HOA LU CITY HOTEL</span>
            </div>
            <div className="hidden md:flex items-center space-x-8">
              <Link href="/" className="text-yellow-400 hover:text-yellow-300 transition-colors">
                Trang chủ
              </Link>
              <Link href="/about" className="text-white hover:text-yellow-400 transition-colors">
                Giới thiệu
              </Link>
              <Link href="/rooms" className="text-white hover:text-yellow-400 transition-colors">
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

      {/* Hero Section with Slideshow */}
      <section className="relative h-screen overflow-hidden">
        <div className="relative w-full h-full">
          {heroImages.map((image, index) => (
            <div
              key={index}
              className={`absolute inset-0 transition-opacity duration-1000 ${
                index === currentSlide ? "opacity-100" : "opacity-0"
              }`}
            >
              <Image
                src={image.src || "/placeholder.svg"}
                alt={image.title}
                fill
                className="object-cover"
                priority={index === 0}
              />
              <div className="absolute inset-0 bg-black/50"></div>
            </div>
          ))}
        </div>

        {/* Slide Content */}
        <div className="absolute inset-0 flex items-center justify-center z-10">
          <div className="text-center text-white max-w-4xl mx-auto px-4">
            <h1 className="text-5xl md:text-7xl font-bold mb-6 bg-gradient-to-r from-yellow-400 to-yellow-600 bg-clip-text text-transparent font-heading vietnamese-text">
              HOA LU CITY HOTEL
            </h1>
            <div className="mb-8 min-h-[120px] flex flex-col justify-center">
              <h2 className="text-2xl md:text-3xl font-semibold mb-3 text-yellow-400 font-heading vietnamese-text">
                {heroImages[currentSlide].title}
              </h2>
              <p className="text-lg md:text-xl text-gray-200 vietnamese-text">{heroImages[currentSlide].description}</p>
            </div>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button
                size="lg"
                onClick={scrollToPopularRooms}
                className="bg-gradient-to-r from-yellow-400 to-yellow-600 text-black hover:from-yellow-500 hover:to-yellow-700 font-semibold px-8 py-4 text-lg"
              >
                KHÁM PHÁ NGAY
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="border-yellow-400 text-yellow-400 hover:bg-yellow-400 hover:text-black px-8 py-4 text-lg bg-transparent"
                asChild
              >
                <Link href="/rooms">XEM PHÒNG</Link>
              </Button>
            </div>
          </div>
        </div>

        {/* Navigation Arrows */}
        <button
          onClick={prevSlide}
          className="absolute left-4 top-1/2 -translate-y-1/2 z-20 bg-black/50 hover:bg-black/70 text-white p-3 rounded-full transition-all duration-300"
          aria-label="Previous slide"
        >
          <ChevronLeft className="w-6 h-6" />
        </button>
        <button
          onClick={nextSlide}
          className="absolute right-4 top-1/2 -translate-y-1/2 z-20 bg-black/50 hover:bg-black/70 text-white p-3 rounded-full transition-all duration-300"
          aria-label="Next slide"
        >
          <ChevronRight className="w-6 h-6" />
        </button>

        {/* Slide Indicators */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-20 flex space-x-3">
          {heroImages.map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrentSlide(index)}
              className={`w-3 h-3 rounded-full transition-all duration-300 ${
                index === currentSlide ? "bg-yellow-400 scale-125" : "bg-white/50 hover:bg-white/70"
              }`}
              aria-label={`Go to slide ${index + 1}`}
            />
          ))}
        </div>

        {/* Slide Counter */}
        <div className="absolute top-24 right-4 z-20 bg-black/50 text-white px-4 py-2 rounded-full text-sm">
          {currentSlide + 1} / {heroImages.length}
        </div>
      </section>

      {/* Hotel Introduction */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-4xl font-bold text-black mb-6 font-heading vietnamese-text">
              Chào mừng đến với Hoa Lu City Hotel
            </h2>
            <p className="text-lg text-gray-700 mb-8 leading-relaxed vietnamese-text">
              Tọa lạc tại vị trí đắc địa trong trung tâm thành phố, Hoa Lu City Hotel mang đến cho quý khách trải nghiệm
              nghỉ dưỡng đẳng cấp với dịch vụ 5 sao và không gian sang trọng. Chúng tôi cam kết mang đến những khoảnh
              khắc đáng nhớ nhất cho kỳ nghỉ của bạn.
            </p>
            <div className="grid grid-cols-2 md:grid-cols-6 gap-8 mt-12">
              {amenities.map((amenity, index) => (
                <div key={index} className="text-center">
                  <div className="w-16 h-16 bg-gradient-to-r from-yellow-400 to-yellow-600 rounded-full flex items-center justify-center mx-auto mb-3">
                    <amenity.icon className="w-8 h-8 text-black" />
                  </div>
                  <p className="text-sm font-medium text-gray-700">{amenity.name}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Popular Rooms */}
      <section ref={popularRoomsRef} className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-black mb-4 font-heading vietnamese-text">Phòng phổ biến</h2>
            <p className="text-lg text-gray-600 vietnamese-text">Khám phá các loại phòng sang trọng của chúng tôi</p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {popularRooms.map((room) => (
              <Card
                key={room.id}
                className="overflow-hidden hover:shadow-2xl transition-shadow duration-300 border-0 bg-white"
              >
                <div className="relative h-64">
                  <Image src={room.image || "/placeholder.svg"} alt={room.name} fill className="object-cover" />
                  <div className="absolute top-4 right-4 bg-gradient-to-r from-yellow-400 to-yellow-600 text-black px-3 py-1 rounded-full text-sm font-semibold">
                    {room.price} VNĐ/đêm
                  </div>
                </div>
                <CardContent className="p-6">
                  <h3 className="text-xl font-bold text-black mb-3 vietnamese-text">{room.name}</h3>
                  <div className="flex items-center mb-4">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                    ))}
                  </div>
                  <ul className="space-y-2 mb-6">
                    {room.amenities.map((amenity, index) => (
                      <li key={index} className="text-gray-600 text-sm flex items-center">
                        <div className="w-2 h-2 bg-yellow-400 rounded-full mr-3"></div>
                        {amenity}
                      </li>
                    ))}
                  </ul>
                  <Button
                    className="w-full bg-gradient-to-r from-yellow-400 to-yellow-600 text-black hover:from-yellow-500 hover:to-yellow-700 font-semibold"
                    asChild
                  >
                    <Link href={`/booking?roomType=${room.roomType}`}>Đặt phòng ngay</Link>
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-black">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-4xl font-bold text-white mb-6 font-heading vietnamese-text">
            Sẵn sàng cho kỳ nghỉ đáng nhớ?
          </h2>
          <p className="text-xl text-gray-300 mb-8 max-w-2xl mx-auto vietnamese-text">
            Đặt phòng ngay hôm nay và nhận ưu đãi đặc biệt cho lần đầu tiên trải nghiệm dịch vụ của chúng tôi
          </p>
          <Button
            size="lg"
            className="bg-gradient-to-r from-yellow-400 to-yellow-600 text-black hover:from-yellow-500 hover:to-yellow-700 font-semibold px-12 py-4 text-lg"
          >
            ĐẶT PHÒNG NGAY - GIẢM 20%
          </Button>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-4 gap-8">
            <div>
              <div className="flex items-center space-x-2 mb-4">
                <Image src="/logo.png" alt="Hoa Lu City Hotel" width={40} height={40} />
                <span className="text-yellow-400 font-bold font-heading">HOA LU CITY HOTEL</span>
              </div>
              <p className="text-gray-400 text-sm vietnamese-text">
                Khách sạn 5 sao hàng đầu tại trung tâm thành phố với dịch vụ đẳng cấp quốc tế.
              </p>
            </div>
            <div>
              <h4 className="font-semibold mb-4 text-yellow-400 font-heading">Liên kết nhanh</h4>
              <ul className="space-y-2 text-sm">
                <li>
                  <Link href="/about" className="text-gray-400 hover:text-yellow-400 vietnamese-text">
                    Giới thiệu
                  </Link>
                </li>
                <li>
                  <Link href="/rooms" className="text-gray-400 hover:text-yellow-400 vietnamese-text">
                    Phòng
                  </Link>
                </li>
                <li>
                  <Link href="/booking" className="text-gray-400 hover:text-yellow-400 vietnamese-text">
                    Đặt phòng
                  </Link>
                </li>
                <li>
                  <Link href="/contact" className="text-gray-400 hover:text-yellow-400 vietnamese-text">
                    Liên hệ
                  </Link>
                </li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4 text-yellow-400 font-heading">Dịch vụ</h4>
              <ul className="space-y-2 text-sm text-gray-400">
                <li className="vietnamese-text">Nhà hàng cao cấp</li>
                <li>Spa & Wellness</li>
                <li className="vietnamese-text">Hội nghị & Sự kiện</li>
                <li className="vietnamese-text">Dịch vụ concierge</li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4 text-yellow-400 font-heading">Liên hệ</h4>
              <div className="space-y-2 text-sm text-gray-400">
                <p className="vietnamese-text">255 Lê Thái Tổ, Ninh Bình, Việt Nam</p>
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
