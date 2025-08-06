-- Tạo các View và Stored Procedures hữu ích
USE hoa_lu_hotel;

-- View: Thông tin đặt phòng chi tiết
CREATE VIEW booking_details AS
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
CREATE VIEW room_status_view AS
SELECT 
    r.id,
    r.room_number,
    rt.name as room_type,
    r.floor,
    r.status,
    r.view_type,
    CASE 
        WHEN ra.id IS NOT NULL AND ra.check_out_date >= CURDATE() THEN 'Occupied'
        WHEN r.status = 'maintenance' THEN 'Under Maintenance'
        WHEN r.status = 'cleaning' THEN 'Being Cleaned'
        ELSE 'Available'
    END as current_status,
    ra.check_out_date as next_available_date
FROM rooms r
JOIN room_types rt ON r.room_type_id = rt.id
LEFT JOIN room_assignments ra ON r.id = ra.room_id 
    AND ra.status IN ('assigned', 'checked_in')
    AND ra.check_out_date >= CURDATE();

-- View: Doanh thu theo tháng
CREATE VIEW monthly_revenue AS
SELECT 
    YEAR(b.created_at) as year,
    MONTH(b.created_at) as month,
    COUNT(*) as total_bookings,
    SUM(b.total_amount) as total_revenue,
    AVG(b.total_amount) as average_booking_value,
    SUM(CASE WHEN b.status = 'cancelled' THEN 1 ELSE 0 END) as cancelled_bookings
FROM bookings b
WHERE b.status != 'pending'
GROUP BY YEAR(b.created_at), MONTH(b.created_at)
ORDER BY year DESC, month DESC;

-- View: Đánh giá trung bình theo loại phòng
CREATE VIEW room_type_ratings AS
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

-- Stored Procedure: Kiểm tra phòng trống
DELIMITER //
CREATE PROCEDURE CheckRoomAvailability(
    IN p_check_in DATE,
    IN p_check_out DATE,
    IN p_room_type_id INT
)
BEGIN
    SELECT 
        r.id,
        r.room_number,
        rt.name as room_type,
        r.floor,
        r.view_type
    FROM rooms r
    JOIN room_types rt ON r.room_type_id = rt.id
    WHERE r.room_type_id = p_room_type_id
    AND r.status = 'available'
    AND r.id NOT IN (
        SELECT DISTINCT ra.room_id
        FROM room_assignments ra
        WHERE ra.status IN ('assigned', 'checked_in')
        AND (
            (ra.check_in_date <= p_check_in AND ra.check_out_date > p_check_in)
            OR (ra.check_in_date < p_check_out AND ra.check_out_date >= p_check_out)
            OR (ra.check_in_date >= p_check_in AND ra.check_out_date <= p_check_out)
        )
    )
    ORDER BY r.room_number;
END //
DELIMITER ;

-- Stored Procedure: Tạo booking reference tự động
DELIMITER //
CREATE PROCEDURE GenerateBookingReference(OUT booking_ref VARCHAR(20))
BEGIN
    DECLARE ref_count INT;
    DECLARE current_year VARCHAR(4);
    
    SET current_year = YEAR(CURDATE());
    
    SELECT COUNT(*) + 1 INTO ref_count
    FROM bookings 
    WHERE YEAR(created_at) = current_year;
    
    SET booking_ref = CONCAT('BK', current_year, LPAD(ref_count, 3, '0'));
END //
DELIMITER ;

-- Stored Procedure: Tính toán giá phòng với khuyến mãi
DELIMITER //
CREATE PROCEDURE CalculateBookingPrice(
    IN p_room_type_id INT,
    IN p_check_in DATE,
    IN p_check_out DATE,
    IN p_rooms_count INT,
    IN p_promotion_code VARCHAR(20),
    OUT p_base_amount DECIMAL(10,2),
    OUT p_discount_amount DECIMAL(10,2),
    OUT p_tax_amount DECIMAL(10,2),
    OUT p_total_amount DECIMAL(10,2)
)
BEGIN
    DECLARE v_nights INT;
    DECLARE v_room_price DECIMAL(10,2);
    DECLARE v_promotion_id INT;
    DECLARE v_promotion_type VARCHAR(20);
    DECLARE v_promotion_value DECIMAL(10,2);
    DECLARE v_tax_rate DECIMAL(5,2);
    
    -- Tính số đêm
    SET v_nights = DATEDIFF(p_check_out, p_check_in);
    
    -- Lấy giá phòng
    SELECT base_price INTO v_room_price
    FROM room_types 
    WHERE id = p_room_type_id;
    
    -- Tính giá cơ bản
    SET p_base_amount = v_room_price * v_nights * p_rooms_count;
    
    -- Kiểm tra khuyến mãi
    SET p_discount_amount = 0;
    IF p_promotion_code IS NOT NULL AND p_promotion_code != '' THEN
        SELECT id, type, value INTO v_promotion_id, v_promotion_type, v_promotion_value
        FROM promotions
        WHERE code = p_promotion_code
        AND is_active = TRUE
        AND valid_from <= CURDATE()
        AND valid_to >= CURDATE()
        AND (usage_limit IS NULL OR used_count < usage_limit)
        AND JSON_CONTAINS(applicable_room_types, CAST(p_room_type_id AS JSON))
        LIMIT 1;
        
        IF v_promotion_id IS NOT NULL THEN
            IF v_promotion_type = 'percentage' THEN
                SET p_discount_amount = p_base_amount * v_promotion_value / 100;
            ELSEIF v_promotion_type = 'fixed_amount' THEN
                SET p_discount_amount = v_promotion_value;
            ELSEIF v_promotion_type = 'free_nights' THEN
                SET p_discount_amount = v_room_price * v_promotion_value * p_rooms_count;
            END IF;
        END IF;
    END IF;
    
    -- Lấy thuế suất
    SELECT CAST(setting_value AS DECIMAL(5,2)) INTO v_tax_rate
    FROM system_settings
    WHERE setting_key = 'tax_rate';
    
    -- Tính thuế và tổng tiền
    SET p_tax_amount = (p_base_amount - p_discount_amount) * v_tax_rate / 100;
    SET p_total_amount = p_base_amount - p_discount_amount + p_tax_amount;
END //
DELIMITER ;

-- Function: Kiểm tra khách hàng VIP
DELIMITER //
CREATE FUNCTION IsVIPCustomer(customer_id INT) 
RETURNS BOOLEAN
READS SQL DATA
DETERMINISTIC
BEGIN
    DECLARE booking_count INT;
    DECLARE total_spent DECIMAL(12,2);
    
    SELECT COUNT(*), COALESCE(SUM(total_amount), 0)
    INTO booking_count, total_spent
    FROM bookings
    WHERE customer_id = customer_id
    AND status IN ('confirmed', 'checked_in', 'checked_out');
    
    RETURN (booking_count >= 5 OR total_spent >= 50000000);
END //
DELIMITER ;

COMMIT;
