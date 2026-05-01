# Backend Developer Intern Assignment

This project is a full-stack assignment solution built around a scalable REST API with JWT authentication, role-based access control, a versioned API surface, Swagger documentation, and a lightweight React frontend for end-to-end testing.

## Tech Stack

- Backend: Node.js, Express.js, MongoDB, Mongoose
- Authentication: JWT, bcrypt
- Validation: express-validator
- Documentation: Swagger UI
- Frontend: React + Vite
- Security: Helmet, CORS, rate limiting, input validation
- Optional scalability support: Redis-ready cache service stub, Docker Compose for MongoDB

## Features

- User registration and login
- Password hashing with bcrypt
- JWT-based authentication
- Role-based access control (`user`, `admin`)
- CRUD APIs for tasks
- Task ownership checks for regular users
- Admin-wide task visibility and deletion
- API versioning with `/api/v1`
- Centralized error handling
- Swagger API docs
- Basic frontend UI for auth and task CRUD

## Project Structure

```text
backend/
  src/
    config/
    controllers/
    docs/
    middleware/
    models/
    routes/
    services/
    utils/
frontend/
  src/
    components/
    services/
```

## Setup

### 1. Install dependencies

```bash
cd backend
npm install

cd ../frontend
npm install
```

### 2. Configure environment

Create `backend/.env`:

```env
PORT=5000
NODE_ENV=development
MONGO_URI=mongodb://127.0.0.1:27017/intern-assignment
JWT_SECRET=replace-with-a-long-random-secret
JWT_EXPIRES_IN=1d
FRONTEND_URL=http://localhost:5173
```

### 3. Start MongoDB

Using Docker:

```bash
docker compose up -d mongo
```

Or point `MONGO_URI` to your MongoDB Atlas/local Mongo instance.

If your remote MongoDB URI is unavailable during development, set `ALLOW_MEMORY_FALLBACK=true` to boot against an in-memory MongoDB instance for demo/testing.

### 4. Run the backend

```bash
cd backend
npm run dev
```

Swagger docs: `http://localhost:5000/api-docs`

### 5. Run the frontend

```bash
cd frontend
npm run dev
```

Frontend app: `http://localhost:5173`

## Default Roles

- New users register as `user`
- Admin users can be created by:
  - changing the role in MongoDB directly, or
  - using a seed/script extension later

## API Overview

### Auth

- `POST /api/v1/auth/register`
- `POST /api/v1/auth/login`
- `GET /api/v1/auth/profile`

### Tasks

- `GET /api/v1/tasks`
- `POST /api/v1/tasks`
- `GET /api/v1/tasks/:id`
- `PATCH /api/v1/tasks/:id`
- `DELETE /api/v1/tasks/:id`
- `GET /api/v1/tasks/admin/summary` (admin only)

## Scalability Notes

This codebase is organized so that new modules can be added with separate models, controllers, validators, and routes. A practical next step for scale would be:

1. Extract auth and task modules into independent services if traffic/domain complexity grows.
2. Add Redis for caching frequently accessed task lists or session-adjacent metadata.
3. Introduce a background queue for email, audit logs, and reporting.
4. Place the API behind a load balancer and run multiple stateless app instances.
5. Move secrets into a managed secret store and use structured centralized logging.

## Security Notes

- Passwords are hashed with bcrypt before storage
- JWT required for protected routes
- Role checks enforced in middleware
- Request payloads validated and sanitized
- Helmet and rate limiting added for baseline API hardening

## Deliverables Mapping

- Backend project with README: included
- Working auth and CRUD APIs: included
- Basic frontend UI: included
- API documentation: Swagger included
- Scalability note: included above
