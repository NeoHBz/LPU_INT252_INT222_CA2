# Quick Start Guide

## ✅ Infrastructure Setup Complete!

Your Smart Timetable Generator project is now ready for development.

## 🎯 What's Been Set Up

### Backend (Port 3000)
- ✅ Express.js server with TypeScript
- ✅ Prisma ORM with MongoDB
- ✅ Zod validation
- ✅ JWT authentication setup
- ✅ Error handling middleware
- ✅ CORS configured
- ✅ ESLint + Prettier (Airbnb style)

### Frontend (Port 5173)
- ✅ React + Vite + TypeScript
- ✅ Redux Toolkit + RTK Query
- ✅ React Router
- ✅ ShadCN UI components
- ✅ TailwindCSS
- ✅ Lucide icons
- ✅ React Hook Form + Zod validation

### Database
- ✅ MongoDB via Docker Compose
- ✅ Persistent storage in `./mongodb/data`
- ✅ Credentials: admin / password

## 🚀 Running the Project

### 1. Start MongoDB
```bash
docker-compose up -d
```

### 2. Generate Prisma Client (first time only)
```bash
cd backend
bunx prisma generate
```

### 3. Start Backend Server
```bash
cd backend
bun run dev
```
Backend will be running at: http://localhost:3000

### 4. Start Frontend Server (in a new terminal)
```bash
cd frontend
bun run dev
```
Frontend will be running at: http://localhost:5173

## 🧪 Test the Setup

### Test Backend Health Check
```bash
curl http://localhost:3000/health
```

Expected response:
```json
{"status":"ok","timestamp":"2025-12-16T23:12:19.895Z"}
```

### Test Frontend
Open http://localhost:5173 in your browser

## 📝 Next Steps

Now that the infrastructure is set up, you can start implementing features:

1. **Feature 1: Authentication & User Management**
   - See `features/01_authentication.md` for detailed checklist
   
2. **Feature 2: Activity Management**
   - See `features/02_activity_management.md` for detailed checklist

3. **Feature 3: Timetable Generator Engine**
   - See `features/03_timetable_generator.md` for detailed checklist

And so on...

## 🛠️ Useful Commands

### Backend
```bash
# Development server with hot reload
bun run dev

# Lint code
bun run lint

# Format code
bun run format

# Generate Prisma client after schema changes
bun run prisma:generate

# Open Prisma Studio (database GUI)
bun run prisma:studio
```

### Frontend
```bash
# Development server
bun run dev

# Build for production
bun run build

# Preview production build
bun run preview

# Lint code
bun run lint
```

### Docker
```bash
# Start MongoDB
docker-compose up -d

# Stop MongoDB
docker-compose down

# View MongoDB logs
docker-compose logs -f mongodb

# Stop and remove all data
docker-compose down -v
```

## 🗂️ Project Structure

```
.
├── backend/
│   ├── prisma/
│   │   └── schema.prisma          # Database schema
│   ├── src/
│   │   ├── config/                # Configuration & database
│   │   ├── middleware/            # Express middleware
│   │   ├── utils/                 # Utility functions
│   │   └── index.ts               # Entry point
│   ├── .env                       # Environment variables
│   └── package.json
├── frontend/
│   ├── src/
│   │   ├── components/            # React components
│   │   ├── store/                 # Redux store & RTK Query
│   │   ├── App.tsx
│   │   └── main.tsx
│   ├── .env                       # Environment variables
│   └── package.json
├── features/                      # Feature documentation
├── mongodb/                       # MongoDB Docker data
├── docker-compose.yaml            # Docker setup
└── README.md
```

## 🔐 Environment Variables

Backend `.env`:
```bash
PORT=3000
NODE_ENV=development
DATABASE_URL="mongodb://admin:password@localhost:27017/timetable_generator?authSource=admin"
JWT_SECRET=dev_secret_key_replace_in_production_with_secure_random_string
JWT_EXPIRES_IN=7d
CORS_ORIGIN=http://localhost:5173
```

Frontend `.env`:
```bash
VITE_API_BASE_URL=http://localhost:3000
```

## 📚 Documentation

- Full project details: [README.md](../README.md)
- Feature specifications: [features/](../features/)
- Project requirements: [project.md](../project.md)
- Tech stack: [tech.md](../tech.md)

## ⚠️ Important Notes

1. **MongoDB**: Make sure Docker is running before starting the backend
2. **Prisma**: Run `bunx prisma generate` after any schema changes
3. **Ports**: Backend uses 3000, Frontend uses 5173
4. **MongoDB Credentials**: Default is admin/password (change in production!)

## 🎉 You're All Set!

The infrastructure is complete and both servers are running. You can now start building features!
