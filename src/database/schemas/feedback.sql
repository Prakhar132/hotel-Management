-- Feedback table schema
CREATE TABLE IF NOT EXISTS feedback (
    feedback_id INTEGER PRIMARY KEY AUTOINCREMENT,
    reservation_id INTEGER NOT NULL,
    rating INTEGER NOT NULL CHECK(rating >= 1 AND rating <= 5),
    comments TEXT,
    submitted_time DATETIME DEFAULT CURRENT_TIMESTAMP,
    status VARCHAR(20) DEFAULT 'submitted' CHECK(status IN ('submitted', 'reviewed', 'responded')),
    response TEXT,
    responded_by VARCHAR(100),
    responded_at DATETIME,
    FOREIGN KEY (reservation_id) REFERENCES reservations(reservation_id) ON DELETE CASCADE
);

-- Create indexes for better performance
CREATE INDEX IF NOT EXISTS idx_feedback_reservation_id ON feedback(reservation_id);
CREATE INDEX IF NOT EXISTS idx_feedback_rating ON feedback(rating);
CREATE INDEX IF NOT EXISTS idx_feedback_submitted_time ON feedback(submitted_time);
CREATE INDEX IF NOT EXISTS idx_feedback_status ON feedback(status);
