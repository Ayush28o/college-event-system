// ============================================
// College Event Management System
// app.js - Frontend JavaScript
// This file handles all API calls and dynamic UI
// ============================================

// --- Server URL (where our backend is running) ---
const API_URL = 'http://localhost:3000';

// ============================================
// STUDENT SIDE FUNCTIONS (used in index.html)
// ============================================

// --- Load and Display All Events on Student Page ---
async function loadEvents() {
    const container = document.getElementById('eventsContainer');

    // Show loading message while fetching
    container.innerHTML = `
        <div class="loading-spinner col-12">
            <div class="spinner-border text-primary" role="status"></div>
            <p class="mt-2">Loading events...</p>
        </div>`;

    try {
        // Call the backend API to get all events
        const response = await fetch(`${API_URL}/events`);
        const events = await response.json();

        if (events.length === 0) {
            // No events found
            container.innerHTML = `
                <div class="empty-state col-12">
                    <i class="bi bi-calendar-x"></i>
                    <p>No events available right now. Check back later!</p>
                </div>`;
            return;
        }

        // Clear loading and render event cards
        container.innerHTML = '';
        events.forEach(event => {
            container.innerHTML += createEventCard(event);
        });

    } catch (error) {
        // If backend is not running or connection fails
        container.innerHTML = `
            <div class="col-12">
                <div class="alert alert-danger alert-custom">
                    ❌ Could not connect to server. Make sure backend is running on port 3000.
                </div>
            </div>`;
    }
}

// --- Create HTML for a Single Event Card ---
function createEventCard(event) {
    // Format the date nicely (e.g., "15 Aug 2025")
    const formattedDate = new Date(event.event_date).toLocaleDateString('en-IN', {
        day:   'numeric',
        month: 'short',
        year:  'numeric'
    });

    return `
        <div class="col-md-6 col-lg-4 mb-4">
            <div class="event-card card h-100">
                <div class="card-header">
                    📅 ${event.event_name}
                </div>
                <div class="card-body d-flex flex-column">
                    <div class="event-meta">
                        <div class="meta-item">
                            <i class="bi bi-calendar-date"></i>
                            <span>${formattedDate}</span>
                        </div>
                        <div class="meta-item">
                            <i class="bi bi-geo-alt"></i>
                            <span>${event.venue}</span>
                        </div>
                    </div>
                    <p class="event-description">${event.description}</p>
                    <div class="mt-auto">
                        <button class="btn btn-register" onclick="openRegisterModal(${event.id}, '${event.event_name}')">
                            ✍️ Register Now
                        </button>
                    </div>
                </div>
            </div>
        </div>`;
}

// --- Open Registration Modal with Event Info ---
function openRegisterModal(eventId, eventName) {
    // Fill in the modal with event details
    document.getElementById('modalEventName').textContent = eventName;
    document.getElementById('selectedEventId').value = eventId;
    document.getElementById('studentName').value = '';  // Clear previous input
    document.getElementById('registerMessage').innerHTML = '';  // Clear previous message

    // Show the Bootstrap modal
    const modal = new bootstrap.Modal(document.getElementById('registerModal'));
    modal.show();
}

// --- Submit Registration Form ---
async function submitRegistration() {
    const studentName = document.getElementById('studentName').value.trim();
    const eventId     = document.getElementById('selectedEventId').value;
    const msgDiv      = document.getElementById('registerMessage');

    // Validate input
    if (!studentName) {
        msgDiv.innerHTML = `<div class="alert alert-warning alert-custom mt-2">⚠️ Please enter your name.</div>`;
        return;
    }

    try {
        // Send POST request to /register
        const response = await fetch(`${API_URL}/register`, {
            method:  'POST',
            headers: { 'Content-Type': 'application/json' },
            body:    JSON.stringify({ student_name: studentName, event_id: eventId })
        });

        const data = await response.json();

        if (response.ok) {
            // Success
            msgDiv.innerHTML = `<div class="alert alert-success alert-custom mt-2">✅ ${data.message}</div>`;
            document.getElementById('studentName').value = '';
        } else {
            // Error from server (like duplicate registration)
            msgDiv.innerHTML = `<div class="alert alert-danger alert-custom mt-2">❌ ${data.error}</div>`;
        }

    } catch (error) {
        msgDiv.innerHTML = `<div class="alert alert-danger alert-custom mt-2">❌ Server error. Try again later.</div>`;
    }
}

// ============================================
// ADMIN SIDE FUNCTIONS (used in admin.html)
// ============================================

// --- Load Events in Admin Table ---
async function loadAdminEvents() {
    const tbody = document.getElementById('adminEventsTable');

    tbody.innerHTML = '<tr><td colspan="5" class="text-center">Loading...</td></tr>';

    try {
        const response = await fetch(`${API_URL}/events`);
        const events   = await response.json();

        // Update stats counter
        if (document.getElementById('totalEvents')) {
            document.getElementById('totalEvents').textContent = events.length;
        }

        if (events.length === 0) {
            tbody.innerHTML = '<tr><td colspan="5" class="text-center text-muted">No events found.</td></tr>';
            return;
        }

        tbody.innerHTML = '';
        events.forEach((event, index) => {
            const formattedDate = new Date(event.event_date).toLocaleDateString('en-IN', {
                day: 'numeric', month: 'short', year: 'numeric'
            });

            tbody.innerHTML += `
                <tr>
                    <td>${index + 1}</td>
                    <td><strong>${event.event_name}</strong></td>
                    <td>${formattedDate}</td>
                    <td>${event.venue}</td>
                    <td>
                        <button class="btn btn-danger-custom btn-sm" onclick="deleteEvent(${event.id}, '${event.event_name}')">
                            🗑️ Delete
                        </button>
                    </td>
                </tr>`;
        });

    } catch (error) {
        tbody.innerHTML = `<tr><td colspan="5" class="text-center text-danger">❌ Cannot connect to server.</td></tr>`;
    }
}

// --- Add New Event (Admin Form) ---
async function addEvent() {
    // Get values from the form
    const eventName   = document.getElementById('eventName').value.trim();
    const description = document.getElementById('eventDesc').value.trim();
    const eventDate   = document.getElementById('eventDate').value;
    const venue       = document.getElementById('eventVenue').value.trim();
    const msgDiv      = document.getElementById('addEventMessage');

    // Validate all fields
    if (!eventName || !description || !eventDate || !venue) {
        msgDiv.innerHTML = `<div class="alert alert-warning alert-custom">⚠️ Please fill all fields.</div>`;
        return;
    }

    try {
        // Send POST request to /add-event
        const response = await fetch(`${API_URL}/add-event`, {
            method:  'POST',
            headers: { 'Content-Type': 'application/json' },
            body:    JSON.stringify({ event_name: eventName, description, event_date: eventDate, venue })
        });

        const data = await response.json();

        if (response.ok) {
            msgDiv.innerHTML = `<div class="alert alert-success alert-custom">✅ ${data.message}</div>`;
            // Clear the form fields after success
            document.getElementById('addEventForm').reset();
            // Reload the events table
            loadAdminEvents();
        } else {
            msgDiv.innerHTML = `<div class="alert alert-danger alert-custom">❌ ${data.error}</div>`;
        }

    } catch (error) {
        msgDiv.innerHTML = `<div class="alert alert-danger alert-custom">❌ Server error. Try again.</div>`;
    }
}

// --- Delete an Event (Admin) ---
async function deleteEvent(eventId, eventName) {
    // Ask for confirmation before deleting
    const confirmed = confirm(`Are you sure you want to delete "${eventName}"?\n\nAll registrations for this event will also be deleted.`);

    if (!confirmed) return;

    try {
        // Send DELETE request to /delete-event/:id
        const response = await fetch(`${API_URL}/delete-event/${eventId}`, {
            method: 'DELETE'
        });

        const data = await response.json();

        if (response.ok) {
            alert('✅ ' + data.message);
            loadAdminEvents();       // Refresh events table
            loadRegistrations();     // Refresh registrations table
        } else {
            alert('❌ ' + data.error);
        }

    } catch (error) {
        alert('❌ Server error. Try again.');
    }
}

// --- Load All Registrations (Admin) ---
async function loadRegistrations() {
    const tbody = document.getElementById('registrationsTable');

    tbody.innerHTML = '<tr><td colspan="4" class="text-center">Loading...</td></tr>';

    try {
        const response      = await fetch(`${API_URL}/registrations`);
        const registrations = await response.json();

        // Update stats counter
        if (document.getElementById('totalRegistrations')) {
            document.getElementById('totalRegistrations').textContent = registrations.length;
        }

        if (registrations.length === 0) {
            tbody.innerHTML = '<tr><td colspan="4" class="text-center text-muted">No registrations yet.</td></tr>';
            return;
        }

        tbody.innerHTML = '';
        registrations.forEach((reg, index) => {
            const formattedDate = new Date(reg.event_date).toLocaleDateString('en-IN', {
                day: 'numeric', month: 'short', year: 'numeric'
            });

            tbody.innerHTML += `
                <tr>
                    <td>${index + 1}</td>
                    <td>${reg.student_name}</td>
                    <td>${reg.event_name}</td>
                    <td>${formattedDate}</td>
                </tr>`;
        });

    } catch (error) {
        tbody.innerHTML = `<tr><td colspan="4" class="text-center text-danger">❌ Cannot connect to server.</td></tr>`;
    }
}
