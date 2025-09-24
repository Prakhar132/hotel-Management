-- Room Temperature table schema
CREATE TABLE IF NOT EXISTS room_temperature (
    temp_id INTEGER PRIMARY KEY AUTOINCREMENT,
    reservation_id INTEGER NOT NULL,
    current_temp REAL DEFAULT 22.0 CHECK(current_temp >= 10.0 AND current_temp <= 35.0),
    set_temp REAL DEFAULT 22.0 CHECK(set_temp >= 16.0 AND set_temp <= 30.0),
    updated_time DATETIME DEFAULT CURRENT_TIMESTAMP,
    hvac_mode VARCHAR(20) DEFAULT 'auto' CHECK(hvac_mode IN ('auto', 'heat', 'cool', 'fan', 'off')),
    FOREIGN KEY (reservation_id) REFERENCES reservations(reservation_id) ON DELETE CASCADE
);

-- Create indexes for better performance
CREATE INDEX IF NOT EXISTS idx_room_temperature_reservation_id ON room_temperature(reservation_id);
CREATE UNIQUE INDEX IF NOT EXISTS idx_room_temperature_unique_reservation ON room_temperature(reservation_id);
CREATE INDEX IF NOT EXISTS idx_room_temperature_updated_time ON room_temperature(updated_time);
