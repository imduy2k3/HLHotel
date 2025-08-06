# PostgreSQL Database Setup Guide

## Cấu hình kết nối PostgreSQL cho Hoa Lu City Hotel

### 1. Thông tin kết nối

```
Host: 103.104.119.144
Port: 5432
Database: hoalucity
Username: hoalucity
Password: TicketX123
```

**Connection String:**
```
postgresql://hoalucity:TicketX123@103.104.119.144:5432/hoalucity
```

### 2. Cài đặt Dependencies

Dự án đã được cập nhật để sử dụng PostgreSQL client:

```bash
npm install pg @types/pg
```

### 3. Cấu hình môi trường

Tạo file `.env.local` trong thư mục gốc của dự án:

```env
# PostgreSQL Database Configuration
DATABASE_URL=postgresql://hoalucity:TicketX123@103.104.119.144:5432/hoalucity
```

### 4. Cấu trúc Database

Database đã được thiết lập với các bảng và dữ liệu mẫu:

#### Bảng chính:
- `room_types` - Loại phòng
- `rooms` - Danh sách phòng
- `customers` - Khách hàng
- `bookings` - Đặt phòng
- `room_assignments` - Phân phòng
- `payments` - Thanh toán
- `reviews` - Đánh giá
- `promotions` - Khuyến mãi
- `services` - Dịch vụ
- `staff` - Nhân viên
- `system_settings` - Cài đặt hệ thống

#### Views (Khung nhìn):
- `booking_details` - Chi tiết đặt phòng
- `room_status_view` - Trạng thái phòng
- `room_type_ratings` - Đánh giá loại phòng
- `monthly_revenue` - Doanh thu hàng tháng

### 5. Kiểm tra kết nối

Chạy script kiểm tra kết nối:

```bash
node scripts/test-postgres-connection.js
```

### 6. Thay đổi chính từ Turso/SQLite sang PostgreSQL

#### Database Client:
- **Trước:** `@libsql/client`
- **Sau:** `pg` (PostgreSQL client)

#### Syntax thay đổi:
- **Trước:** SQLite syntax (`?` placeholders, `date('now')`, `strftime()`)
- **Sau:** PostgreSQL syntax (`$1, $2` placeholders, `CURRENT_DATE`, `EXTRACT()`)

#### Boolean values:
- **Trước:** `1` và `0`
- **Sau:** `true` và `false`

#### Auto-increment ID:
- **Trước:** `result.lastInsertRowid`
- **Sau:** `RETURNING id` clause và `result.rows[0].id`

### 7. Connection Pool

Ứng dụng sử dụng connection pool để tối ưu hiệu suất:

```typescript
const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
  ssl: false,
  max: 20, // Tối đa 20 kết nối
  idleTimeoutMillis: 30000,
  connectionTimeoutMillis: 2000,
})
```

### 8. Error Handling

Tất cả các truy vấn được bao bọc trong try-catch blocks và sử dụng connection pool với automatic cleanup.

### 9. Development và Production

#### Development:
- Sử dụng connection string trực tiếp trong `.env.local`

#### Production (Vercel):
- Thiết lập biến môi trường `DATABASE_URL` trong Vercel dashboard

### 10. Backup và Maintenance

- Database được host trên server PostgreSQL độc lập
- Thực hiện backup định kỳ
- Monitor connection pool và performance

### 11. Troubleshooting

#### Nếu không kết nối được:
1. Kiểm tra firewall và network connectivity
2. Xác minh thông tin đăng nhập
3. Đảm bảo PostgreSQL service đang chạy
4. Kiểm tra port 5432 có mở không

#### Lỗi thường gặp:
- `ECONNREFUSED`: Server không khả dụng
- `authentication failed`: Sai username/password
- `database does not exist`: Database chưa được tạo
- `relation does not exist`: Bảng chưa được tạo

### 12. Performance Tips

- Sử dụng connection pooling
- Index các cột thường query
- Optimize các truy vấn phức tạp
- Monitor slow queries

---

✅ **Database setup hoàn tất và sẵn sàng sử dụng!**
