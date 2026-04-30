# Deployment Guide

## Prerequisites
- Node.js (v14+)
- MongoDB (local or Atlas)
- Git

---

## Development Setup

### 1. Clone the Repository
```bash
git clone https://github.com/suyashtripa/mern-team-task-manager
cd mern-team-task-manager
```

### 2. Backend Setup
```bash
cd backend
npm install

# Create .env file
cp .env.example .env
# Edit .env with your values
```

### 3. Frontend Setup
```bash
cd frontend
npm install
```

### 4. Run Development Servers
```bash
# Terminal 1 - Backend
cd backend
npm run dev

# Terminal 2 - Frontend
cd frontend
npm run dev
```

---

## Production Deployment

### Option 1: Render.com (Recommended)

#### Backend Deployment
1. Create account on [Render](https://render.com)
2. Connect GitHub repository
3. Create new Web Service:
   - Name: `taskman-backend`
   - Root Directory: `backend`
   - Build Command: `npm install`
   - Start Command: `npm start`
4. Add Environment Variables:
   - `NODE_ENV=production`
   - `JWT_SECRET=your-secret-key`
   - `MONGO_URI=your-mongodb-uri`
   - `PORT=5000`
5. Deploy

#### Frontend Deployment
1. Create new Static Site on Render
2. Connect GitHub repository
3. Configure:
   - Name: `taskman-frontend`
   - Root Directory: `frontend`
   - Build Command: `npm run build`
   - Publish directory: `dist`
4. Add Environment Variables:
   - `VITE_API_URL=your-backend-url`
5. Deploy

---

### Option 2: Railway

1. Create account on [Railway](https://railway.app)
2. Add MongoDB plugin
3. Deploy backend and frontend as separate services
4. Configure environment variables

---

### Option 3: VPS (DigitalOcean/AWS)

#### Backend
```bash
# Install Node.js and PM2
curl -fsSL https://deb.nodesource.com/setup_18.x | sudo -E bash -
sudo apt install nodejs
sudo npm install -g pm2

# Deploy
cd backend
pm2 start server.js
pm2 save
```

#### Frontend
```bash
# Build frontend
cd frontend
npm run build

# Serve with Nginx
sudo cp -r dist /var/www/taskman
# Configure Nginx for reverse proxy
```

---

## Environment Variables

### Backend (.env)
```env
PORT=5000
NODE_ENV=development
JWT_SECRET=your-super-secret-jwt-key-change-in-production
JWT_EXPIRE=30d
MONGO_URI=mongodb://localhost:27017/taskman
CORS_ORIGIN=http://localhost:5173
```

### Frontend (.env)
```env
VITE_API_URL=http://localhost:5000/api
```

---

## MongoDB Atlas Setup

1. Create account on [MongoDB Atlas](https://www.mongodb.com/atlas)
2. Create cluster (free tier)
3. Create database user
4. Whitelist IP addresses (0.0.0.0 for development)
5. Get connection string
6. Update `MONGO_URI` in .env

---

## SSL/HTTPS Setup

### Using Nginx
```nginx
server {
    listen 443 ssl http2;
    server_name your-domain.com;

    ssl_certificate /etc/letsencrypt/live/your-domain.com/fullchain.pem;
    ssl_certificate_key /etc/letsencrypt/live/your-domain.com/privkey.pem;

    location / {
        root /var/www/taskman/dist;
        index index.html;
        try_files $uri $uri/ /index.html;
    }

    location /api {
        proxy_pass http://localhost:5000;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_cache_bypass $http_upgrade;
    }
}
```

---

## Common Issues

### CORS Errors
- Update `CORS_ORIGIN` in backend .env to match frontend URL

### MongoDB Connection
- Verify `MONGO_URI` is correct
- Check IP whitelist in MongoDB Atlas

### JWT Errors
- Ensure `JWT_SECRET` is set and consistent
- Check token expiration

### Build Failures
- Clear node_modules and reinstall
- Delete dist folder and rebuild
