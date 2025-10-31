# Mini Project Manager

A full-stack project management application built with .NET 8 backend and React + TypeScript frontend.

## Features

### Backend (C# .NET 8)
- RESTful API with Entity Framework Core
- JWT authentication
- SQLite database
- Data validation with DataAnnotations
- Separation of concerns (DTOs, Services, Models)
- Smart scheduling API

### Frontend (React + TypeScript)
- User authentication (Login/Register)
- Dashboard with project listing
- Project details with task management
- Task completion tracking
- Smart scheduling visualization
- Mobile-responsive design
- Form validation and error handling
- Loading indicators

## Project Structure

```
.
├── backend/          # .NET 8 Web API
│   ├── Controllers/ # API controllers
│   ├── Models/      # Entity models
│   ├── DTOs/        # Data transfer objects
│   ├── Services/    # Business logic services
│   └── Data/        # DbContext
└── frontend/        # React + TypeScript application
    ├── src/
    │   ├── pages/   # Page components
    │   ├── contexts/# React contexts
    │   └── services/# API service layer
```

## Getting Started

### Prerequisites

- .NET 8 SDK
- Node.js 18+ and npm

### Backend Setup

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

### Frontend Setup

1. Navigate to the frontend directory:
   ```bash
   cd frontend
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Start the development server:
   ```bash
   npm run dev
   ```

The application will be available at `http://localhost:3000`.

## API Endpoints

### Authentication
- `POST /api/auth/register` - Register a new user
- `POST /api/auth/login` - Login user

### Projects
- `GET /api/projects` - Get all projects (authenticated)
- `POST /api/projects` - Create a new project (authenticated)
- `GET /api/projects/{id}` - Get project by ID (authenticated)
- `DELETE /api/projects/{id}` - Delete project (authenticated)

### Tasks
- `POST /api/projects/{projectId}/tasks` - Create a task (authenticated)
- `GET /api/projects/{projectId}/tasks` - Get all tasks for a project (authenticated)
- `PUT /api/tasks/{taskId}` - Update a task (authenticated)
- `DELETE /api/tasks/{taskId}` - Delete a task (authenticated)

### Scheduling
- `POST /api/v1/projects/{projectId}/schedule` - Get smart schedule for a project (authenticated)

## Deployment

### Backend (Render)
1. Connect your repository to Render
2. Set build command: `dotnet publish -c Release -o ./publish`
3. Set start command: `dotnet MiniProjectManager.dll`
4. Configure environment variables for JWT settings
5. Update CORS settings to allow your frontend domain

### Frontend (Vercel)
1. Connect your repository to Vercel
2. Set build command: `npm run build`
3. Set output directory: `dist`
4. Configure environment variable `VITE_API_URL` with your backend API URL

## Technologies Used

- **Backend**: .NET 8, Entity Framework Core, SQLite, JWT Authentication, BCrypt
- **Frontend**: React 18, TypeScript, Vite, React Router, Axios

## License

This project is created for educational purposes.

