# MERN Stack Task Application

A full-stack task management application built with React, Node.js, Express, and MongoDB.

## Project Overview

This application provides a secure dashboard for users to manage their tasks. It features user authentication (JWT), protected routes, and full CRUD operations for tasks. The frontend is built with React and TailwindCSS for a modern, responsive UI.

## Tech Stack

- **Frontend:** React (Vite), TailwindCSS, Axios, React Router DOM
- **Backend:** Node.js, Express.js, MongoDB (Mongoose), JWT, bcrypt
- **Database:** MongoDB

## Folder Structure

- `/client`: Frontend React application
- `/server`: Backend Node.js API

## Setup Instructions

### Prerequisites

- Node.js installed
- MongoDB URI (local or Atlas)

### Backend Setup

1. Navigate to the server directory:
   ```bash
   cd server
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Create a `.env` file based on `.env.example`:
   ```bash
   cp .env.example .env
   ```
   Update `MONGO_URI` with your connection string.
4. Start the server:
   ```bash
   npm run dev
   ```
   Server runs on http://localhost:5000

### Frontend Setup

1. Navigate to the client directory:
   ```bash
   cd client
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Start the development server:
   ```bash
   npm run dev
   ```
   Application runs on http://localhost:5173

## API Endpoints

### Authentication
- `POST /api/auth/register`: Register a new user
- `POST /api/auth/login`: Login user and return token

### Profile
- `GET /api/profile`: Get logged-in user's profile
- `PUT /api/profile`: Update user profile

### Tasks
- `POST /api/tasks`: Create a new task
- `GET /api/tasks`: Get all tasks for the logged-in user
- `PUT /api/tasks/:id`: Update a task
- `DELETE /api/tasks/:id`: Delete a task

## How this project can be scaled for production

1. **Load Balancing**: Deploy multiple instances of the backend behind a load balancer (e.g., Nginx, AWS ELB) to distribute traffic.
2. **Caching**: Implement Redis caching for frequently accessed data (e.g., user profiles, common tasks) to reduce database load.
3. **Database Optimization**: Use database indexing, sharding, and replication for MongoDB to handle large datasets and high availability.
4. **Microservices**: Break down the monolithic backend into microservices (Auth Service, Task Service, Notification Service) for better maintainability and independent scaling.
5. **CDN**: Serve static assets (frontend build) via a CDN (e.g., Cloudflare, AWS CloudFront) for faster global access.
6. **CI/CD**: Implement automated testing and deployment pipelines (GitHub Actions, Jenkins) to ensure code quality and rapid delivery.
7. **Monitoring**: specific logging and monitoring (e.g., Sentry, Prometheus, Grafana) to track application health and errors.
