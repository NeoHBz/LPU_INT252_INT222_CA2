# Feature 3: Timetable Generator Engine

## Overview
Core algorithm that generates the weekly timetable based on fixed activities, flexible activities, sleep constraints, and user preferences.

---

## Backend Modules

### Database Schema (Prisma)
- [ ] Define `GeneratedTimetable` model:
  - `id` (UUID)
  - `userId` (foreign key)
  - `weekStartDate` (DateTime)
  - `generatedAt` (DateTime)
  - `isActive` (boolean)
- [ ] Define `TimetableSlot` model:
  - `id` (UUID)
  - `timetableId` (foreign key)
  - `activityId` (foreign key, nullable for sleep)
  - `dayOfWeek` (enum)
  - `startTime` (string)
  - `endTime` (string)
  - `isLocked` (boolean, for manual overrides)
  - `slotType` (enum: Fixed, Generated, Sleep)
  - `reasoning` (text, for explainability)

### Generator Algorithm

#### Core Logic
- [ ] **Step 1: Initialize Grid**
  - [ ] Create time slot grid (6 AM - 12 AM)
  - [ ] 15-minute or 30-minute granularity
- [ ] **Step 2: Place Fixed Activities**
  - [ ] Map all fixed activities to grid
  - [ ] Mark slots as occupied
- [ ] **Step 3: Apply Sleep Constraints**
  - [ ] Calculate sleep blocks based on user config
  - [ ] Handle fixed vs adaptive wake time
  - [ ] Mark sleep slots as unavailable
- [ ] **Step 4: Compute Free Slots**
  - [ ] Identify all remaining empty slots
  - [ ] Group contiguous blocks
- [ ] **Step 5: Score Slots**
  - [ ] Energy compatibility scoring
  - [ ] Time-of-day preference scoring
  - [ ] Adjacency to breaks bonus
  - [ ] Contiguous block size bonus
- [ ] **Step 6: Place Flexible Activities**
  - [ ] Sort by priority (High → Low)
  - [ ] Within priority, sort by energy (High → Low)
  - [ ] For each activity:
    - [ ] Find best-scored slot meeting minimum duration
    - [ ] Place activity
    - [ ] Update available slots
- [ ] **Step 7: Add Buffer Time**
  - [ ] Identify opportunities for breaks
  - [ ] Ensure max continuous work duration not exceeded

#### Scoring Functions
- [ ] **Energy Compatibility Score**
  - [ ] Morning (6-10 AM): High energy activities preferred
  - [ ] Midday (10 AM-4 PM): Medium/High energy
  - [ ] Evening (4-8 PM): Medium energy
  - [ ] Night (8 PM-12 AM): Low energy
- [ ] **Time Preference Score**
  - [ ] User-defined energy preference windows
  - [ ] Mode-based adjustments (Ideal/Balanced/Exam)
- [ ] **Contiguity Score**
  - [ ] Prefer slots that meet minimum uninterrupted duration
  - [ ] Bonus for placing similar activities together

### API Endpoints
- [ ] `POST /api/timetable/generate` - Generate new timetable
  - [ ] Accept optional parameters (mode, overrides)
  - [ ] Run generator algorithm
  - [ ] Save generated timetable
  - [ ] Return timetable with all slots
- [ ] `POST /api/timetable/regenerate` - Regenerate with modifications
  - [ ] Keep locked slots
  - [ ] Re-run generator for unlocked flexible slots
- [ ] `GET /api/timetable/current` - Get active timetable
- [ ] `PUT /api/timetable/lock-slot/:slotId` - Lock a generated slot
- [ ] `PUT /api/timetable/unlock-slot/:slotId` - Unlock a slot
- [ ] `DELETE /api/timetable/:id` - Delete timetable

### Utility Functions
- [ ] Time parsing and manipulation utilities
- [ ] Slot overlap detection
- [ ] Find contiguous blocks algorithm
- [ ] Scoring function helpers

### Validation
- [ ] Ensure no conflicts between fixed activities
- [ ] Validate sleep configuration is feasible
- [ ] Check that all high-priority activities can fit
- [ ] Warn if timetable is over-constrained

---

## Frontend Modules

### API Integration (RTK Query)
- [ ] Create `timetableApi` slice
- [ ] Define endpoints:
  - [ ] `generateTimetable` mutation
  - [ ] `regenerateTimetable` mutation
  - [ ] `getCurrentTimetable` query
  - [ ] `lockSlot` mutation
  - [ ] `unlockSlot` mutation

### State Management
- [ ] Create `timetableSlice`
  - [ ] Store current timetable data
  - [ ] Store generation status (idle/loading/success/error)
  - [ ] Store locked slots
  - [ ] Store generator mode

### UI Components (ShadCN + Tailwind)

#### Generator Controls
- [ ] **GeneratorControlPanel** component
  - [ ] "Generate My Timetable" primary button
  - [ ] "Regenerate" button (if timetable exists)
  - [ ] "Reset" button
  - [ ] Mode selector (Ideal/Balanced/Exam)
  - [ ] Generation status indicator
- [ ] **GenerationProgress** component
  - [ ] Loading spinner
  - [ ] Progress message
  - [ ] Success/error feedback

#### Generator Configuration
- [ ] **GeneratorSettingsDialog** component
  - [ ] Advanced settings for algorithm
  - [ ] Energy preference time windows
  - [ ] Max continuous work duration
  - [ ] Buffer time preferences

### Business Logic
- [ ] Handle generation loading states
- [ ] Optimistic updates for lock/unlock
- [ ] Error handling for over-constrained schedules
- [ ] Validation before triggering generation

---

## Algorithm Design Notes

### Constraint Satisfaction Problem (CSP)
- [ ] Define hard constraints (fixed activities, sleep)
- [ ] Define soft constraints (preferences, energy, priority)
- [ ] Implement backtracking if needed

### Optimization Considerations
- [ ] Greedy algorithm for V1 (priority-based placement)
- [ ] Future: Consider genetic algorithms or simulated annealing
- [ ] Ensure deterministic output for same inputs

### Edge Cases
- [ ] Handle over-constrained schedules gracefully
- [ ] No available slots for high-priority flexible activity
- [ ] Conflicting fixed activities
- [ ] Insufficient sleep time

---

## Testing Checklist
- [ ] Test generation with only fixed activities
- [ ] Test generation with only flexible activities
- [ ] Test generation with mixed activities
- [ ] Test sleep constraint enforcement
- [ ] Test priority ordering
- [ ] Test energy-time compatibility
- [ ] Test minimum duration requirements
- [ ] Test regeneration with locked slots
- [ ] Test over-constrained scenario handling
- [ ] Test different modes (Ideal/Balanced/Exam)
