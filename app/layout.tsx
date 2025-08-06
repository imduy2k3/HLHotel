import type React from "react"
import type { Metadata } from "next"
import { Inter, Playfair_Display } from "next/font/google"
import "./globals.css"

const inter = Inter({
  subsets: ["latin", "vietnamese"],
  display: "swap",
  variable: "--font-inter",
})

const playfair = Playfair_Display({
  subsets: ["latin", "vietnamese"],
  display: "swap",
  variable: "--font-playfair",
})

export const metadata: Metadata = {
  title: "Hoa Lu City Hotel - Khách sạn 5 sao sang trọng",
  description: "Trải nghiệm nghỉ dưỡng đẳng cấp tại Hoa Lu City Hotel với dịch vụ 5 sao và không gian sang trọng",
  generator: "v0.dev",
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="vi" className={`${inter.variable} ${playfair.variable}`}>
      <body className={`${inter.className} vietnamese-text antialiased`}>{children}</body>
    </html>
  )
}
