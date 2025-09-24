-- Do Not Disturb table schema
CREATE TABLE IF NOT EXISTS do_not_disturb (
    dnd_id INTEGER PRIMARY KEY AUTOINCREMENT,
    reservation_id INTEGER NOT NULL,
    is_active BOOLEAN DEFAULT 1,
    start_time DATETIME,
    end_time DATETIME,
    updated_time DATETIME DEFAULT CURRENT_TIMESTAMP,
    notes TEXT,
    FOREIGN KEY (reservation_id) REFERENCES reservations(reservation_id) ON DELETE CASCADE
);

-- Create indexes for better performance
CREATE INDEX IF NOT EXISTS idx_dnd_reservation_id ON do_not_disturb(reservation_id);
CREATE INDEX IF NOT EXISTS idx_dnd_active ON do_not_disturb(is_active);
CREATE INDEX IF NOT EXISTS idx_dnd_updated_time ON do_not_disturb(updated_time);
