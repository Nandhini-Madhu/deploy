# Project Management System MVP

React + Express + MongoDB implementation of the PRD in `pwd.md`, built as a REST-first MVP without authentication.

## Tech Stack
- Frontend: React (Vite), Tailwind CSS, Axios, React Router
- Backend: Node.js, Express, MongoDB, Mongoose

## Folder Structure
- `React/lms-app`: frontend app
- `backend`: backend REST API

## Local Setup

### 1) Backend
1. Copy `backend/.env.example` to `backend/.env`
2. Set `MONGO_URI` for your local/Atlas database
3. Install and run:
   - `cd backend`
   - `npm install`
   - `npm run dev`

Backend runs at `http://localhost:5000`.

### 2) Frontend
1. Copy `React/lms-app/.env.example` to `React/lms-app/.env`
2. Install and run:
   - `cd React/lms-app`
   - `npm install`
   - `npm run dev`

Frontend runs at `http://localhost:5173`.

## API Summary

### Health
- `GET /api/health`

### Projects
- `POST /api/projects`
- `GET /api/projects`
- `GET /api/projects/:id`
- `PUT /api/projects/:id`
- `DELETE /api/projects/:id`

### Tasks
- `POST /api/tasks`
- `GET /api/tasks`
- `GET /api/tasks/:id`
- `PUT /api/tasks/:id`
- `DELETE /api/tasks/:id`

### Comments
- `POST /api/comments`
- `GET /api/comments/:taskId`

### Dashboard
- `GET /api/dashboard/summary`

## Implemented MVP Features
- Dashboard with task status summary and project progress bars
- Projects CRUD with details page and progress
- Tasks CRUD with Kanban status transitions
- Task comments (collaboration timeline)
- Validation and centralized API error responses

## Out of Scope in This Iteration
- Authentication and JWT
- Role-based access control
- Realtime sockets and email notifications
