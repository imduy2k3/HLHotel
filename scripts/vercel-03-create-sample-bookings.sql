-- Tạo dữ liệu đặt phòng mẫu cho Vercel
-- Chèn đặt phòng mẫu
INSERT INTO bookings (booking_reference, customer_id, room_type_id, check_in_date, check_out_date, adults, children, rooms_count, total_nights, base_amount, discount_amount, tax_amount, total_amount, status, payment_status, special_requests, booking_source) VALUES
('BK2024001', 1, 2, '2024-02-15', '2024-02-18', 2, 0, 1, 3, 7500000, 0, 750000, 8250000, 'confirmed', 'paid', 'Phòng tầng cao, view đẹp', 'website'),
('BK2024002', 2, 4, '2024-02-20', '2024-02-25', 2, 1, 1, 5, 21000000, 4200000, 1680000, 18480000, 'confirmed', 'partial', 'Cần giường phụ cho trẻ em', 'website'),
('BK2024003', 3, 1, '2024-02-10', '2024-02-12', 1, 0, 1, 2, 3600000, 0, 360000, 3960000, 'checked_out', 'paid', '', 'phone'),
('BK2024004', 4, 3, '2024-02-25', '2024-02-28', 2, 0, 2, 3, 13200000, 1980000, 1122000, 12342000, 'pending', 'pending', 'Phòng gần nhau', 'website'),
('BK2024005', 5, 2, '2024-03-01', '2024-03-05', 2, 0, 1, 4, 10000000, 2000000, 800000, 8800000, 'confirmed', 'paid', 'Late check-in', 'online')
ON CONFLICT (booking_reference) DO NOTHING;

-- Phân bổ phòng cho đặt phòng
INSERT INTO room_assignments (booking_id, room_id, check_in_date, check_out_date, actual_check_in, actual_check_out, status) VALUES
(1, 4, '2024-02-15', '2024-02-18', '2024-02-15 15:30:00', NULL, 'checked_in'),
(2, 13, '2024-02-20', '2024-02-25', NULL, NULL, 'assigned'),
(3, 1, '2024-02-10', '2024-02-12', '2024-02-10 14:15:00', '2024-02-12 11:45:00', 'checked_out'),
(4, 10, '2024-02-25', '2024-02-28', NULL, NULL, 'assigned'),
(4, 11, '2024-02-25', '2024-02-28', NULL, NULL, 'assigned'),
(5, 5, '2024-03-01', '2024-03-05', NULL, NULL, 'assigned')
ON CONFLICT DO NOTHING;

-- Chèn thanh toán
INSERT INTO payments (booking_id, payment_method, amount, transaction_id, status, payment_date) VALUES
(1, 'credit_card', 8250000, 'TXN2024001', 'completed', '2024-01-20 10:30:00'),
(2, 'bank_transfer', 5544000, 'TXN2024002', 'completed', '2024-01-25 14:20:00'),
(3, 'cash', 3960000, 'CASH001', 'completed', '2024-02-10 14:15:00'),
(5, 'online', 8800000, 'ON2024001', 'completed', '2024-02-15 09:45:00')
ON CONFLICT DO NOTHING;

-- Chèn sử dụng khuyến mãi
INSERT INTO promotion_usage (booking_id, promotion_id, discount_amount) VALUES
(2, 2, 4200000), -- Stay 3 get 1 free
(4, 1, 1980000), -- Early booking 20%
(5, 1, 2000000) -- Early booking 20%
ON CONFLICT DO NOTHING;

-- Chèn dịch vụ đặt thêm
INSERT INTO booking_services (booking_id, service_id, quantity, unit_price, total_price, service_date, status) VALUES
(1, 2, 2, 350000, 700000, '2024-02-16', 'completed'),
(1, 1, 1, 800000, 800000, '2024-02-17', 'completed'),
(2, 3, 2, 500000, 1000000, '2024-02-20', 'confirmed'),
(2, 6, 3, 1200000, 3600000, '2024-02-22', 'confirmed'),
(5, 2, 2, 350000, 700000, '2024-03-02', 'pending')
ON CONFLICT DO NOTHING;

-- Chèn đánh giá
INSERT INTO reviews (booking_id, customer_id, rating, title, comment, room_rating, service_rating, cleanliness_rating, location_rating, value_rating, is_verified, is_published) VALUES
(3, 3, 5, 'Trải nghiệm tuyệt vời!', 'Khách sạn rất đẹp, nhân viên thân thiện, phòng sạch sẽ. Sẽ quay lại lần sau!', 5, 5, 5, 4, 5, TRUE, TRUE),
(1, 1, 4, 'Khách sạn tốt', 'Phòng đẹp, dịch vụ tốt. Chỉ có điều bãi đậu xe hơi nhỏ.', 4, 4, 5, 4, 4, TRUE, TRUE)
ON CONFLICT DO NOTHING;

-- Cập nhật số lần sử dụng khuyến mãi
UPDATE promotions SET used_count = 2 WHERE code = 'EARLY20';
UPDATE promotions SET used_count = 1 WHERE code = 'STAY3GET1';
