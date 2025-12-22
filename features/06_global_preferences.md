# Feature 6: Global Preferences Management

## Overview
User preferences that influence the timetable generator algorithm, including energy windows, max work duration, and scheduling modes.

---

## Backend Modules

### Database Schema (Prisma)
- [ ] Define `UserPreferences` model:
  - `id` (UUID)
  - `userId` (foreign key, unique)
  - `schedulingMode` (enum: Ideal, Balanced, Exam)
  - `maxContinuousWorkMinutes` (integer, default: 180)
  - `preferredHighEnergyStart` (string, e.g., "08:00")
  - `preferredHighEnergyEnd` (string, e.g., "12:00")
  - `createdAt`
  - `updatedAt`

### API Endpoints
- [ ] `GET /api/preferences` - Get user preferences
  - [ ] Return defaults if not set
- [ ] `PUT /api/preferences` - Update preferences
  - [ ] Validate with Zod schema
  - [ ] Upsert operation

### Validation (Zod)
- [ ] Create `SchedulingModeEnum` schema (Ideal, Balanced, Exam)
- [ ] Create `PreferencesSchema`:
  - [ ] Max continuous work: 60-360 minutes
  - [ ] Valid time ranges for energy windows
  - [ ] Ensure start time < end time

### Business Logic
- [ ] Apply mode-based adjustments:
  - [ ] **Ideal**: Prioritize energy compatibility, more breaks
  - [ ] **Balanced**: Mix of productivity and relaxation
  - [ ] **Exam**: Maximize study/work time, fewer breaks
- [ ] Use max continuous work to insert mandatory breaks

---

## Frontend Modules

### API Integration (RTK Query)
- [ ] Add to `settingsApi` or `preferencesApi` slice
- [ ] Define endpoints:
  - [ ] `getPreferences` query
  - [ ] `updatePreferences` mutation

### State Management
- [ ] Store preferences in Redux
- [ ] Handle defaults

### UI Components (ShadCN + Tailwind)

#### Preferences Panel
- [ ] **GlobalPreferencesPanel** component
  - [ ] Section header: "Preferences"
  - [ ] Scheduling mode selector
    - [ ] Radio group or segmented control
    - [ ] Options: Ideal / Balanced / Exam
    - [ ] Brief description for each mode
  - [ ] Max continuous work duration
    - [ ] Slider or number input (1-6 hours)
    - [ ] Display in hours and minutes
  - [ ] Energy preference window
    - [ ] Start time picker
    - [ ] End time picker
    - [ ] Label: "When do you feel most energetic?"
  - [ ] Save button

#### Mode Descriptions
- [ ] **ModeInfoCards** component
  - [ ] Show what each mode optimizes for
  - [ ] Visual icons for each mode
  - [ ] Ideal: 🎯 (balance and well-being)
  - [ ] Balanced: ⚖️ (mix of work and rest)
  - [ ] Exam: 📚 (maximize productivity)

### Validation
- [ ] Client-side validation with Zod
- [ ] Ensure energy window is logical
- [ ] Prevent invalid durations

### User Guidance
- [ ] Tooltips for each preference
- [ ] Visual preview of how preferences affect schedule
- [ ] Default recommendations

---

## Testing Checklist
- [ ] Test setting scheduling mode
- [ ] Test updating max continuous work duration
- [ ] Test setting energy preference window
- [ ] Test saving preferences
- [ ] Test defaults on first load
- [ ] Test preferences persistence
- [ ] Test mode-based generation differences
