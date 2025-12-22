# Feature 0: Project Setup & Infrastructure

## Overview
Initial project setup, tooling configuration, and monorepo structure.

---

## Monorepo Structure

### Directory Setup
- [ ] Create monorepo root directory
- [ ] Create `packages/backend` directory
- [ ] Create `packages/frontend` directory
- [ ] Create `packages/shared` directory (optional, for shared types)
- [ ] Set up `.gitignore` (node_modules, .env, dist, etc.)

---

## Backend Setup

### Project Initialization
- [ ] Initialize with `bun init` in backend directory
- [ ] Set up TypeScript configuration (`tsconfig.json`)
  - [ ] Add explicit type checking
  - [ ] Configure paths and aliases
- [ ] Install core dependencies:
  - [ ] Express or Fastify
  - [ ] Prisma
  - [ ] Zod
  - [ ] jsonwebtoken
  - [ ] bcrypt or argon2
  - [ ] dotenv
  - [ ] cors

### ESLint & Prettier
- [ ] Install ESLint with Airbnb config
- [ ] Install Prettier
- [ ] Install eslint-plugin-import-order
- [ ] Create `.eslintrc.json` configuration
- [ ] Create `.prettierrc` configuration
- [ ] Set up pre-commit hooks (optional: Husky)

### Database Setup
- [ ] Install MongoDB (local or Atlas)
- [ ] Initialize Prisma: `bunx prisma init`
- [ ] Configure Prisma schema file
- [ ] Set up database connection string in `.env`

### Project Structure
- [ ] Create directory structure:
  ```
  backend/
  ├── src/
  │   ├── controllers/
  │   ├── routes/
  │   ├── middleware/
  │   ├── services/
  │   ├── utils/
  │   ├── types/
  │   ├── validators/ (Zod schemas)
  │   └── index.ts
  ├── prisma/
  │   └── schema.prisma
  ├── .env
  ├── .env.example
  ├── tsconfig.json
  ├── package.json
  └── .eslintrc.json
  ```

### Configuration Files
- [ ] Create `.env.example` template
- [ ] Set up config validation with Zod
- [ ] Create centralized config module

---

## Frontend Setup

### Project Initialization
- [ ] Initialize with `bunx create vite@latest`
- [ ] Select React + TypeScript template
- [ ] Install core dependencies:
  - [ ] React Router DOM
  - [ ] Redux Toolkit + RTK Query
  - [ ] TailwindCSS
  - [ ] ShadCN UI
  - [ ] Lucide React (icons)
  - [ ] Zod
  - [ ] React Hook Form

### TailwindCSS & ShadCN Setup
- [ ] Install TailwindCSS: `bunx tailwindcss init -p`
- [ ] Configure `tailwind.config.js`
- [ ] Install ShadCN CLI: `bunx shadcn-ui@latest init`
- [ ] Set up ShadCN components path
- [ ] Install initial ShadCN components:
  - [ ] Button
  - [ ] Input
  - [ ] Card
  - [ ] Dialog
  - [ ] Select
  - [ ] Popover
  - [ ] Slider
  - [ ] Checkbox
  - [ ] Radio Group
  - [ ] Tooltip

### ESLint & Prettier
- [ ] Install ESLint with Airbnb + React config
- [ ] Install Prettier
- [ ] Install eslint-plugin-import-order
- [ ] Create `.eslintrc.json` configuration
- [ ] Create `.prettierrc` configuration

### Project Structure
- [ ] Create directory structure:
  ```
  frontend/
  ├── src/
  │   ├── components/
  │   │   ├── ui/ (ShadCN components)
  │   │   └── features/
  │   ├── pages/
  │   ├── store/
  │   │   ├── slices/
  │   │   └── api/
  │   ├── hooks/
  │   ├── utils/
  │   ├── types/
  │   ├── routes/
  │   ├── App.tsx
  │   └── main.tsx
  ├── public/
  ├── tailwind.config.js
  ├── tsconfig.json
  ├── package.json
  └── .eslintrc.json
  ```

### Redux Store Setup
- [ ] Configure Redux store
- [ ] Set up RTK Query base API
- [ ] Configure API base URL
- [ ] Set up auth token interceptor

### Routing Setup
- [ ] Create route configuration
- [ ] Set up protected route wrapper
- [ ] Define initial routes (login, register, dashboard)

---

## Shared/Common

### TypeScript Types
- [ ] Create shared types package (optional)
- [ ] Define API response types
- [ ] Define entity types (User, Activity, etc.)
- [ ] Export from both backend and frontend

---

## Development Workflow

### Scripts
- [ ] Add dev scripts to root `package.json`:
  - [ ] `dev:backend` - Run backend dev server
  - [ ] `dev:frontend` - Run frontend dev server
  - [ ] `dev` - Run both concurrently
- [ ] Add build scripts
- [ ] Add lint scripts
- [ ] Add format scripts

### Environment Variables
- [ ] Backend `.env.example`:
  - [ ] `DATABASE_URL`
  - [ ] `JWT_SECRET`
  - [ ] `JWT_EXPIRES_IN`
  - [ ] `PORT`
  - [ ] `CORS_ORIGIN`
- [ ] Frontend `.env.example`:
  - [ ] `VITE_API_BASE_URL`

---

## Version Control

### Git Setup
- [ ] Initialize Git repository
- [ ] Create `.gitignore`
- [ ] Set up branch strategy (main/develop)
- [ ] Create initial commit

---

## Documentation

### README Files
- [ ] Create root `README.md` with:
  - [ ] Project overview
  - [ ] Setup instructions
  - [ ] Tech stack
  - [ ] Development commands
- [ ] Create backend `README.md`
- [ ] Create frontend `README.md`

---

## Testing Checklist
- [ ] Test backend server starts successfully
- [ ] Test frontend dev server starts successfully
- [ ] Test database connection
- [ ] Test ESLint runs without errors
- [ ] Test Prettier formatting works
- [ ] Test both apps run concurrently
