# Feature 2: Activity Management

## Overview
CRUD operations for managing user activities (both fixed and flexible).

---

## Backend Modules

### Database Schema (Prisma)
- [ ] Define `Activity` model with fields:
  - `id` (UUID)
  - `userId` (foreign key to User)
  - `name` (string)
  - `activityType` (enum: Classes, Studying, Coding, Gaming, Exercise, Shower, GettingReady, Movies, Custom)
  - `energyRequired` (enum: High, Medium, Low)
  - `isFixed` (boolean)
  - `repeatDays` (array of days: Mon-Sun)
  - `createdAt`
  - `updatedAt`
- [ ] Define `FixedActivitySchedule` model:
  - `id` (UUID)
  - `activityId` (foreign key)
  - `dayOfWeek` (enum: Mon-Sun)
  - `startTime` (string, e.g., "09:00")
  - `endTime` (string, e.g., "10:30")
- [ ] Define `FlexibleActivityConfig` model:
  - `id` (UUID)
  - `activityId` (foreign key)
  - `priority` (enum: High, Medium, Low)
  - `minimumDuration` (integer, in minutes)
- [ ] Set up relations between models

### API Endpoints
- [ ] `GET /api/activities` - Get all user activities
  - [ ] Include fixed schedules and flexible configs
  - [ ] Support filtering by type
- [ ] `GET /api/activities/:id` - Get single activity
- [ ] `POST /api/activities` - Create new activity
  - [ ] Validate with Zod schema
  - [ ] Handle fixed vs flexible properties
- [ ] `PUT /api/activities/:id` - Update activity
  - [ ] Validate updates
  - [ ] Handle switching between fixed/flexible
- [ ] `DELETE /api/activities/:id` - Delete activity
  - [ ] Cascade delete schedules/configs

### Validation (Zod)
- [ ] Create `ActivityTypeEnum` schema
- [ ] Create `EnergyLevelEnum` schema
- [ ] Create `DayOfWeekEnum` schema
- [ ] Create `PriorityEnum` schema
- [ ] Create `CreateActivitySchema`
- [ ] Create `UpdateActivitySchema`
- [ ] Create `FixedScheduleSchema`
- [ ] Create `FlexibleConfigSchema`

### Business Logic
- [ ] Validate time ranges don't overlap for fixed activities
- [ ] Ensure repeat days are valid
- [ ] Validate minimum duration is reasonable (e.g., >= 15 minutes)

---

## Frontend Modules

### API Integration (RTK Query)
- [ ] Create `activitiesApi` slice
- [ ] Define endpoints:
  - [ ] `getActivities` query
  - [ ] `getActivity` query
  - [ ] `createActivity` mutation
  - [ ] `updateActivity` mutation
  - [ ] `deleteActivity` mutation
- [ ] Set up automatic cache invalidation

### State Management
- [ ] Create `activitiesSlice` (if needed for local state)
- [ ] Handle optimistic updates
- [ ] Manage selected activity state

### UI Components (ShadCN + Tailwind)

#### Activity List
- [ ] **ActivityListPanel** component
  - [ ] Display all activities in a list
  - [ ] Group by type or show flat list
  - [ ] "Add Entry" button
  - [ ] Search/filter functionality
- [ ] **ActivityListItem** component
  - [ ] Show activity name + icon
  - [ ] Show fixed/flexible badge
  - [ ] Energy level indicator
  - [ ] Repeat days display
  - [ ] Edit/Delete actions

#### Activity Editor
- [ ] **ActivityEditorForm** component
  - [ ] Activity name input
  - [ ] Activity type selector (dropdown/radio)
  - [ ] Energy level selector (High/Medium/Low)
  - [ ] Repeat days multi-select (Mon-Sun checkboxes)
  - [ ] Fixed vs Flexible toggle switch
- [ ] **FixedActivityEditor** (conditional)
  - [ ] Per-day time range selectors
  - [ ] Add/remove day-specific schedules
- [ ] **FlexibleActivityEditor** (conditional)
  - [ ] Priority selector
  - [ ] Minimum duration input (with unit selector)
- [ ] **ActivityIconSelector** component
  - [ ] Display icons for each activity type (Lucide icons)

#### Dialogs/Modals
- [ ] **AddActivityDialog** component
  - [ ] Trigger button
  - [ ] Modal with ActivityEditorForm
  - [ ] Save/Cancel actions
- [ ] **EditActivityDialog** component
  - [ ] Pre-populated form
  - [ ] Update/Cancel actions
- [ ] **DeleteConfirmationDialog** component
  - [ ] Warning message
  - [ ] Confirm/Cancel buttons

### Validation
- [ ] Client-side validation with Zod
- [ ] Real-time field validation
- [ ] Error message display
- [ ] Prevent invalid time ranges

### Icons Mapping (Lucide)
- [ ] Map activity types to Lucide icons:
  - [ ] Classes → BookOpen
  - [ ] Studying → GraduationCap
  - [ ] Coding → Code
  - [ ] Gaming → Gamepad2
  - [ ] Exercise → Dumbbell
  - [ ] Shower → Droplets
  - [ ] GettingReady → Clock
  - [ ] Movies → Film
  - [ ] Custom → Plus

---

## Testing Checklist
- [ ] Test creating fixed activity
- [ ] Test creating flexible activity
- [ ] Test updating activity type
- [ ] Test switching from fixed to flexible
- [ ] Test deleting activity
- [ ] Test validation errors display correctly
- [ ] Test activity list rendering
- [ ] Test filtering/searching activities
