# Hướng dẫn cài đặt Database trên Vercel

## Bước 1: Truy cập Vercel Dashboard
1. Đăng nhập vào [Vercel Dashboard](https://vercel.com/dashboard)
2. Chọn project "database-green-car" hoặc tạo project mới
3. Vào tab "Storage" → "Create Database" → chọn "Postgres"

## Bước 2: Kết nối Database
1. Sau khi tạo database, copy connection string
2. Cập nhật environment variables trong project:
   \`\`\`
   DATABASE_URL=your_postgres_connection_string
   \`\`\`

## Bước 3: Chạy Scripts
Chạy các scripts theo thứ tự sau trong Vercel Postgres dashboard hoặc qua psql:

### 1. Tạo bảng và cấu trúc
\`\`\`bash
psql $DATABASE_URL -f scripts/vercel-01-create-database.sql
\`\`\`

### 2. Chèn dữ liệu mẫu
\`\`\`bash
psql $DATABASE_URL -f scripts/vercel-02-insert-sample-data.sql
\`\`\`

### 3. Tạo bookings mẫu
\`\`\`bash
psql $DATABASE_URL -f scripts/vercel-03-create-sample-bookings.sql
\`\`\`

### 4. Tạo views
\`\`\`bash
psql $DATABASE_URL -f scripts/vercel-04-create-views.sql
\`\`\`

## Bước 4: Kiểm tra kết nối
Chạy query test để kiểm tra:
\`\`\`sql
SELECT COUNT(*) FROM room_types;
SELECT COUNT(*) FROM rooms;
SELECT COUNT(*) FROM customers;
SELECT COUNT(*) FROM bookings;
\`\`\`

## Bước 5: Cấu hình Environment Variables
Thêm các biến môi trường sau vào Vercel project:
\`\`\`
DATABASE_URL=your_postgres_connection_string
TURSO_DATABASE_URL=your_turso_url (nếu có)
TURSO_AUTH_TOKEN=your_turso_token (nếu có)
\`\`\`

## Lưu ý quan trọng:
- Scripts đã được chuyển đổi từ MySQL sang PostgreSQL syntax
- Sử dụng SERIAL thay vì AUTO_INCREMENT
- Sử dụng CHECK constraints thay vì ENUM
- Thêm ON CONFLICT DO NOTHING để tránh lỗi duplicate
- Views được tạo với OR REPLACE để có thể cập nhật

## Troubleshooting:
1. **Lỗi connection**: Kiểm tra DATABASE_URL có đúng format không
2. **Lỗi permissions**: Đảm bảo user có quyền CREATE TABLE
3. **Lỗi syntax**: Kiểm tra PostgreSQL version compatibility
4. **Lỗi foreign key**: Chạy scripts theo đúng thứ tự

## Sau khi cài đặt:
Database sẽ có:
- ✅ 13 bảng chính với đầy đủ relationships
- ✅ 4 loại phòng và 14 phòng mẫu
- ✅ 5 khách hàng và 5 bookings mẫu
- ✅ Dữ liệu khuyến mãi, dịch vụ, nhân viên
- ✅ Views để query dễ dàng
- ✅ Indexes để tối ưu performance
