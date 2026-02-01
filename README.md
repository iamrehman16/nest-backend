# NestJS Auth API

A simple REST API built with NestJS that provides user authentication and project management.

## Features

- **User Authentication** - Register and login with JWT tokens
- **Project Management** - Full CRUD operations for user projects
- **MongoDB Integration** - Data persistence with Mongoose
- **API Documentation** - Interactive Swagger UI
- **Input Validation** - Request validation with proper error handling
- **Security** - CORS, Helmet, and JWT protection

## Quick Start

### Prerequisites
- Node.js (v16+)
- MongoDB running locally or connection string

### Installation

```bash
# Clone and install
git clone <repository-url>
cd nestjs-auth-api
npm install

# Set up environment
cp .env.example .env
# Edit .env with your MongoDB connection string
```

### Run the Application

```bash
# Development mode
npm run start:dev

# Production mode
npm run build
npm run start:prod
```

The API will be available at `http://localhost:3000`

## API Documentation

Visit `http://localhost:3000/api` for interactive Swagger documentation.

## API Endpoints

### Authentication
- `POST /auth/register` - Register new user
- `POST /auth/login` - Login user

### Projects (Protected)
- `GET /projects` - Get all user projects
- `POST /projects` - Create new project
- `GET /projects/:id` - Get specific project
- `PUT /projects/:id` - Update project
- `DELETE /projects/:id` - Delete project

## Usage Example

### 1. Register a user
```bash
POST /auth/register
{
  "email": "user@example.com",
  "password": "password123"
}
```

### 2. Create a project
```bash
POST /projects
Authorization: Bearer <your-jwt-token>
{
  "name": "My Project",
  "description": "Project description",
  "status": "active"
}
```

## Environment Variables

```env
MONGODB_URI=mongodb://localhost:27017/nestjs-auth-api
JWT_SECRET=your-secret-key
JWT_EXPIRES_IN=24h
PORT=3000
```

## Error Handling

The API returns proper HTTP status codes:
- `400` - Bad Request (invalid data)
- `401` - Unauthorized (missing/invalid token)
- `404` - Not Found (resource doesn't exist)
- `409` - Conflict (duplicate email)

## Development

```bash
# Run tests
npm run test

# Build
npm run build

# Lint
npm run lint
```
