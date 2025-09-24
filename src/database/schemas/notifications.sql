-- Notifications table schema
CREATE TABLE IF NOT EXISTS notifications (
    notification_id INTEGER PRIMARY KEY AUTOINCREMENT,
    reservation_id INTEGER NOT NULL,
    message TEXT NOT NULL,
    type VARCHAR(50) DEFAULT 'info' CHECK(type IN ('info', 'warning', 'success', 'error', 'reminder')),
    is_read BOOLEAN DEFAULT 0,
    created_time DATETIME DEFAULT CURRENT_TIMESTAMP,
    read_time DATETIME,
    priority VARCHAR(10) DEFAULT 'normal' CHECK(priority IN ('low', 'normal', 'high')),
    FOREIGN KEY (reservation_id) REFERENCES reservations(reservation_id) ON DELETE CASCADE
);

-- Create indexes for better performance
CREATE INDEX IF NOT EXISTS idx_notifications_reservation_id ON notifications(reservation_id);
CREATE INDEX IF NOT EXISTS idx_notifications_type ON notifications(type);
CREATE INDEX IF NOT EXISTS idx_notifications_is_read ON notifications(is_read);
CREATE INDEX IF NOT EXISTS idx_notifications_created_time ON notifications(created_time);
