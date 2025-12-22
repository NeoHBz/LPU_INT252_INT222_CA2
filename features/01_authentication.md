# Feature 1: Authentication & User Management

## Overview
Handle user registration, login, JWT-based authentication, and session management.

---

## Backend Modules

### Database Schema (Prisma)
- [ ] Define `User` model with fields:
  - `id` (UUID)
  - `email` (unique)
  - `password` (hashed)
  - `name`
  - `createdAt`
  - `updatedAt`
- [ ] Set up Prisma migrations

### API Endpoints
- [ ] `POST /api/auth/register` - User registration
  - [ ] Validate input with Zod schema
  - [ ] Hash password using bcrypt
  - [ ] Create user in database
  - [ ] Return JWT token
- [ ] `POST /api/auth/login` - User login
  - [ ] Validate credentials
  - [ ] Generate JWT token
  - [ ] Return user data + token
- [ ] `GET /api/auth/me` - Get current user (protected)
  - [ ] Verify JWT token
  - [ ] Return user profile
- [ ] `POST /api/auth/logout` - Logout (optional token invalidation)

### Middleware
- [ ] Create JWT authentication middleware
- [ ] Create error handling middleware
- [ ] Add request validation middleware (Zod)

### Configuration
- [ ] Set up environment variables using dotenv
  - [ ] `JWT_SECRET`
  - [ ] `JWT_EXPIRES_IN`
  - [ ] `DATABASE_URL`
- [ ] Validate config with Zod schema

### Security
- [ ] Implement password hashing (bcrypt/argon2)
- [ ] Set up CORS configuration
- [ ] Add rate limiting for auth endpoints

---

## Frontend Modules

### API Integration (RTK Query)
- [ ] Create `authApi` slice
- [ ] Define endpoints:
  - [ ] `register` mutation
  - [ ] `login` mutation
  - [ ] `getCurrentUser` query
  - [ ] `logout` mutation
- [ ] Set up automatic token attachment to requests

### State Management
- [ ] Create `authSlice` in Redux store
  - [ ] Store user data
  - [ ] Store authentication token
  - [ ] Store loading/error states
- [ ] Implement token persistence (localStorage)
- [ ] Auto-rehydration on app load

### UI Components (ShadCN + Tailwind)
- [ ] **LoginForm** component
  - [ ] Email input field
  - [ ] Password input field
  - [ ] Submit button
  - [ ] Error message display
  - [ ] Link to registration
- [ ] **RegisterForm** component
  - [ ] Name input field
  - [ ] Email input field
  - [ ] Password input field
  - [ ] Confirm password field
  - [ ] Submit button
  - [ ] Error message display
- [ ] **AuthLayout** component
  - [ ] Centered card layout
  - [ ] Branding/logo area
  - [ ] Form container

### Routes & Navigation
- [ ] Create `/login` route
- [ ] Create `/register` route
- [ ] Implement protected route wrapper
- [ ] Redirect logic:
  - [ ] Authenticated users → dashboard
  - [ ] Unauthenticated users → login

### Validation
- [ ] Client-side form validation with Zod
- [ ] Email format validation
- [ ] Password strength requirements
- [ ] Real-time error display

---

## Testing Checklist
- [ ] Test registration with valid data
- [ ] Test registration with duplicate email
- [ ] Test login with valid credentials
- [ ] Test login with invalid credentials
- [ ] Test protected route access without token
- [ ] Test token expiration handling
- [ ] Test logout functionality
