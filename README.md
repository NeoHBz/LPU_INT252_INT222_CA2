# Smart Timetable Generator

A generator-first timetable system that converts a student's fixed college schedule, personal activities, energy preferences, and priorities into a realistic weekly timetable.

## 📋 Tech Stack

### Backend
- **Runtime**: Bun
- **Framework**: Express.js
- **Language**: TypeScript
- **Database**: MongoDB
- **ORM**: Prisma
- **Validation**: Zod
- **Authentication**: JWT
- **Linting**: ESLint (Airbnb) + Prettier

### Frontend
- **Framework**: React + Vite
- **Language**: TypeScript
- **UI Library**: ShadCN + TailwindCSS
- **State Management**: Redux Toolkit + RTK Query
- **Routing**: React Router
- **Icons**: Lucide React
- **Forms**: React Hook Form + Zod
- **Linting**: ESLint (Airbnb) + Prettier

## 🚀 Getting Started

### Prerequisites
- Bun >= 1.0
- MongoDB (local or Atlas)
- Node.js >= 24.0

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd LPU_INT252_INT222_CA2
   ```

2. **Install Backend Dependencies**
   ```bash
   cd backend
   bun install
   ```

3. **Install Frontend Dependencies**
   ```bash
   cd ../frontend
   bun install
   ```

4. **Environment Setup**
   
   Backend:
   ```bash
   cd backend
   cp .env.example .env
   # Edit .env with your configuration
   ```
   
   Frontend:
   ```bash
   cd frontend
   cp .env.example .env
   # Edit .env with your configuration
   ```

5. **Database Setup**
   ```bash
   cd backend
   bun run prisma:generate
   # Start MongoDB, then run:
   bun run prisma:migrate
   ```

### Development

Run both servers concurrently:

**Terminal 1 - Backend:**
```bash
cd backend
bun run dev
```

**Terminal 2 - Frontend:**
```bash
cd frontend
bun run dev
```

Backend will run on `http://localhost:3000`  
Frontend will run on `http://localhost:5173`

## 📁 Project Structure

```
.
├── backend/
│   ├── prisma/
│   │   └── schema.prisma
│   ├── src/
│   │   ├── config/
│   │   ├── controllers/
│   │   ├── middleware/
│   │   ├── routes/
│   │   ├── services/
│   │   ├── utils/
│   │   ├── validators/
│   │   └── index.ts
│   ├── .env
│   ├── package.json
│   └── tsconfig.json
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   ├── pages/
│   │   ├── store/
│   │   ├── hooks/
│   │   ├── utils/
│   │   ├── types/
│   │   ├── App.tsx
│   │   └── main.tsx
│   ├── .env
│   ├── package.json
│   └── vite.config.ts
└── features/           # Feature documentation
```

## 🎯 Core Features

1. **Authentication & User Management** - JWT-based auth
2. **Activity Management** - CRUD for fixed & flexible activities
3. **Timetable Generator** - Intelligent scheduling algorithm
4. **Timetable Grid Visualization** - Interactive weekly view
5. **Sleep Configuration** - Sleep constraints & wake-up behavior
6. **Global Preferences** - Scheduling modes & energy windows
7. **Explainability System** - Reasoning for generated slots

## 📚 Documentation

See the `/features` directory for detailed feature specifications and implementation checklists.

## 🛠️ Available Scripts

### Backend
- `bun run dev` - Start development server with hot reload
- `bun run build` - Build for production
- `bun run start` - Start production server
- `bun run lint` - Run ESLint
- `bun run format` - Format code with Prettier
- `bun run prisma:generate` - Generate Prisma client
- `bun run prisma:migrate` - Run database migrations
- `bun run prisma:studio` - Open Prisma Studio

### Frontend
- `bun run dev` - Start development server
- `bun run build` - Build for production
- `bun run preview` - Preview production build
- `bun run lint` - Run ESLint

## 🔐 Environment Variables

### Backend (.env)
```
PORT=3000
NODE_ENV=development
DATABASE_URL=mongodb://admin:password@localhost:27017/timetable_generator?authSource=admin
JWT_SECRET=your_secret_key
JWT_EXPIRES_IN=7d
CORS_ORIGIN=http://localhost:5173
```

### Frontend (.env)
```
VITE_API_BASE_URL=http://localhost:3000
```

## 🧪 Testing

Coming soon...

## 📝 License

[Add your license here]
