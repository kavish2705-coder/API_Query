# MERN Stack API Performance & Query Optimization

A full-stack MERN application with optimized database queries, authentication, and file uploads.

## Features

- User registration and login with JWT
- Create, read, update, delete posts
- Image upload with Cloudinary
- Database indexes for performance
- Optimized queries with populate, select, lean

## Setup

1. Install dependencies:
   ```bash
   cd server
   npm install
   cd ../client
   npm install
   ```

2. Set up environment variables in `.env`

3. Start the backend:
   ```bash
   cd server
   npm run dev
   ```

4. Start the frontend:
   ```bash
   cd client
   npm start
   ```

## API Endpoints

- POST /api/auth/register
- POST /api/auth/login
- GET /api/posts
- POST /api/posts (auth required)
- PUT /api/posts/:id (auth required)
- DELETE /api/posts/:id (auth required)