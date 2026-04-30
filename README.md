# Team Task Manager

A full-stack MERN (MongoDB, Express, React, Node.js) task management application with role-based access control, project management, and Kanban task boards.

![License](https://img.shields.io/badge/license-MIT-blue.svg)
![Node.js](https://img.shields.io/badge/Node.js-18+-green.svg)
![React](https://img.shields.io/badge/React-18-blue.svg)

## Features

- 🔐 **Authentication**: JWT-based auth with bcrypt password hashing
- 👥 **Role-Based Access Control**: Admin and Member roles with project-level permissions
- 📁 **Project Management**: Create, update, delete projects, manage team members
- 📋 **Task Boards**: Kanban-style task management with drag-and-drop
- 📊 **Dashboard**: Statistics and analytics overview
- 🎨 **Modern UI**: Responsive design with Tailwind CSS

## Tech Stack

### Backend
- Node.js
- Express.js
- MongoDB with Mongoose
- JWT Authentication
- bcryptjs

### Frontend
- React 18
- Vite
- Tailwind CSS
- React Router DOM
- @hello-pangea/dnd (Drag and Drop)
- Axios
- React Toastify

## Quick Start

### Prerequisites
- Node.js (v14+)
- MongoDB (local or Atlas)

### Installation

```bash
# Clone the repository
git clone https://github.com/suyashtripa/mern-team-task-manager.git
cd mern-team-task-manager

# Install backend dependencies
cd backend
npm install

# Install frontend dependencies
cd ../frontend
npm install
```

### Configuration

Create `.env` files:

**Backend** (`backend/.env`):
```env
PORT=5000
NODE_ENV=development
JWT_SECRET=your-secret-key
MONGO_URI=mongodb://localhost:27017/taskman
CORS_ORIGIN=http://localhost:5173
```

**Frontend** (`frontend/.env`):
```env
VITE_API_URL=http://localhost:5000/api
```

### Running the App

```bash
# Terminal 1 - Backend
cd backend
npm run dev

# Terminal 2 - Frontend
cd frontend
npm run dev
```

Access the app at `http://localhost:5173`

## API Endpoints

### Auth
- `POST /api/auth/signup` - Register new user
- `POST /api/auth/login` - Login
- `GET /api/auth/me` - Get current user
- `PUT /api/auth/profile` - Update profile
- `PUT /api/auth/password` - Update password

### Projects
- `GET /api/projects` - Get all projects
- `GET /api/projects/:id` - Get single project
- `POST /api/projects` - Create project
- `PUT /api/projects/:id` - Update project
- `DELETE /api/projects/:id` - Delete project
- `POST /api/projects/:id/members` - Add member
- `DELETE /api/projects/:id/members/:userId` - Remove member

### Tasks
- `GET /api/tasks/project/:projectId` - Get project tasks
- `POST /api/tasks/project/:projectId` - Create task
- `PUT /api/tasks/:id` - Update task
- `PATCH /api/tasks/:id/status` - Update task status
- `DELETE /api/tasks/:id` - Delete task

### Dashboard
- `GET /api/dashboard/stats` - Get statistics
- `GET /api/dashboard/my-tasks` - Get user's tasks

See [API Documentation](docs/API.md) for full details.

## Deployment

See [Deployment Guide](docs/DEPLOYMENT.md) for detailed deployment instructions.

### Quick Deploy Options
- [Render](docs/DEPLOYMENT.md#option-1-rendercom-recommended)
- [Railway](docs/DEPLOYMENT.md#option-2-railway)
- [VPS](docs/DEPLOYMENT.md#option-3-vps-digitaloceanaws)

## License

This project is licensed under the MIT License.
