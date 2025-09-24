-- Room Services table schema
CREATE TABLE IF NOT EXISTS room_services (
    service_id INTEGER PRIMARY KEY AUTOINCREMENT,
    reservation_id INTEGER NOT NULL,
    service_type VARCHAR(50) NOT NULL CHECK(service_type IN ('clean room', 'laundry', 'room service', 'maintenance')),
    status VARCHAR(20) DEFAULT 'requested' CHECK(status IN ('requested', 'in_progress', 'fulfilled', 'cancelled')),
    request_time DATETIME DEFAULT CURRENT_TIMESTAMP,
    fulfilled_time DATETIME,
    notes TEXT,
    assigned_to VARCHAR(100),
    priority VARCHAR(10) DEFAULT 'normal' CHECK(priority IN ('low', 'normal', 'high', 'urgent')),
    FOREIGN KEY (reservation_id) REFERENCES reservations(reservation_id) ON DELETE CASCADE
);

-- Create indexes for better performance
CREATE INDEX IF NOT EXISTS idx_room_services_reservation_id ON room_services(reservation_id);
CREATE INDEX IF NOT EXISTS idx_room_services_type ON room_services(service_type);
CREATE INDEX IF NOT EXISTS idx_room_services_status ON room_services(status);
CREATE INDEX IF NOT EXISTS idx_room_services_request_time ON room_services(request_time);
