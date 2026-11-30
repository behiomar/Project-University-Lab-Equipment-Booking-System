# University Lab Equipment Booking System

This repository contains an Angular frontend and an Express/MySQL backend. The current implementation includes account registration, login, JWT authentication, protected profile access, and admin-only user management.

## Requirements
- Node.js 20+ and npm
- MySQL 8+

## 1. Create the database
Open MySQL/phpMyAdmin and run `backend/database.sql`. It creates the `university_lab` database and the `users` table.

## 2. Configure and start the backend
```bash
cd backend
npm install
```
Copy `.env.example` to `.env` and set your MySQL details and a long random `JWT_SECRET` value. Then run:
```bash
npm run dev
```
The API starts at `http://localhost:3000`. Check `http://localhost:3000/api/health` to verify the database connection.

## 3. Start the frontend
Open a second terminal:
```bash
cd frontend
npm install
npm start
```
Open `http://localhost:4200`.

## API endpoints
- `POST /api/auth/register` — create a student account
- `POST /api/auth/login` — sign in and receive a JWT
- `GET /api/users/:id` — get your own profile (or any profile as admin)
- `GET /api/users` — admin only
- `DELETE /api/users/:id` — admin only

Send the token on protected requests as `Authorization: Bearer <token>`.

## Important security notes
- New registrations always receive the `student` role. Do not accept a role from the public registration form.
- To create an administrator, update a trusted account's `role` to `admin` directly in MySQL.
- Configure a strong private JWT secret and never commit `.env`.
- This is a starter authentication and profile project. Equipment inventory, booking workflows, password reset, rate limiting, and production deployment hardening are not implemented yet.
