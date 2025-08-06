# Hướng dẫn cài đặt Database Turso cho Hoa Lu City Hotel

## ✅ Thông tin kết nối của bạn:
- **Database URL**: `libsql://database-green-car-vercel-icfg-feldv82f49fo1omxy8sn7r2q.aws-us-east-1.turso.io`
- **Auth Token**: `eyJhbGciOiJFZERTQSIsInR5cCI6IkpXVCJ9...` (đã có)

## 🚀 Bước 1: Cài đặt Turso CLI
\`\`\`bash
# Cài đặt Turso CLI
curl -sSfL https://get.tur.so/install.sh | bash

# Hoặc với npm
npm install -g @libsql/client
\`\`\`

## 🗄️ Bước 2: Chạy Scripts Database
Chạy các scripts theo thứ tự sau:

### 1. Tạo cấu trúc database
\`\`\`bash
turso db shell database-green-car < scripts/turso-01-create-database.sql
\`\`\`

### 2. Chèn dữ liệu mẫu
\`\`\`bash
turso db shell database-green-car < scripts/turso-02-insert-sample-data.sql
\`\`\`

### 3. Tạo bookings mẫu
\`\`\`bash
turso db shell database-green-car < scripts/turso-03-create-sample-bookings.sql
\`\`\`

### 4. Tạo views
\`\`\`bash
turso db shell database-green-car < scripts/turso-04-create-views.sql
\`\`\`

## 🔧 Bước 3: Cấu hình Environment Variables
Thêm vào file `.env.local`:
\`\`\`env
TURSO_DATABASE_URL="libsql://database-green-car-vercel-icfg-feldv82f49fo1omxy8sn7r2q.aws-us-east-1.turso.io"
TURSO_AUTH_TOKEN="eyJhbGciOiJFZERTQSIsInR5cCI6IkpXVCJ9.eyJpYXQiOjE3NTM5NTAyNzMsImlkIjoiNDgyNTUzOWEtZjZiOS00ZTk5LTgyNjMtMDI3MmEzMzkwMzMxIiwicmlkIjoiYWI4YjdiZTAtMDVjNi00ZWM3LThjZmEtNjE4N2FmNDM3YzkyIn0.91W7sWE9omiR10seLcseOrtapyBIqCk64PBskADUD7SJ9z6jUrFF2BzjQcmsFy91p4OvVwUfpnqMhuE4xSsjDQ"
\`\`\`

## 📦 Bước 4: Cài đặt Dependencies
\`\`\`bash
npm install @libsql/client
\`\`\`

## 🧪 Bước 5: Test kết nối
Chạy query test:
\`\`\`bash
turso db shell database-green-car --execute "SELECT COUNT(*) as total_rooms FROM rooms;"
turso db shell database-green-car --execute "SELECT COUNT(*) as total_bookings FROM bookings;"
\`\`\`

## 🌐 Bước 6: Sử dụng API
Sau khi setup xong, bạn có thể sử dụng các API endpoints:

### Get room types:
\`\`\`
GET /api/rooms
\`\`\`

### Get available rooms:
\`\`\`
GET /api/rooms?checkIn=2024-02-01&checkOut=2024-02-03
\`\`\`

### Create booking:
\`\`\`
POST /api/bookings
{
  "firstName": "Nguyễn",
  "lastName": "Văn A",
  "email": "test@example.com",
  "phone": "0901234567",
  "roomType": "1",
  "checkIn": "2024-02-01",
  "checkOut": "2024-02-03",
  "adults": "2",
  "children": "0",
  "rooms": "1",
  "specialRequests": "Phòng tầng cao"
}
\`\`\`

### Get booking details:
\`\`\`
GET /api/bookings?reference=BK2024001
\`\`\`

## 📊 Database Schema
Database sẽ có:
- ✅ **13 bảng chính** với relationships đầy đủ
- ✅ **4 loại phòng** (Standard, Deluxe, Twin Superior, Executive Suite)
- ✅ **14 phòng** trên 5 tầng
- ✅ **5 khách hàng mẫu** với bookings
- ✅ **Khuyến mãi, dịch vụ, nhân viên** đầy đủ
- ✅ **Views tối ưu** cho queries phức tạp
- ✅ **Indexes** để tăng hiệu suất

## 🔍 Troubleshooting
1. **Lỗi authentication**: Kiểm tra TURSO_AUTH_TOKEN có đúng không
2. **Lỗi connection**: Kiểm tra TURSO_DATABASE_URL format
3. **Lỗi SQL**: Turso sử dụng SQLite syntax, không phải MySQL
4. **Lỗi permissions**: Đảm bảo token có quyền write

## 🎯 Tính năng Database
- **Real-time sync**: Turso tự động sync data
- **Edge locations**: Database gần user để giảm latency  
- **SQLite compatible**: Sử dụng SQL quen thuộc
- **Scalable**: Auto-scale theo traffic
- **Backup**: Tự động backup và point-in-time recovery

Sau khi setup xong, website sẽ có database thực tế để quản lý bookings, customers, và tất cả dữ liệu khách sạn!
