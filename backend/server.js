// ============================================
// College Event Management System
// Backend: server.js
// Tech: Node.js + Express.js + MySQL
// ============================================

// --- Step 1: Import required packages ---
const express = require('express');   // Express helps us create the server
const mysql   = require('mysql2');    // mysql2 helps us connect to MySQL
const cors    = require('cors');      // CORS allows frontend to call our backend

// --- Step 2: Create Express app ---
const app = express();
const PORT = process.env.PORT || 3000;  // Our server will run on port 3000

// --- Step 3: Middlewares ---
// These lines run on every request before reaching routes

app.use(cors());                        // Allow requests from frontend (different port)
app.use(express.json());               // Allow server to read JSON data from requests

// ============================================
// --- Step 4: Connect to MySQL Database ---
// ============================================
const db = mysql.createConnection({
    host:     'localhost',       // MySQL server location
    user:     'root',            // Your MySQL username (change if different)
    password: '',                // Your MySQL password (change if you set one)
    database: 'event_management' // The database we created
});

// Try to connect; show success or error message
db.connect((err) => {
    if (err) {
        console.log('❌ Database connection failed:', err.message);
        return;
    }
    console.log('✅ Connected to MySQL database successfully!');
});

// ============================================
// --- Step 5: API Routes (Endpoints) ---
// ============================================

// --------------------------------------------------
// API 1: GET /events
// Purpose: Fetch all events from the database
// Used by: Student page (index.html) and Admin page
// --------------------------------------------------
app.get('/events', (req, res) => {
    const sql = 'SELECT * FROM events ORDER BY event_date ASC';

    db.query(sql, (err, results) => {
        if (err) {
            // If something goes wrong, send error response
            return res.status(500).json({ error: 'Failed to fetch events' });
        }
        // Send all events as JSON array
        res.json(results);
    });
});

// --------------------------------------------------
// API 2: POST /add-event
// Purpose: Admin adds a new event
// Body (JSON): { event_name, description, event_date, venue }
// --------------------------------------------------
app.post('/add-event', (req, res) => {
    // Extract data from request body
    const { event_name, description, event_date, venue } = req.body;

    // Simple validation: check all fields are provided
    if (!event_name || !description || !event_date || !venue) {
        return res.status(400).json({ error: 'All fields are required' });
    }

    const sql = 'INSERT INTO events (event_name, description, event_date, venue) VALUES (?, ?, ?, ?)';
    const values = [event_name, description, event_date, venue];

    db.query(sql, values, (err, result) => {
        if (err) {
            return res.status(500).json({ error: 'Failed to add event' });
        }
        res.json({ message: '✅ Event added successfully!', eventId: result.insertId });
    });
});

// --------------------------------------------------
// API 3: DELETE /delete-event/:id
// Purpose: Admin deletes an event by its ID
// :id is a URL parameter (e.g., /delete-event/3)
// --------------------------------------------------
app.delete('/delete-event/:id', (req, res) => {
    const eventId = req.params.id;  // Get the ID from the URL

    const sql = 'DELETE FROM events WHERE id = ?';

    db.query(sql, [eventId], (err, result) => {
        if (err) {
            return res.status(500).json({ error: 'Failed to delete event' });
        }
        if (result.affectedRows === 0) {
            // No rows deleted means event ID didn't exist
            return res.status(404).json({ error: 'Event not found' });
        }
        res.json({ message: '✅ Event deleted successfully!' });
    });
});

// --------------------------------------------------
// API 4: POST /register
// Purpose: Student registers for an event
// Body (JSON): { student_name, event_id }
// --------------------------------------------------
app.post('/register', (req, res) => {
    const { student_name, event_id } = req.body;

    if (!student_name || !event_id) {
        return res.status(400).json({ error: 'Student name and event ID are required' });
    }

    // Check if student already registered for this event
    const checkSql = 'SELECT * FROM registrations WHERE student_name = ? AND event_id = ?';
    db.query(checkSql, [student_name, event_id], (err, rows) => {
        if (err) return res.status(500).json({ error: 'Database error' });

        if (rows.length > 0) {
            return res.status(400).json({ error: 'You are already registered for this event!' });
        }

        // Insert the new registration
        const sql = 'INSERT INTO registrations (student_name, event_id) VALUES (?, ?)';
        db.query(sql, [student_name, event_id], (err, result) => {
            if (err) {
                return res.status(500).json({ error: 'Failed to register' });
            }
            res.json({ message: '✅ Registered successfully!' });
        });
    });
});

// --------------------------------------------------
// API 5: GET /registrations
// Purpose: Admin views all student registrations
// Joins registrations table with events table
// --------------------------------------------------
app.get('/registrations', (req, res) => {
    const sql = `
        SELECT 
            r.id,
            r.student_name,
            e.event_name,
            e.event_date,
            e.venue
        FROM registrations r
        JOIN events e ON r.event_id = e.id
        ORDER BY e.event_name ASC
    `;

    db.query(sql, (err, results) => {
        if (err) {
            return res.status(500).json({ error: 'Failed to fetch registrations' });
        }
        res.json(results);
    });
});

// ============================================
// --- Step 6: Start the Server ---
// ============================================
app.listen(PORT, () => {
    console.log(`🚀 Server is running at http://localhost:${PORT}`);
    console.log(`📋 Available routes:`);
    console.log(`   GET    http://localhost:${PORT}/events`);
    console.log(`   POST   http://localhost:${PORT}/add-event`);
    console.log(`   DELETE http://localhost:${PORT}/delete-event/:id`);
    console.log(`   POST   http://localhost:${PORT}/register`);
    console.log(`   GET    http://localhost:${PORT}/registrations`);
});
