"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { MapPin, Phone, Mail, Clock, Facebook, Instagram, Twitter } from "lucide-react"
import Image from "next/image"
import Link from "next/link"

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    subject: "",
    message: "",
  })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    // Handle form submission
    alert("Cảm ơn bạn đã liên hệ! Chúng tôi sẽ phản hồi trong vòng 24 giờ.")
    setFormData({ name: "", email: "", phone: "", subject: "", message: "" })
  }

  const contactInfo = [
    {
      icon: MapPin,
      title: "Địa chỉ",
      content: "255 Lê Thái Tổ, Ninh Bình",
      subContent: "Việt Nam",
    },
    {
      icon: Phone,
      title: "Điện thoại",
      content: "(028) 1234 5678",
      subContent: "Hotline: 1900 1234",
    },
    {
      icon: Mail,
      title: "Email",
      content: "info@hoalucityhotel.com",
      subContent: "booking@hoalucityhotel.com",
    },
    {
      icon: Clock,
      title: "Giờ làm việc",
      content: "24/7 - Phục vụ quý khách",
      subContent: "Lễ tân luôn sẵn sàng hỗ trợ",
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
              <Link href="/rooms" className="text-white hover:text-yellow-400 transition-colors">
                Phòng
              </Link>
              <Link href="/booking" className="text-white hover:text-yellow-400 transition-colors">
                Đặt phòng
              </Link>
              <Link href="/contact" className="text-yellow-400 hover:text-yellow-300 transition-colors">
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
            Liên hệ{" "}
            <span className="bg-gradient-to-r from-yellow-400 to-yellow-600 bg-clip-text text-transparent">
              với chúng tôi
            </span>
          </h1>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            Chúng tôi luôn sẵn sàng hỗ trợ và tư vấn cho quý khách 24/7
          </p>
        </div>
      </section>

      {/* Contact Info Cards */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-4 gap-6 mb-16">
            {contactInfo.map((info, index) => (
              <Card key={index} className="text-center border-0 shadow-lg hover:shadow-xl transition-shadow">
                <CardContent className="p-6">
                  <div className="w-16 h-16 bg-gradient-to-r from-yellow-400 to-yellow-600 rounded-full flex items-center justify-center mx-auto mb-4">
                    <info.icon className="w-8 h-8 text-black" />
                  </div>
                  <h3 className="text-xl font-bold text-black mb-2">{info.title}</h3>
                  <p className="text-gray-700 font-semibold">{info.content}</p>
                  <p className="text-gray-500 text-sm mt-1">{info.subContent}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Form & Map */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12">
            {/* Contact Form */}
            <div>
              <Card className="border-0 shadow-lg">
                <CardHeader>
                  <CardTitle className="text-2xl text-black">Gửi tin nhắn cho chúng tôi</CardTitle>
                  <p className="text-gray-600">Điền thông tin bên dưới và chúng tôi sẽ liên hệ lại sớm nhất</p>
                </CardHeader>
                <CardContent>
                  <form onSubmit={handleSubmit} className="space-y-6">
                    <div>
                      <Label htmlFor="name">Họ và tên *</Label>
                      <Input
                        id="name"
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        className="mt-1"
                        placeholder="Nhập họ và tên"
                        required
                      />
                    </div>
                    <div className="grid md:grid-cols-2 gap-4">
                      <div>
                        <Label htmlFor="email">Email *</Label>
                        <Input
                          id="email"
                          type="email"
                          value={formData.email}
                          onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                          className="mt-1"
                          placeholder="email@example.com"
                          required
                        />
                      </div>
                      <div>
                        <Label htmlFor="phone">Số điện thoại</Label>
                        <Input
                          id="phone"
                          value={formData.phone}
                          onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                          className="mt-1"
                          placeholder="0123 456 789"
                        />
                      </div>
                    </div>
                    <div>
                      <Label htmlFor="subject">Chủ đề *</Label>
                      <Input
                        id="subject"
                        value={formData.subject}
                        onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                        className="mt-1"
                        placeholder="Chủ đề tin nhắn"
                        required
                      />
                    </div>
                    <div>
                      <Label htmlFor="message">Nội dung *</Label>
                      <Textarea
                        id="message"
                        value={formData.message}
                        onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                        className="mt-1"
                        placeholder="Nhập nội dung tin nhắn..."
                        rows={5}
                        required
                      />
                    </div>
                    <Button
                      type="submit"
                      className="w-full bg-gradient-to-r from-yellow-400 to-yellow-600 text-black hover:from-yellow-500 hover:to-yellow-700 font-semibold"
                    >
                      Gửi tin nhắn
                    </Button>
                  </form>
                </CardContent>
              </Card>
            </div>

            {/* Map & Additional Info */}
            <div className="space-y-8">
              {/* Map Placeholder */}
              <Card className="border-0 shadow-lg">
                <CardContent className="p-0">
                  <div className="h-80 bg-gray-200 rounded-lg flex items-center justify-center">
                    <div className="text-center">
                      <MapPin className="w-12 h-12 text-gray-400 mx-auto mb-2" />
                      <p className="text-gray-500">Google Maps sẽ được tích hợp tại đây</p>
                      <p className="text-sm text-gray-400">255 Lê Thái Tổ, Ninh Bình, Việt Nam</p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Additional Services */}
              <Card className="border-0 shadow-lg">
                <CardHeader>
                  <CardTitle className="text-xl text-black">Dịch vụ hỗ trợ</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex items-start space-x-3">
                    <div className="w-2 h-2 bg-yellow-400 rounded-full mt-2"></div>
                    <div>
                      <h4 className="font-semibold text-black">Tư vấn đặt phòng</h4>
                      <p className="text-gray-600 text-sm">Hỗ trợ chọn phòng phù hợp với nhu cầu</p>
                    </div>
                  </div>
                  <div className="flex items-start space-x-3">
                    <div className="w-2 h-2 bg-yellow-400 rounded-full mt-2"></div>
                    <div>
                      <h4 className="font-semibold text-black">Dịch vụ concierge</h4>
                      <p className="text-gray-600 text-sm">Hỗ trợ tour du lịch, vận chuyển</p>
                    </div>
                  </div>
                  <div className="flex items-start space-x-3">
                    <div className="w-2 h-2 bg-yellow-400 rounded-full mt-2"></div>
                    <div>
                      <h4 className="font-semibold text-black">Sự kiện & Hội nghị</h4>
                      <p className="text-gray-600 text-sm">Tổ chức sự kiện chuyên nghiệp</p>
                    </div>
                  </div>
                  <div className="flex items-start space-x-3">
                    <div className="w-2 h-2 bg-yellow-400 rounded-full mt-2"></div>
                    <div>
                      <h4 className="font-semibold text-black">Hỗ trợ khẩn cấp</h4>
                      <p className="text-gray-600 text-sm">Hỗ trợ 24/7 cho mọi tình huống</p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Social Media */}
              <Card className="border-0 shadow-lg">
                <CardHeader>
                  <CardTitle className="text-xl text-black">Kết nối với chúng tôi</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="flex space-x-4">
                    <Button size="icon" className="bg-blue-600 hover:bg-blue-700">
                      <Facebook className="w-5 h-5" />
                    </Button>
                    <Button size="icon" className="bg-pink-600 hover:bg-pink-700">
                      <Instagram className="w-5 h-5" />
                    </Button>
                    <Button size="icon" className="bg-blue-400 hover:bg-blue-500">
                      <Twitter className="w-5 h-5" />
                    </Button>
                  </div>
                  <p className="text-gray-600 text-sm mt-4">
                    Theo dõi chúng tôi để cập nhật những ưu đãi và sự kiện mới nhất
                  </p>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-black mb-4">Câu hỏi thường gặp</h2>
            <p className="text-lg text-gray-600">Những thông tin hữu ích cho chuyến nghỉ dưỡng của bạn</p>
          </div>
          <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            {[
              {
                question: "Thời gian nhận và trả phòng?",
                answer:
                  "Nhận phòng: 14:00 | Trả phòng: 12:00. Chúng tôi có thể hỗ trợ early check-in/late check-out tùy tình hình phòng trống.",
              },
              {
                question: "Khách sạn có chỗ đậu xe không?",
                answer:
                  "Có, chúng tôi cung cấp dịch vụ valet parking miễn phí cho khách lưu trú và có bãi đậu xe an toàn 24/7.",
              },
              {
                question: "Có dịch vụ đưa đón sân bay không?",
                answer:
                  "Có, chúng tôi cung cấp dịch vụ đưa đón sân bay với phí phụ thu. Vui lòng liên hệ trước 24 giờ để đặt lịch.",
              },
              {
                question: "Chính sách hủy đặt phòng?",
                answer:
                  "Miễn phí hủy trước 24 giờ. Hủy trong vòng 24 giờ sẽ tính phí 1 đêm. Chính sách có thể khác trong mùa cao điểm.",
              },
            ].map((faq, index) => (
              <Card key={index} className="border-0 shadow-lg">
                <CardContent className="p-6">
                  <h3 className="font-bold text-black mb-3">{faq.question}</h3>
                  <p className="text-gray-700">{faq.answer}</p>
                </CardContent>
              </Card>
            ))}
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
