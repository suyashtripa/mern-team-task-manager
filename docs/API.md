# Team Task Manager - API Documentation

## Base URL
```
http://localhost:5000/api
```

## Authentication
Most endpoints require JWT authentication. Include the token in the request header:
```
Authorization: Bearer <token>
```

---

## Auth Endpoints

### 1. Register User
- **POST** `/auth/signup`
- **Access:** Public
- **Body:**
```json
{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "password123"
}
```
- **Response:**
```json
{
  "success": true,
  "token": "eyJhbGciOiJIUzI1NiIs...",
  "user": {
    "_id": "...",
    "name": "John Doe",
    "email": "john@example.com",
    "role": "member"
  }
}
```

### 2. Login
- **POST** `/auth/login`
- **Access:** Public
- **Body:**
```json
{
  "email": "john@example.com",
  "password": "password123"
}
```
- **Response:** Same as signup

### 3. Get Current User
- **GET** `/auth/me`
- **Access:** Private
- **Response:**
```json
{
  "success": true,
  "user": {
    "_id": "...",
    "name": "John Doe",
    "email": "john@example.com",
    "role": "member"
  }
}
```

### 4. Update Profile
- **PUT** `/auth/profile`
- **Access:** Private
- **Body:**
```json
{
  "name": "John Updated"
}
```

### 5. Update Password
- **PUT** `/auth/password`
- **Access:** Private
- **Body:**
```json
{
  "currentPassword": "oldpassword",
  "newPassword": "newpassword"
}
```

---

## Project Endpoints

### 1. Get All Projects
- **GET** `/projects`
- **Access:** Private
- **Response:**
```json
{
  "success": true,
  "projects": [...]
}
```

### 2. Get Single Project
- **GET** `/projects/:id`
- **Access:** Private (Project Member)
- **Response:**
```json
{
  "success": true,
  "project": {
    "_id": "...",
    "name": "Project Name",
    "description": "...",
    "owner": "...",
    "members": [...],
    "createdAt": "..."
  }
}
```

### 3. Create Project
- **POST** `/projects`
- **Access:** Private
- **Body:**
```json
{
  "name": "New Project",
  "description": "Project description"
}
```

### 4. Update Project
- **PUT** `/projects/:id`
- **Access:** Private (Project Admin)
- **Body:**
```json
{
  "name": "Updated Name",
  "description": "Updated description"
}
```

### 5. Delete Project
- **DELETE** `/projects/:id`
- **Access:** Private (Project Owner)

### 6. Get Project Members
- **GET** `/projects/:id/members`
- **Access:** Private (Project Member)

### 7. Add Member
- **POST** `/projects/:id/members`
- **Access:** Private (Project Admin)
- **Body:**
```json
{
  "email": "member@example.com"
}
```

### 8. Remove Member
- **DELETE** `/projects/:id/members/:userId`
- **Access:** Private (Project Admin)

---

## Task Endpoints

### 1. Get Tasks by Project
- **GET** `/tasks/project/:projectId`
- **Access:** Private (Project Member)
- **Response:**
```json
{
  "success": true,
  "tasks": [
    {
      "_id": "...",
      "title": "Task Title",
      "description": "...",
      "status": "todo",
      "priority": "medium",
      "assignedTo": [...],
      "createdBy": "...",
      "project": "...",
      "createdAt": "..."
    }
  ]
}
```

### 2. Get Single Task
- **GET** `/tasks/:id`
- **Access:** Private

### 3. Create Task
- **POST** `/tasks/project/:projectId`
- **Access:** Private (Project Member)
- **Body:**
```json
{
  "title": "New Task",
  "description": "Task description",
  "priority": "high",
  "dueDate": "2024-12-31"
}
```

### 4. Update Task
- **PUT** `/tasks/:id`
- **Access:** Private
- **Body:**
```json
{
  "title": "Updated Title",
  "description": "Updated description",
  "priority": "low"
}
```

### 5. Update Task Status
- **PATCH** `/tasks/:id/status`
- **Access:** Private
- **Body:**
```json
{
  "status": "in-progress"
}
```
- **Valid Statuses:** `todo`, `in-progress`, `review`, `done`

### 6. Delete Task
- **DELETE** `/tasks/:id`
- **Access:** Private

### 7. Assign User to Task
- **POST** `/tasks/:id/assign`
- **Access:** Private
- **Body:**
```json
{
  "userId": "user_id_here"
}
```

### 8. Remove User from Task
- **DELETE** `/tasks/:id/assign/:userId`
- **Access:** Private

---

## Dashboard Endpoints

### 1. Get Dashboard Stats
- **GET** `/dashboard/stats`
- **Access:** Private
- **Response:**
```json
{
  "success": true,
  "stats": {
    "totalProjects": 5,
    "totalTasks": 20,
    "completedTasks": 12,
    "pendingTasks": 8
  }
}
```

### 2. Get User Tasks
- **GET** `/dashboard/my-tasks`
- **Access:** Private
- **Response:**
```json
{
  "success": true,
  "tasks": [...]
}
```

---

## Error Responses

All errors follow this format:
```json
{
  "success": false,
  "error": "Error message here"
}
```

Common status codes:
- `200` - Success
- `201` - Created
- `400` - Bad Request
- `401` - Unauthorized
- `403` - Forbidden
- `404` - Not Found
- `500` - Server Error
