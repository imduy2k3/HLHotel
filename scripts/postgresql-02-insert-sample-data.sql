-- Chèn dữ liệu mẫu cho Hoa Lu City Hotel trên PostgreSQL

-- Chèn dữ liệu loại phòng
INSERT INTO room_types (name, name_en, description, description_en, base_price, max_guests, size_sqm, bed_type, amenities, features) VALUES
('Phòng Standard', 'Standard Room', 'Phòng tiêu chuẩn với đầy đủ tiện nghi cơ bản', 'Standard room with basic amenities', 1800000, 2, 35, '2 Twin Beds', 
 '["Free WiFi", "Air Conditioning", "Mini Bar", "Safe Box", "TV", "City View"]'::jsonb,
 '["City View", "Non-smoking", "Room Service", "Daily Housekeeping"]'::jsonb),

('Phòng Deluxe', 'Deluxe Room', 'Phòng cao cấp với không gian rộng rãi và tiện nghi hiện đại', 'Deluxe room with spacious area and modern amenities', 2500000, 2, 45, '1 King Bed',
 '["Free WiFi", "Premium Amenities", "Mini Bar", "Safe Box", "Smart TV", "Modern Bathroom"]'::jsonb,
 '["City View", "Premium Bedding", "Complimentary Breakfast", "Ceiling Fan"]'::jsonb),

('Phòng Twin Superior', 'Twin Superior Room', 'Phòng twin bed cao cấp với thiết kế hiện đại', 'Superior twin room with modern design', 2200000, 2, 40, '2 Twin Beds',
 '["Free WiFi", "Air Conditioning", "Mini Bar", "Safe Box", "Smart TV", "Premium Linens"]'::jsonb,
 '["Large Windows", "Natural Light", "Modern Furniture", "Landscape Artwork"]'::jsonb),

('Executive Suite', 'Executive Suite', 'Suite cao cấp với phòng khách riêng biệt', 'Executive suite with separate living area', 4200000, 4, 75, '1 King Bed + Sofa Bed',
 '["Free WiFi", "Living Room", "Kitchenette", "Premium Amenities", "Smart TV", "Marble Reception Access"]'::jsonb,
 '["Ocean View", "Separate Living Room", "Butler Service", "Executive Lounge Access"]'::jsonb)
ON CONFLICT (id) DO NOTHING;

-- Chèn dữ liệu phòng
INSERT INTO rooms (room_number, room_type_id, floor, status, view_type) VALUES
-- Tầng 2 - Standard Rooms
('201', 1, 2, 'available', 'City View'),
('202', 1, 2, 'available', 'City View'),
('203', 1, 2, 'occupied', 'City View'),
('204', 1, 2, 'available', 'City View'),
('205', 1, 2, 'available', 'City View'),

-- Tầng 3 - Deluxe Rooms
('301', 2, 3, 'available', 'City View'),
('302', 2, 3, 'available', 'City View'),
('303', 2, 3, 'available', 'City View'),
('304', 2, 3, 'occupied', 'City View'),

-- Tầng 4 - Twin Superior Rooms
('401', 3, 4, 'available', 'City View'),
('402', 3, 4, 'available', 'City View'),
('403', 3, 4, 'available', 'City View'),

-- Tầng 5 - Executive Suites
('501', 4, 5, 'available', 'Ocean View'),
('502', 4, 5, 'available', 'Ocean View')
ON CONFLICT (room_number) DO NOTHING;

-- Chèn dữ liệu khách hàng mẫu
INSERT INTO customers (first_name, last_name, email, phone, nationality, customer_type) VALUES
('Nguyễn', 'Văn An', 'nguyen.van.an@email.com', '0901234567', 'Vietnam', 'regular'),
('Trần', 'Thị Bình', 'tran.thi.binh@email.com', '0912345678', 'Vietnam', 'vip'),
('Lê', 'Hoàng Cường', 'le.hoang.cuong@email.com', '0923456789', 'Vietnam', 'regular'),
('Phạm', 'Thị Dung', 'pham.thi.dung@email.com', '0934567890', 'Vietnam', 'corporate'),
('John', 'Smith', 'john.smith@email.com', '+1234567890', 'USA', 'regular')
ON CONFLICT (email) DO NOTHING;

-- Chèn dữ liệu khuyến mãi
INSERT INTO promotions (code, name, description, type, value, min_nights, valid_from, valid_to, usage_limit, applicable_room_types) VALUES
('EARLY20', 'Ưu đãi đặt sớm', 'Giảm 20% khi đặt trước 30 ngày', 'percentage', 20.00, 1, '2024-01-01', '2024-12-31', 1000, '[1,2,3,4]'::jsonb),
('STAY3GET1', 'Ở 3 đêm tặng 1', 'Miễn phí 1 đêm khi ở 3 đêm', 'free_nights', 1.00, 3, '2024-01-01', '2024-12-31', 500, '[1,2,3,4]'::jsonb),
('WEEKEND15', 'Ưu đãi cuối tuần', 'Giảm 15% cho đặt phòng cuối tuần', 'percentage', 15.00, 2, '2024-01-01', '2024-12-31', 200, '[1,2,3]'::jsonb),
('NEWCUSTOMER', 'Khách hàng mới', 'Giảm 500,000 VNĐ cho lần đầu đặt phòng', 'fixed_amount', 500000.00, 1, '2024-01-01', '2024-12-31', 100, '[2,3,4]'::jsonb)
ON CONFLICT (code) DO NOTHING;

-- Chèn dữ liệu dịch vụ
INSERT INTO services (name, name_en, description, category, price, unit) VALUES
('Dịch vụ Spa', 'Spa Service', 'Massage và chăm sóc sức khỏe', 'Wellness', 800000, 'session'),
('Ăn sáng buffet', 'Breakfast Buffet', 'Buffet sáng đa dạng món Á - Âu', 'Food & Beverage', 350000, 'person'),
('Đưa đón sân bay', 'Airport Transfer', 'Dịch vụ đưa đón sân bay', 'Transportation', 500000, 'trip'),
('Giặt ủi', 'Laundry Service', 'Dịch vụ giặt ủi quần áo', 'Housekeeping', 50000, 'piece'),
('Thuê xe máy', 'Motorbike Rental', 'Thuê xe máy theo ngày', 'Transportation', 200000, 'day'),
('Tour thành phố', 'City Tour', 'Tour tham quan thành phố Ninh Bình', 'Tourism', 1200000, 'person'),
('Phòng họp', 'Meeting Room', 'Thuê phòng họp theo giờ', 'Business', 300000, 'hour');

-- Chèn dữ liệu nhân viên
INSERT INTO staff (employee_id, first_name, last_name, email, phone, position, department, hire_date, salary) VALUES
('EMP001', 'Nguyễn', 'Văn Quản', 'manager@hoalucityhotel.com', '0901111111', 'General Manager', 'Management', '2020-01-15', 25000000),
('EMP002', 'Trần', 'Thị Hoa', 'reception@hoalucityhotel.com', '0902222222', 'Reception Manager', 'Front Office', '2020-03-01', 15000000),
('EMP003', 'Lê', 'Văn Tùng', 'housekeeping@hoalucityhotel.com', '0903333333', 'Housekeeping Supervisor', 'Housekeeping', '2020-06-15', 12000000),
('EMP004', 'Phạm', 'Thị Lan', 'fnb@hoalucityhotel.com', '0904444444', 'F&B Manager', 'Food & Beverage', '2021-01-10', 18000000),
('EMP005', 'Hoàng', 'Văn Nam', 'maintenance@hoalucityhotel.com', '0905555555', 'Maintenance Supervisor', 'Engineering', '2021-05-20', 13000000)
ON CONFLICT (employee_id) DO NOTHING;

-- Chèn cấu hình hệ thống
INSERT INTO system_settings (setting_key, setting_value, description, category, is_public) VALUES
('hotel_name', 'Hoa Lu City Hotel', 'Tên khách sạn', 'General', TRUE),
('hotel_address', '255 Lê Thái Tổ, Ninh Bình, Việt Nam', 'Địa chỉ khách sạn', 'General', TRUE),
('hotel_phone', '(028) 1234 5678', 'Số điện thoại khách sạn', 'General', TRUE),
('hotel_email', 'info@hoalucityhotel.com', 'Email khách sạn', 'General', TRUE),
('check_in_time', '14:00', 'Giờ nhận phòng', 'Policy', TRUE),
('check_out_time', '12:00', 'Giờ trả phòng', 'Policy', TRUE),
('cancellation_hours', '24', 'Số giờ hủy miễn phí', 'Policy', TRUE),
('tax_rate', '10', 'Thuế VAT (%)', 'Financial', FALSE),
('currency', 'VND', 'Đơn vị tiền tệ', 'Financial', TRUE),
('booking_deposit_rate', '30', 'Tỷ lệ đặt cọc (%)', 'Financial', FALSE)
ON CONFLICT (setting_key) DO NOTHING;
