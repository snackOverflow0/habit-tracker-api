🧠 Habit Tracker API

A backend API built with Node.js, Express, PostgreSQL (Neon), and JWT authentication.

🚀 Features
User Registration & Login (JWT)
Create / Read / Delete Habits
Daily Habit Completion Tracking
Protected Routes
PostgreSQL (Neon cloud DB)
🛠 Tech Stack
Node.js
Express.js
PostgreSQL (Neon)
bcrypt
JWT
pg (node-postgres)
📦 Installation
npm install
⚙️ Environment Variables

Create .env file:

DATABASE_URL=your_neon_connection_string
JWT_SECRET=your_secret_key
PORT=4000
▶️ Run the Server
node src/server.js

or with nodemon:

nodemon src/server.js
📡 API Endpoints
Auth
POST /auth/register
POST /auth/login
Habits (Protected)
POST /habits
GET /habits
DELETE /habits/:id
Logs (Protected)
POST /logs/:id/complete
GET /logs/:id
🔐 Auth Header
Authorization: Bearer YOUR_TOKEN
🧪 Testing

Use test.rest (VS Code REST Client) or Postman.

🧠 What I Learned
JWT authentication
PostgreSQL relationships
REST API design
Secure backend structure
Neon cloud database
