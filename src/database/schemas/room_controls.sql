-- Room Controls table schema
CREATE TABLE IF NOT EXISTS room_controls (
    control_id INTEGER PRIMARY KEY AUTOINCREMENT,
    reservation_id INTEGER NOT NULL,
    master_light BOOLEAN DEFAULT 0,
    reading_light BOOLEAN DEFAULT 0,
    master_curtain BOOLEAN DEFAULT 0,
    master_window BOOLEAN DEFAULT 0,
    light_mode VARCHAR(20) DEFAULT 'normal' CHECK(light_mode IN ('normal', 'dim', 'bright', 'warm', 'cool')),
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    updated_time DATETIME DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (reservation_id) REFERENCES reservations(reservation_id) ON DELETE CASCADE
);

-- Create indexes for better performance
CREATE INDEX IF NOT EXISTS idx_room_controls_reservation_id ON room_controls(reservation_id);
CREATE UNIQUE INDEX IF NOT EXISTS idx_room_controls_unique_reservation ON room_controls(reservation_id);
