# Smart Timetable Generator

## Overview
A generator‑first timetable system that converts a student’s fixed college schedule, personal activities, energy preferences, and priorities into a realistic weekly timetable. The timetable is **computed**, not manually drawn.

The system distinguishes clearly between **fixed constraints** and **flexible activities**, allowing an intelligent generator to decide placement.

---

## Core Principles

- User describes **intent and constraints**, not placement
- Generator is the authority over flexible time blocks
- Timetable grid is **output**, not input
- Regeneration should always be possible without frustration

---

## Functional Features

### 1. Timetable Grid (Output)
- Rows: time (e.g., 6 AM – 12 AM)
- Columns: days (Mon–Sun)
- Each cell renders an **activity card**
- Cards use:
  - soft palette colors
  - activity‑specific icons

---

### 2. Activity Types
Predefined (extensible):
- Classes
- Studying
- Coding
- Gaming
- Exercise
- Shower
- Getting ready / brushing
- Movies / leisure
- Custom activity

---

### 3. Entry Properties

Each activity entry supports:

- **Activity Type**
- **Energy Required**: High / Medium / Low
- **Repeat Days**: Mon–Sun
- **Fixed vs Flexible** (generator control toggle)

#### Fixed (Locked) Activities
- Have explicit time ranges per day
- Are immovable constraints
- Examples: classes, labs, exams, travel

#### Flexible Activities
- No fixed time
- Generator decides placement
- Additional properties:
  - **Priority**: High / Medium / Low
  - **Minimum uninterrupted duration** (e.g., 30m, 1h, 2h)

---

### 4. Per‑Day Scheduling Support
- Repeating activities may have:
  - different timings on different days
  - same activity repeated across non‑consecutive days

---

### 5. Sleep System (Global Constraint)

Sleep is **not an activity card**.

User configures:
- Minimum sleep hours
- Wake‑up behavior:
  - Fixed wake time (same daily)
  - Adaptive wake time (varies by day based on schedule)

Generator:
- Anchors sleep blocks automatically
- Removes sleep time from available slots

---

### 6. Generator Logic (High Level)

1. Place all fixed activities on the grid
2. Anchor sleep blocks
3. Compute remaining free slots
4. Score slots by:
   - energy compatibility
   - adjacency to breaks
   - time‑of‑day preference
5. Place flexible activities in order:
   - high priority → low priority
   - high energy → low energy
6. Preserve uninterrupted blocks
7. Leave buffer time where possible

---

### 7. Generator Controls

- **Generate Timetable** (explicit CTA)
- **Regenerate** with modified rules
- Ability to:
  - lock individual generated blocks
  - regenerate remaining flexible entries

---

### 8. Explainability

Each generated card can expose:
- “Why this was placed here” reasoning
- Energy / priority justification

---

## UI Blueprint

### Mode 1: View Mode
- Read‑only timetable grid
- Clean, distraction‑free layout
- Activity cards only

### Mode 2: Edit Mode

#### A. Entry List Panel
- List of all activities
- “Add Entry” CTA
- Expandable entry editor

Entry editor fields:
- Activity Type
- Energy Required
- Repeat Days (Mon–Sun)
- Fixed vs Flexible toggle

If Fixed:
- Per‑day time selectors

If Flexible:
- Priority
- Minimum uninterrupted duration

---

#### B. Global Preferences Panel
- Sleep configuration
- Energy preference window
- Max continuous work duration
- Mode selector:
  - Ideal
  - Balanced
  - Exam

---

#### C. Generator Action Area
- Primary CTA: **Generate My Timetable**
- Secondary: Regenerate / Reset

---

## UX Safeguards

- Generated timetable is locked by default
- No free drag‑and‑drop for flexible activities
- Manual overrides require explicit locking

---

## V1 Scope Recommendation

Must‑have:
- Fixed vs Flexible entries
- Energy + Priority
- Sleep constraint
- Deterministic generator
- Weekly grid output

Defer:
- ML‑based adaptation
- Analytics
- Calendar export
- Completion tracking

---

## Mental Validation Rule

If the user deletes the entire timetable and clicks **Generate** again, the app must still produce a sensible schedule.

If this holds true, the system is a real generator.

