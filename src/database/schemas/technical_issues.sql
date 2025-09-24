-- Technical Issues table schema
CREATE TABLE IF NOT EXISTS technical_issues (
    issue_id INTEGER PRIMARY KEY AUTOINCREMENT,
    reservation_id INTEGER NOT NULL,
    room_id INTEGER NOT NULL,
    description TEXT NOT NULL,
    status VARCHAR(20) DEFAULT 'open' CHECK(status IN ('open', 'in_progress', 'resolved', 'closed')),
    priority VARCHAR(10) DEFAULT 'normal' CHECK(priority IN ('low', 'normal', 'high', 'critical')),
    reported_time DATETIME DEFAULT CURRENT_TIMESTAMP,
    assigned_to VARCHAR(100),
    resolved_time DATETIME,
    resolution_notes TEXT,
    FOREIGN KEY (reservation_id) REFERENCES reservations(reservation_id) ON DELETE CASCADE,
    FOREIGN KEY (room_id) REFERENCES rooms(room_id) ON DELETE CASCADE
);

-- Create indexes for better performance
CREATE INDEX IF NOT EXISTS idx_technical_issues_reservation_id ON technical_issues(reservation_id);
CREATE INDEX IF NOT EXISTS idx_technical_issues_room_id ON technical_issues(room_id);
CREATE INDEX IF NOT EXISTS idx_technical_issues_status ON technical_issues(status);
CREATE INDEX IF NOT EXISTS idx_technical_issues_priority ON technical_issues(priority);
CREATE INDEX IF NOT EXISTS idx_technical_issues_reported_time ON technical_issues(reported_time);
