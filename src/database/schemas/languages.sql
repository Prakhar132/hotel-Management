-- Languages table schema
CREATE TABLE IF NOT EXISTS languages (
    language_id INTEGER PRIMARY KEY AUTOINCREMENT,
    language_name VARCHAR(50) NOT NULL UNIQUE,
    language_code VARCHAR(5) NOT NULL UNIQUE,
    is_active BOOLEAN DEFAULT 1,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP
);

-- Create indexes for better performance
CREATE INDEX IF NOT EXISTS idx_languages_code ON languages(language_code);
CREATE INDEX IF NOT EXISTS idx_languages_active ON languages(is_active);
