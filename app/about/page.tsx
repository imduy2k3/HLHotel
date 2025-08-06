import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Award, Users, Globe, Heart } from "lucide-react"
import Image from "next/image"
import Link from "next/link"

export default function AboutPage() {
  const achievements = [
    { icon: Award, title: "Giải thưởng xuất sắc", desc: "Top 10 khách sạn tốt nhất Việt Nam 2024" },
    { icon: Users, title: "Khách hàng hài lòng", desc: "Hơn 50,000 khách hàng tin tưởng" },
    { icon: Globe, title: "Tiêu chuẩn quốc tế", desc: "Chứng nhận ISO 9001:2015" },
    { icon: Heart, title: "Dịch vụ tận tâm", desc: "Đánh giá 4.9/5 sao từ khách hàng" },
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
              <Link href="/about" className="text-yellow-400 hover:text-yellow-300 transition-colors">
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

      {/* Hero Section */}
      <section className="pt-24 pb-12 bg-gradient-to-r from-black to-gray-900">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-5xl font-bold text-white mb-6">
            Về{" "}
            <span className="bg-gradient-to-r from-yellow-400 to-yellow-600 bg-clip-text text-transparent">
              Hoa Lu City Hotel
            </span>
          </h1>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            Câu chuyện về sự xuất sắc, đẳng cấp và cam kết mang đến trải nghiệm tuyệt vời nhất
          </p>
        </div>
      </section>

      {/* Brand Story */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-4xl font-bold text-black mb-6">Lịch sử thương hiệu</h2>
              <p className="text-lg text-gray-700 mb-6 leading-relaxed">
                Được thành lập vào năm 2010, Hoa Lu City Hotel đã trở thành biểu tượng của sự sang trọng và dịch vụ xuất
                sắc tại Việt Nam. Từ những ngày đầu khiêm tốn, chúng tôi đã không ngừng phát triển và hoàn thiện để trở
                thành một trong những khách sạn hàng đầu.
              </p>
              <p className="text-lg text-gray-700 mb-8 leading-relaxed">
                Với triết lý "Mỗi khách hàng là một câu chuyện đặc biệt", chúng tôi cam kết mang đến những trải nghiệm
                cá nhân hóa và đáng nhớ cho từng vị khách.
              </p>
              <Button className="bg-gradient-to-r from-yellow-400 to-yellow-600 text-black hover:from-yellow-500 hover:to-yellow-700 font-semibold">
                Khám phá thêm
              </Button>
            </div>
            <div className="relative">
              <Image
                src="/placeholder.svg?height=500&width=600"
                alt="Hotel Lobby"
                width={600}
                height={500}
                className="rounded-lg shadow-2xl"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Vision & Mission */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-4xl font-bold text-black mb-4">Tầm nhìn & Sứ mệnh</h2>
              <p className="text-lg text-gray-600">Định hướng phát triển bền vững và cam kết với khách hàng</p>
            </div>
            <div className="grid md:grid-cols-2 gap-8">
              <Card className="p-8 border-0 shadow-lg">
                <CardContent className="p-0">
                  <div className="w-16 h-16 bg-gradient-to-r from-yellow-400 to-yellow-600 rounded-full flex items-center justify-center mb-6">
                    <Globe className="w-8 h-8 text-black" />
                  </div>
                  <h3 className="text-2xl font-bold text-black mb-4">Tầm nhìn</h3>
                  <p className="text-gray-700 leading-relaxed">
                    Trở thành chuỗi khách sạn hàng đầu Đông Nam Á, được công nhận về chất lượng dịch vụ xuất sắc và trải
                    nghiệm khách hàng đẳng cấp quốc tế.
                  </p>
                </CardContent>
              </Card>
              <Card className="p-8 border-0 shadow-lg">
                <CardContent className="p-0">
                  <div className="w-16 h-16 bg-gradient-to-r from-yellow-400 to-yellow-600 rounded-full flex items-center justify-center mb-6">
                    <Heart className="w-8 h-8 text-black" />
                  </div>
                  <h3 className="text-2xl font-bold text-black mb-4">Sứ mệnh</h3>
                  <p className="text-gray-700 leading-relaxed">
                    Mang đến những trải nghiệm nghỉ dưỡng đáng nhớ, vượt trên mong đợi của khách hàng thông qua dịch vụ
                    tận tâm và không gian sang trọng.
                  </p>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Achievements */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-black mb-4">Thành tựu nổi bật</h2>
            <p className="text-lg text-gray-600">Những con số và giải thưởng khẳng định chất lượng</p>
          </div>
          <div className="grid md:grid-cols-4 gap-8">
            {achievements.map((achievement, index) => (
              <div key={index} className="text-center">
                <div className="w-20 h-20 bg-gradient-to-r from-yellow-400 to-yellow-600 rounded-full flex items-center justify-center mx-auto mb-4">
                  <achievement.icon className="w-10 h-10 text-black" />
                </div>
                <h3 className="text-xl font-bold text-black mb-2">{achievement.title}</h3>
                <p className="text-gray-600">{achievement.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-black mb-4">Đội ngũ chuyên nghiệp</h2>
            <p className="text-lg text-gray-600">Những con người tạo nên sự khác biệt</p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              { name: "Nguyễn Văn A", position: "Tổng Giám Đốc", image: "/placeholder.svg?height=300&width=300" },
              { name: "Trần Thị B", position: "Giám Đốc Vận Hành", image: "/placeholder.svg?height=300&width=300" },
              { name: "Lê Văn C", position: "Trưởng Bộ Phận F&B", image: "/placeholder.svg?height=300&width=300" },
            ].map((member, index) => (
              <Card key={index} className="overflow-hidden border-0 shadow-lg">
                <div className="relative h-64">
                  <Image src={member.image || "/placeholder.svg"} alt={member.name} fill className="object-cover" />
                </div>
                <CardContent className="p-6 text-center">
                  <h3 className="text-xl font-bold text-black mb-2">{member.name}</h3>
                  <p className="text-yellow-600 font-semibold">{member.position}</p>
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
