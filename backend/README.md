# Mini Project Manager - Backend

A RESTful API built with .NET 8, Entity Framework Core, and JWT authentication.

## Features

- User registration and login with JWT
- Project management (CRUD operations)
- Task management (CRUD operations)
- Smart scheduling API
- SQLite database
- Data validation with DataAnnotations

## Getting Started

### Prerequisites

- .NET 8 SDK

### Running the Application

1. Navigate to the backend directory:
   ```bash
   cd backend
   ```

2. Restore packages:
   ```bash
   dotnet restore
   ```

3. Run the application:
   ```bash
   dotnet run
   ```

The API will be available at `https://localhost:5001` or `http://localhost:5000`.

### API Endpoints

#### Authentication
- `POST /api/auth/register` - Register a new user
- `POST /api/auth/login` - Login user

#### Projects
- `GET /api/projects` - Get all projects (authenticated)
- `POST /api/projects` - Create a new project (authenticated)
- `GET /api/projects/{id}` - Get project by ID (authenticated)
- `DELETE /api/projects/{id}` - Delete project (authenticated)

#### Tasks
- `POST /api/projects/{projectId}/tasks` - Create a task (authenticated)
- `GET /api/projects/{projectId}/tasks` - Get all tasks for a project (authenticated)
- `PUT /api/tasks/{taskId}` - Update a task (authenticated)
- `DELETE /api/tasks/{taskId}` - Delete a task (authenticated)

#### Scheduling
- `POST /api/v1/projects/{projectId}/schedule` - Get smart schedule for a project (authenticated)

## Deployment

For deployment on Render, ensure you:
1. Set environment variables for JWT configuration
2. Configure CORS to allow your frontend domain
3. Use a production database (PostgreSQL recommended for Render)

