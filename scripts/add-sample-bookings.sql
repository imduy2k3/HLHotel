-- Script to add 20 sample booking records
-- This script adds sample bookings with various statuses and dates

-- Sample bookings with different statuses
INSERT INTO bookings (customer_id, room_type_id, check_in_date, check_out_date, adults, children, total_amount, status, special_requests, booking_reference, created_at) VALUES
-- Pending bookings (5)
(1, 1, '2024-02-15', '2024-02-18', 2, 1, 1500000, 'pending', 'Cần phòng tầng cao, view đẹp', 'BK2024001', '2024-01-20 10:30:00'),
(2, 2, '2024-02-20', '2024-02-23', 1, 0, 2100000, 'pending', 'Phòng yên tĩnh, không hút thuốc', 'BK2024002', '2024-01-21 14:15:00'),
(3, 1, '2024-02-25', '2024-02-28', 3, 0, 1800000, 'pending', 'Cần thêm giường phụ', 'BK2024003', '2024-01-22 09:45:00'),
(4, 3, '2024-03-01', '2024-03-04', 2, 2, 3600000, 'pending', 'Phòng gia đình, có bếp nấu ăn', 'BK2024004', '2024-01-23 16:20:00'),
(5, 2, '2024-03-05', '2024-03-08', 1, 0, 2100000, 'pending', 'Phòng business, có wifi tốt', 'BK2024005', '2024-01-24 11:10:00'),

-- Confirmed bookings (5)
(6, 1, '2024-01-30', '2024-02-02', 2, 0, 1200000, 'confirmed', 'Kỷ niệm ngày cưới', 'BK2024006', '2024-01-15 08:30:00'),
(7, 2, '2024-02-10', '2024-02-13', 1, 0, 2100000, 'confirmed', 'Công tác, cần phòng yên tĩnh', 'BK2024007', '2024-01-16 13:45:00'),
(8, 3, '2024-02-12', '2024-02-15', 4, 1, 4500000, 'confirmed', 'Du lịch gia đình', 'BK2024008', '2024-01-17 10:20:00'),
(9, 1, '2024-02-18', '2024-02-21', 2, 1, 1500000, 'confirmed', 'Nghỉ dưỡng cuối tuần', 'BK2024009', '2024-01-18 15:30:00'),
(10, 2, '2024-02-22', '2024-02-25', 2, 0, 2800000, 'confirmed', 'Honeymoon', 'BK2024010', '2024-01-19 12:00:00'),

-- Checked-in bookings (3)
(11, 1, '2024-01-25', '2024-01-28', 2, 0, 1200000, 'checked_in', 'Đã check-in', 'BK2024011', '2024-01-10 14:30:00'),
(12, 2, '2024-01-26', '2024-01-29', 1, 0, 2100000, 'checked_in', 'Khách VIP', 'BK2024012', '2024-01-11 09:15:00'),
(13, 3, '2024-01-27', '2024-01-30', 3, 2, 3600000, 'checked_in', 'Gia đình đông người', 'BK2024013', '2024-01-12 16:45:00'),

-- Checked-out bookings (4)
(14, 1, '2024-01-15', '2024-01-18', 2, 1, 1500000, 'checked_out', 'Đã trả phòng, hài lòng', 'BK2024014', '2024-01-05 10:20:00'),
(15, 2, '2024-01-18', '2024-01-21', 1, 0, 2100000, 'checked_out', 'Khách business, đánh giá tốt', 'BK2024015', '2024-01-06 13:30:00'),
(16, 3, '2024-01-20', '2024-01-23', 4, 0, 3600000, 'checked_out', 'Nhóm bạn, vui vẻ', 'BK2024016', '2024-01-07 11:45:00'),
(17, 1, '2024-01-22', '2024-01-25', 2, 0, 1200000, 'checked_out', 'Cặp đôi, lãng mạn', 'BK2024017', '2024-01-08 15:10:00'),

-- Cancelled bookings (3)
(18, 2, '2024-02-05', '2024-02-08', 2, 0, 2800000, 'cancelled', 'Hủy do thay đổi kế hoạch', 'BK2024018', '2024-01-12 08:30:00'),
(19, 1, '2024-02-08', '2024-02-11', 1, 0, 1200000, 'cancelled', 'Hủy do bệnh', 'BK2024019', '2024-01-13 14:20:00'),
(20, 3, '2024-02-12', '2024-02-15', 3, 1, 3600000, 'cancelled', 'Hủy do thời tiết xấu', 'BK2024020', '2024-01-14 16:50:00');

-- Update booking references to be more realistic
UPDATE bookings SET booking_reference = CONCAT('HL', LPAD(id, 6, '0')) WHERE id > 0;

