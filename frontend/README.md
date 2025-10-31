# Mini Project Manager - Frontend

A React + TypeScript frontend for the Mini Project Manager application.

## Features

- User authentication (Login/Register) with JWT
- Dashboard showing all projects
- Project details page with task management
- Smart scheduling feature
- Mobile-responsive design
- Form validation and error handling
- Loading indicators

## Getting Started

### Prerequisites

- Node.js 18+ and npm

### Installation

1. Navigate to the frontend directory:
   ```bash
   cd frontend
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Create a `.env` file (optional, defaults to localhost:5000):
   ```
   VITE_API_URL=http://localhost:5000/api
   ```

4. Start the development server:
   ```bash
   npm run dev
   ```

The application will be available at `http://localhost:3000`.

### Build for Production

```bash
npm run build
```

The built files will be in the `dist` directory, ready for deployment to Vercel or any static hosting service.

## Deployment

For deployment on Vercel:

1. Set the environment variable `VITE_API_URL` to your backend API URL
2. Connect your repository to Vercel
3. Deploy

