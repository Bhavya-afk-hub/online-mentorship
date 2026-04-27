# Mentorship Platform Backend

A simple Node.js Express backend for a mentorship platform using MongoDB and Mongoose.

## Prerequisites

- Node.js (download from https://nodejs.org/)
- MongoDB (download from https://www.mongodb.com/try/download/community)

## Setup

1. Install dependencies:
   ```
   npm install
   ```

2. Create a `.env` file in the root directory and add:
   ```
   JWT_SECRET=your_jwt_secret_key_here
   ```

3. Make sure MongoDB is running locally on port 27017.

4. Start the server:
   ```
   npm start
   ```

   For development with auto-restart:
   ```
   npm run dev
   ```

## API Endpoints

- `GET /` - Welcome message
- `GET /api/users` - Get all users
- `POST /api/users` - Create a new user (requires password)
- `POST /api/auth/signup` - Signup a new user
- `POST /api/auth/login` - Login and get JWT token
- `GET /api/mentors` - Get all mentors
- `GET /api/mentors/:id` - Get mentor by ID
- `POST /api/mentors` - Create a new mentor
- `PUT /api/mentors/:id` - Update mentor
- `DELETE /api/mentors/:id` - Delete mentor
- `GET /api/sessions` - Get all sessions
- `GET /api/sessions/:id` - Get session by ID
- `POST /api/sessions/book` - Book a new session (requires authentication)
- `POST /api/sessions` - Create a new session
- `PUT /api/sessions/:id` - Update session
- `DELETE /api/sessions/:id` - Delete session
- `GET /api/progress/:menteeId` - Get progress by mentee ID
- `PUT /api/progress/:menteeId` - Update progress for a mentee

## Authentication

Protected routes require a JWT token in the Authorization header: `Bearer <token>`. Obtain a token by logging in via `POST /api/auth/login`.

## Project Structure

- `server.js` - Main server file
- `models/` - Mongoose models
- `routes/` - API routes
- `controllers/` - Route handlers

## Troubleshooting

- If MongoDB connection fails, ensure MongoDB is installed and running.
- Check that port 3000 is not in use.
- Ensure JWT_SECRET is set in .env file.