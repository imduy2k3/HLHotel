-- Tạo các Views cho PostgreSQL

-- View: Thông tin đặt phòng chi tiết
CREATE OR REPLACE VIEW booking_details AS
SELECT 
    b.id,
    b.booking_reference,
    CONCAT(c.first_name, ' ', c.last_name) as customer_name,
    c.email as customer_email,
    c.phone as customer_phone,
    rt.name as room_type_name,
    b.check_in_date,
    b.check_out_date,
    b.total_nights,
    b.adults,
    b.children,
    b.rooms_count,
    b.base_amount,
    b.discount_amount,
    b.tax_amount,
    b.total_amount,
    b.status,
    b.payment_status,
    b.special_requests,
    b.created_at as booking_date
FROM bookings b
JOIN customers c ON b.customer_id = c.id
JOIN room_types rt ON b.room_type_id = rt.id;

-- View: Tình trạng phòng
CREATE OR REPLACE VIEW room_status_view AS
SELECT 
    r.id,
    r.room_number,
    rt.name as room_type,
    r.floor,
    r.status,
    r.view_type,
    CASE 
        WHEN ra.id IS NOT NULL AND ra.check_out_date >= CURRENT_DATE THEN 'Occupied'
        WHEN r.status = 'maintenance' THEN 'Under Maintenance'
        WHEN r.status = 'cleaning' THEN 'Being Cleaned'
        ELSE 'Available'
    END as current_status,
    ra.check_out_date as next_available_date
FROM rooms r
JOIN room_types rt ON r.room_type_id = rt.id
LEFT JOIN room_assignments ra ON r.id = ra.room_id 
    AND ra.status IN ('assigned', 'checked_in')
    AND ra.check_out_date >= CURRENT_DATE;

-- View: Doanh thu theo tháng
CREATE OR REPLACE VIEW monthly_revenue AS
SELECT 
    EXTRACT(YEAR FROM b.created_at) as year,
    EXTRACT(MONTH FROM b.created_at) as month,
    COUNT(*) as total_bookings,
    SUM(b.total_amount) as total_revenue,
    AVG(b.total_amount) as average_booking_value,
    SUM(CASE WHEN b.status = 'cancelled' THEN 1 ELSE 0 END) as cancelled_bookings
FROM bookings b
WHERE b.status != 'pending'
GROUP BY EXTRACT(YEAR FROM b.created_at), EXTRACT(MONTH FROM b.created_at)
ORDER BY year DESC, month DESC;

-- View: Đánh giá trung bình theo loại phòng
CREATE OR REPLACE VIEW room_type_ratings AS
SELECT 
    rt.id,
    rt.name as room_type_name,
    COUNT(r.id) as total_reviews,
    AVG(r.rating) as average_rating,
    AVG(r.room_rating) as average_room_rating,
    AVG(r.service_rating) as average_service_rating,
    AVG(r.cleanliness_rating) as average_cleanliness_rating,
    AVG(r.location_rating) as average_location_rating,
    AVG(r.value_rating) as average_value_rating
FROM room_types rt
LEFT JOIN bookings b ON rt.id = b.room_type_id
LEFT JOIN reviews r ON b.id = r.booking_id AND r.is_published = TRUE
GROUP BY rt.id, rt.name;

-- View: Dashboard statistics
CREATE OR REPLACE VIEW dashboard_stats AS
SELECT 
    (SELECT COUNT(*) FROM bookings WHERE status = 'confirmed') as confirmed_bookings,
    (SELECT COUNT(*) FROM bookings WHERE status = 'checked_in') as checked_in_bookings,
    (SELECT COUNT(*) FROM rooms WHERE status = 'available') as available_rooms,
    (SELECT COUNT(*) FROM rooms WHERE status = 'occupied') as occupied_rooms,
    (SELECT COUNT(*) FROM customers) as total_customers,
    (SELECT SUM(total_amount) FROM bookings WHERE status IN ('confirmed', 'checked_in', 'checked_out')) as total_revenue,
    (SELECT AVG(rating) FROM reviews WHERE is_published = TRUE) as average_rating;
