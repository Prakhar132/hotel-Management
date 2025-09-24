-- Rooms seed data
INSERT OR IGNORE INTO rooms (room_id, room_number, capacity_adults, capacity_children, hotel_id, room_type, price_per_night) VALUES 
(154, '101', 2, 1, 1, 'standard', 120.00),
(155, '102', 2, 2, 1, 'deluxe', 180.00),
(156, '201', 4, 2, 1, 'suite', 350.00),
(157, '202', 2, 1, 1, 'standard', 120.00);
