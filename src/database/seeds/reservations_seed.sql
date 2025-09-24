-- Reservations seed data
INSERT OR IGNORE INTO reservations (reservation_id, guest_id, room_id, check_in_time, check_out_time, number_of_adults, number_of_children, is_checked_in, total_amount, status) VALUES 
(101, 1, 154, '2025-07-16T12:14:00Z', '2025-07-20T10:00:00Z', 1, 2, 1, 480.00, 'confirmed'),
(102, 2, 155, '2025-07-16T15:00:00Z', '2025-07-20T11:00:00Z', 2, 0, 1, 720.00, 'confirmed');
