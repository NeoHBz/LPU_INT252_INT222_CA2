# Feature 4: Timetable Grid Visualization

## Overview
Interactive weekly timetable grid with view and edit modes, displaying activity cards with icons and colors.

---

## Backend Modules

### API Endpoints
- [ ] `GET /api/timetable/:id/slots` - Get all slots for a timetable
  - [ ] Include activity details
  - [ ] Include reasoning for generated slots
- [ ] `GET /api/timetable/slots/:slotId` - Get single slot details
  - [ ] Return full activity information
  - [ ] Return explainability data

### Data Formatting
- [ ] Transform timetable slots into grid format
- [ ] Group slots by day
- [ ] Calculate cell positions and spans

---

## Frontend Modules

### State Management
- [ ] Create `gridSlice` (if needed)
  - [ ] Store view mode (View/Edit)
  - [ ] Store selected slot
  - [ ] Store zoom level
  - [ ] Store current week

### UI Components (ShadCN + Tailwind)

#### Main Grid
- [ ] **TimetableGrid** component
  - [ ] Responsive grid layout
  - [ ] Time axis (rows: 6 AM - 12 AM)
  - [ ] Day axis (columns: Mon-Sun)
  - [ ] Grid lines and cell backgrounds
  - [ ] Smooth animations on load
- [ ] **TimeAxisLabels** component
  - [ ] Hour markers
  - [ ] Half-hour indicators (optional)
- [ ] **DayHeaderLabels** component
  - [ ] Day names (Mon-Sun)
  - [ ] Date indicators (optional)

#### Activity Cards
- [ ] **ActivityCard** component
  - [ ] Background color by activity type
  - [ ] Activity icon (Lucide)
  - [ ] Activity name
  - [ ] Time range display
  - [ ] Energy indicator (subtle badge)
  - [ ] Lock icon (if manually locked)
  - [ ] Soft palette colors
  - [ ] Rounded corners, shadows
  - [ ] Hover effects
- [ ] **SleepBlockCard** component
  - [ ] Different visual treatment
  - [ ] Sleep icon
  - [ ] "Sleep" label
  - [ ] Darker, calmer color

#### Card Positioning
- [ ] Calculate card position based on:
  - [ ] Day of week → column
  - [ ] Start time → row start
  - [ ] End time → row end (span multiple rows)
- [ ] Handle overlapping cards (display warning)
- [ ] Responsive sizing

#### Mode-Specific UI
- [ ] **ViewMode** component
  - [ ] Clean, read-only grid
  - [ ] No edit controls on cards
  - [ ] Click to view details only
- [ ] **EditMode** component
  - [ ] Activity list panel (side panel or drawer)
  - [ ] "Add Entry" button visible
  - [ ] Generator controls visible
  - [ ] Lock/unlock buttons on cards

#### Interaction
- [ ] **SlotDetailsPopover** component
  - [ ] Show full activity details
  - [ ] Show explainability reasoning
  - [ ] Lock/unlock action
  - [ ] Edit/delete actions (if applicable)
- [ ] Click on card → show details
- [ ] Hover effects
- [ ] Keyboard navigation (optional)

#### Layout & Modes
- [ ] **ViewModeToggle** component
  - [ ] Switch between View and Edit modes
  - [ ] Icon-based toggle
- [ ] **TimetableLayout** component
  - [ ] Full-screen or contained layout
  - [ ] Responsive breakpoints
  - [ ] Side panel for edit mode

### Styling & Theme

#### Color Palette (Soft Colors)
- [ ] Define color scheme for activity types:
  - [ ] Classes → Soft blue (#A5D8FF or similar)
  - [ ] Studying → Soft purple (#D0BFFF)
  - [ ] Coding → Soft green (#B2F2BB)
  - [ ] Gaming → Soft orange (#FFD8A8)
  - [ ] Exercise → Soft red (#FFC9C9)
  - [ ] Shower → Soft cyan (#99E9F2)
  - [ ] Getting Ready → Soft yellow (#FFE066)
  - [ ] Movies → Soft pink (#FCC2D7)
  - [ ] Custom → Soft gray (#CED4DA)
  - [ ] Sleep → Dark blue/gray (#364FC7)
- [ ] Ensure colors are accessible
- [ ] Light/dark mode support (optional)

#### Icons
- [ ] Map Lucide icons to activity types (same as Feature 2)

### Responsive Design
- [ ] Desktop: Full grid (all 7 days visible)
- [ ] Tablet: Scrollable grid or 5-day view
- [ ] Mobile: Single day view with swipe navigation

### Animations
- [ ] Fade-in on timetable load
- [ ] Smooth transitions when switching modes
- [ ] Card hover animations
- [ ] Loading skeleton for grid

---

## Testing Checklist
- [ ] Test grid rendering with full timetable
- [ ] Test grid rendering with sparse timetable
- [ ] Test view mode display
- [ ] Test edit mode display
- [ ] Test mode switching
- [ ] Test activity card click interactions
- [ ] Test color palette rendering
- [ ] Test responsive layouts (desktop/tablet/mobile)
- [ ] Test overlapping cards display
- [ ] Test empty grid display
