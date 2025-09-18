-- Migration script to add image_url column to room_types table
-- This script works for MySQL, PostgreSQL, and SQLite

-- For MySQL
ALTER TABLE room_types ADD COLUMN image_url VARCHAR(500) NULL;

-- For PostgreSQL (Vercel)
-- ALTER TABLE room_types ADD COLUMN image_url VARCHAR(500);

-- For SQLite (Turso)
-- ALTER TABLE room_types ADD COLUMN image_url TEXT;

