# 🎓 College Event Management System
### B.Tech 4th Semester Project | Node.js + Express + MySQL + Bootstrap

---

## 📁 Project Structure

```
college-event-system/
│
├── backend/
│   ├── server.js        ← Main backend file (all APIs here)
│   └── package.json     ← Node.js dependencies
│
├── frontend/
│   ├── index.html       ← Student page (view & register)
│   ├── admin.html       ← Admin page (add/delete events)
│   ├── style.css        ← Custom styles
│   └── app.js           ← Frontend JavaScript (fetch API calls)
│
└── database/
    └── event_management.sql  ← SQL schema + dummy data
```

---

## 🛠️ Tech Stack

| Layer     | Technology              |
|-----------|-------------------------|
| Frontend  | HTML, CSS, Bootstrap 5, JavaScript |
| Backend   | Node.js + Express.js    |
| Database  | MySQL                   |
| API Style | REST API (JSON)         |

---

## ⚙️ Setup Instructions (Step by Step)

### Step 1: Install Required Software
- [Node.js](https://nodejs.org/) (v14 or above)
- [MySQL](https://dev.mysql.com/downloads/) or XAMPP

### Step 2: Set Up the Database

1. Open MySQL (or phpMyAdmin in XAMPP)
2. Run the SQL file:
```sql
-- Open MySQL and run:
source path/to/database/event_management.sql
```
Or copy-paste the contents of `event_management.sql` into MySQL Workbench / phpMyAdmin.

This will:
- Create the `event_management` database
- Create `events` and `registrations` tables
- Insert 5 dummy events

### Step 3: Configure Database Credentials

Open `backend/server.js` and update your MySQL details:
```javascript
const db = mysql.createConnection({
    host:     'localhost',
    user:     'root',       // ← Change this if different
    password: '',           // ← Add your MySQL password if set
    database: 'event_management'
});
```

### Step 4: Install Node.js Packages

Open terminal, go to the backend folder:
```bash
cd college-event-system/backend
npm install
```
This installs: `express`, `mysql2`, `cors`

### Step 5: Start the Backend Server

```bash
node server.js
```

You should see:
```
✅ Connected to MySQL database successfully!
🚀 Server is running at http://localhost:3000
```

### Step 6: Open the Frontend

Just open the HTML files in your browser:
- **Student Page**: Open `frontend/index.html` in browser
- **Admin Page**: Open `frontend/admin.html` in browser

> ⚠️ **Important**: The backend must be running before you open the frontend.

---

## 🔗 API Endpoints

| Method | Endpoint              | Purpose                    |
|--------|-----------------------|----------------------------|
| GET    | `/events`             | Get all events             |
| POST   | `/add-event`          | Add a new event (Admin)    |
| DELETE | `/delete-event/:id`   | Delete an event (Admin)    |
| POST   | `/register`           | Student registers for event|
| GET    | `/registrations`      | Get all registrations (Admin)|

---

## 🗄️ Database Tables

### Table 1: `events`
| Column      | Type         | Description        |
|-------------|-------------|---------------------|
| id          | INT (PK)    | Auto-increment ID   |
| event_name  | VARCHAR(200)| Name of event       |
| description | TEXT        | Event description   |
| event_date  | DATE        | Date of event       |
| venue       | VARCHAR(200)| Location/venue      |

### Table 2: `registrations`
| Column       | Type         | Description         |
|--------------|-------------|----------------------|
| id           | INT (PK)    | Auto-increment ID    |
| student_name | VARCHAR(100)| Student's name       |
| event_id     | INT (FK)    | Links to events.id   |

---

## 🌐 How Frontend Connects to Backend

```
Browser (HTML page)
      ↓  fetch('http://localhost:3000/events')
      ↓
Backend (server.js on port 3000)
      ↓  db.query('SELECT * FROM events')
      ↓
MySQL Database
      ↓  Returns data
      ↓
Backend sends JSON response
      ↓
Frontend displays data in cards/table
```

---

## 🎯 Features

### 👨‍🎓 Student Side (`index.html`)
- View all upcoming events as Bootstrap cards
- See event name, date, venue, and description
- Click "Register Now" and enter your name
- Get instant success/error feedback

### 🔧 Admin Side (`admin.html`)
- See total events and registrations count
- Add new events using a form
- Delete events (automatically removes registrations too)
- View all student registrations in a table

---

## 📝 Important Viva Questions & Answers

**Q1. What is REST API?**
> REST API is a way for frontend and backend to communicate using HTTP methods like GET, POST, DELETE. Data is exchanged in JSON format.

**Q2. What is Express.js?**
> Express.js is a Node.js framework that makes it easy to create a web server and define API routes.

**Q3. What is CORS and why do we need it?**
> CORS (Cross-Origin Resource Sharing) allows our frontend (file:///) to send requests to our backend (localhost:3000). Without it, the browser blocks such requests.

**Q4. What is the difference between GET and POST?**
> GET is used to fetch/read data. POST is used to send/create data. DELETE is used to remove data.

**Q5. What is a Foreign Key?**
> A Foreign Key links two tables. In our project, `event_id` in the `registrations` table links to `id` in the `events` table.

**Q6. What does ON DELETE CASCADE mean?**
> If an event is deleted, all registrations for that event are automatically deleted too.

**Q7. What is `req.body` in Express?**
> `req.body` contains the data sent in a POST request. We use `express.json()` middleware to read it.

**Q8. What is `req.params` in Express?**
> `req.params` contains URL parameters. For `/delete-event/3`, `req.params.id` is `3`.

**Q9. Why do we use `fetch()` in JavaScript?**
> `fetch()` is a built-in browser function to make HTTP requests to APIs and get data without refreshing the page.

**Q10. What is async/await?**
> `async/await` makes it easier to handle asynchronous operations like API calls. `await` pauses until the operation finishes.

---

## 🚀 Quick Start (Summary)

```bash
# 1. Setup database (run SQL file in MySQL)

# 2. Install packages
cd backend
npm install

# 3. Start server
node server.js

# 4. Open frontend
# Just open frontend/index.html in your browser!
```

---

*Built for B.Tech 4th Semester Mini Project — College Event Management System*
