# Feature 5: Sleep Configuration

## Overview
Global sleep constraint configuration that defines minimum sleep hours and wake-up behavior (fixed or adaptive).

---

## Backend Modules

### Database Schema (Prisma)
- [ ] Define `SleepConfiguration` model:
  - `id` (UUID)
  - `userId` (foreign key, unique)
  - `minimumSleepHours` (float, e.g., 7.5)
  - `wakeUpBehavior` (enum: Fixed, Adaptive)
  - `fixedWakeTime` (string, e.g., "07:00", nullable)
  - `createdAt`
  - `updatedAt`

### API Endpoints
- [ ] `GET /api/sleep-config` - Get user's sleep configuration
  - [ ] Return default if not set
- [ ] `PUT /api/sleep-config` - Update sleep configuration
  - [ ] Validate with Zod schema
  - [ ] Upsert (create if doesn't exist)

### Validation (Zod)
- [ ] Create `WakeUpBehaviorEnum` schema
- [ ] Create `SleepConfigSchema`:
  - [ ] Minimum sleep hours: 4-12 hours
  - [ ] Fixed wake time: valid time format if behavior is Fixed
- [ ] Validate logical constraints

### Business Logic
- [ ] Calculate sleep blocks based on configuration
- [ ] For Fixed wake time:
  - [ ] Calculate sleep start based on minimum hours
  - [ ] Same wake time every day
- [ ] For Adaptive wake time:
  - [ ] Calculate wake time per day based on first fixed activity
  - [ ] Ensure minimum sleep hours are met
  - [ ] Backtrack sleep block from wake time

---

## Frontend Modules

### API Integration (RTK Query)
- [ ] Add to `settingsApi` or `sleepApi` slice
- [ ] Define endpoints:
  - [ ] `getSleepConfig` query
  - [ ] `updateSleepConfig` mutation

### State Management
- [ ] Store sleep config in Redux (or use RTK Query cache)
- [ ] Handle default values

### UI Components (ShadCN + Tailwind)

#### Sleep Configuration Panel
- [ ] **SleepConfigPanel** component
  - [ ] Section header: "Sleep Configuration"
  - [ ] Minimum sleep hours input
    - [ ] Slider (4-12 hours)
    - [ ] Or number input with unit
  - [ ] Wake-up behavior selector
    - [ ] Radio buttons: Fixed / Adaptive
  - [ ] Conditional: Fixed wake time picker
    - [ ] Time input (shown only if Fixed selected)
  - [ ] Save button
  - [ ] Visual preview of sleep block

#### Visual Helpers
- [ ] **SleepPreview** component
  - [ ] Show calculated sleep block example
  - [ ] "You'll sleep from ~X to Y" message
  - [ ] Update in real-time as user adjusts settings

### Validation
- [ ] Client-side validation with Zod
- [ ] Ensure minimum sleep hours are reasonable
- [ ] Validate time format
- [ ] Show warnings if sleep config conflicts with fixed activities

### User Guidance
- [ ] Tooltips explaining Fixed vs Adaptive
  - [ ] Fixed: "Wake up at the same time every day"
  - [ ] Adaptive: "Wake up based on your first activity each day"
- [ ] Help text for minimum sleep hours

---

## Testing Checklist
- [ ] Test setting minimum sleep hours
- [ ] Test switching between Fixed and Adaptive
- [ ] Test updating fixed wake time
- [ ] Test saving configuration
- [ ] Test default configuration on first load
- [ ] Test sleep block calculation with Fixed wake time
- [ ] Test sleep block calculation with Adaptive wake time
- [ ] Test validation for invalid values
