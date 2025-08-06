-- Tạo các Triggers để tự động hóa một số tác vụ
USE hoa_lu_hotel;

-- Trigger: Tự động cập nhật loyalty points khi booking hoàn thành
DELIMITER //
CREATE TRIGGER update_loyalty_points
AFTER UPDATE ON bookings
FOR EACH ROW
BEGIN
    IF NEW.status = 'checked_out' AND OLD.status != 'checked_out' THEN
        UPDATE customers 
        SET loyalty_points = loyalty_points + FLOOR(NEW.total_amount / 100000)
        WHERE id = NEW.customer_id;
    END IF;
END //
DELIMITER ;

-- Trigger: Tự động cập nhật customer type thành VIP
DELIMITER //
CREATE TRIGGER update_customer_type
AFTER UPDATE ON customers
FOR EACH ROW
BEGIN
    IF NEW.loyalty_points >= 1000 AND OLD.customer_type != 'vip' THEN
        UPDATE customers 
        SET customer_type = 'vip'
        WHERE id = NEW.id;
    END IF;
END //
DELIMITER ;

-- Trigger: Ghi log khi có thay đổi booking
DELIMITER //
CREATE TRIGGER log_booking_changes
AFTER UPDATE ON bookings
FOR EACH ROW
BEGIN
    INSERT INTO activity_logs (table_name, record_id, action, old_values, new_values, user_type)
    VALUES (
        'bookings',
        NEW.id,
        'update',
        JSON_OBJECT(
            'status', OLD.status,
            'payment_status', OLD.payment_status,
            'total_amount', OLD.total_amount
        ),
        JSON_OBJECT(
            'status', NEW.status,
            'payment_status', NEW.payment_status,
            'total_amount', NEW.total_amount
        ),
        'staff'
    );
END //
DELIMITER ;

-- Trigger: Tự động cập nhật used_count cho promotions
DELIMITER //
CREATE TRIGGER update_promotion_usage
AFTER INSERT ON promotion_usage
FOR EACH ROW
BEGIN
    UPDATE promotions 
    SET used_count = used_count + 1
    WHERE id = NEW.promotion_id;
END //
DELIMITER ;

-- Trigger: Tự động cập nhật trạng thái phòng khi check-in/check-out
DELIMITER //
CREATE TRIGGER update_room_status_checkin
AFTER UPDATE ON room_assignments
FOR EACH ROW
BEGIN
    IF NEW.status = 'checked_in' AND OLD.status != 'checked_in' THEN
        UPDATE rooms 
        SET status = 'occupied'
        WHERE id = NEW.room_id;
    ELSEIF NEW.status = 'checked_out' AND OLD.status != 'checked_out' THEN
        UPDATE rooms 
        SET status = 'cleaning'
        WHERE id = NEW.room_id;
    END IF;
END //
DELIMITER ;

-- Trigger: Validate booking dates
DELIMITER //
CREATE TRIGGER validate_booking_dates
BEFORE INSERT ON bookings
FOR EACH ROW
BEGIN
    IF NEW.check_in_date >= NEW.check_out_date THEN
        SIGNAL SQLSTATE '45000' 
        SET MESSAGE_TEXT = 'Check-out date must be after check-in date';
    END IF;
    
    IF NEW.check_in_date < CURDATE() THEN
        SIGNAL SQLSTATE '45000' 
        SET MESSAGE_TEXT = 'Check-in date cannot be in the past';
    END IF;
END //
DELIMITER ;

DELIMITER ;

COMMIT;
