-- ============================================
-- College Event Management System
-- Database: event_management
-- ============================================

-- Step 1: Create the database
CREATE DATABASE IF NOT EXISTS event_management;
USE event_management;

-- ============================================
-- Table 1: events
-- Stores all college events
-- ============================================
CREATE TABLE IF NOT EXISTS events (
    id INT AUTO_INCREMENT PRIMARY KEY,       -- Unique ID for each event
    event_name VARCHAR(200) NOT NULL,         -- Name of the event
    description TEXT,                         -- Short description
    event_date DATE NOT NULL,                 -- Date of the event
    venue VARCHAR(200) NOT NULL               -- Location/Venue
);

-- ============================================
-- Table 2: registrations
-- Stores student registrations for events
-- ============================================
CREATE TABLE IF NOT EXISTS registrations (
    id INT AUTO_INCREMENT PRIMARY KEY,        -- Unique ID for each registration
    student_name VARCHAR(100) NOT NULL,       -- Name of the student
    event_id INT NOT NULL,                    -- Which event they registered for
    FOREIGN KEY (event_id) REFERENCES events(id) ON DELETE CASCADE
    -- ON DELETE CASCADE: if event is deleted, registrations also get deleted
);

-- ============================================
-- Dummy Data: Insert sample events
-- ============================================
INSERT INTO events (event_name, description, event_date, venue) VALUES
('Tech Fest 2025', 'Annual college technology festival with coding competitions and robotics.', '2025-08-15', 'Main Auditorium'),
('Cultural Night', 'A grand evening of music, dance, and drama performances by students.', '2025-08-20', 'Open Air Theatre'),
('Hackathon 2025', '24-hour coding challenge for students to build innovative solutions.', '2025-09-01', 'Computer Lab Block A'),
('Sports Meet', 'Inter-college sports competition including cricket, football, and athletics.', '2025-09-10', 'College Ground'),
('Science Exhibition', 'Students showcase their science projects and research work.', '2025-09-20', 'Science Block Hall');

-- ============================================
-- Useful SELECT queries (for reference/viva)
-- ============================================

-- View all events:
-- SELECT * FROM events;

-- View all registrations with event names:
-- SELECT r.id, r.student_name, e.event_name, e.event_date
-- FROM registrations r
-- JOIN events e ON r.event_id = e.id;

-- Count registrations per event:
-- SELECT e.event_name, COUNT(r.id) AS total_registrations
-- FROM events e
-- LEFT JOIN registrations r ON e.id = r.event_id
-- GROUP BY e.id;
