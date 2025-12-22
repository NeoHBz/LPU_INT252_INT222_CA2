# Feature 7: Explainability System

## Overview
Provide reasoning for why each generated activity was placed in a specific time slot, helping users understand the generator's decisions.

---

## Backend Modules

### Database Schema
- [ ] Add `reasoning` field to `TimetableSlot` model (already in Feature 3)
  - [ ] Store JSON or text explaining placement decision

### Generator Enhancement
- [ ] During slot placement, generate reasoning:
  - [ ] Energy compatibility reason
  - [ ] Priority-based reason
  - [ ] Duration requirement met
  - [ ] Proximity to related activities
  - [ ] Available slot constraints
- [ ] Store reasoning with each generated slot

### API Enhancement
- [ ] Include `reasoning` in slot data responses
- [ ] Format reasoning for frontend consumption

### Reasoning Templates
- [ ] Create templates for common reasons:
  - [ ] "Placed during morning (8-10 AM) because this is a high-energy activity and you're most energetic in the morning."
  - [ ] "Scheduled for 2 hours to meet your minimum uninterrupted duration requirement."
  - [ ] "Positioned after your class because it's a medium-priority task and this slot was available."
  - [ ] "Placed in the evening for low-energy activities like gaming."

---

## Frontend Modules

### API Integration
- [ ] Fetch reasoning data with timetable slots
- [ ] Display reasoning in slot details

### UI Components (ShadCN + Tailwind)

#### Reasoning Display
- [ ] **SlotReasoningPopover** component
  - [ ] Trigger: Info icon on activity card
  - [ ] Popover content showing reasoning
  - [ ] Structured explanation:
    - [ ] Primary reason (e.g., energy compatibility)
    - [ ] Secondary reasons (e.g., availability, priority)
    - [ ] Constraints satisfied
- [ ] **ReasoningBadge** component
  - [ ] Small icon indicator on cards
  - [ ] Shows that reasoning is available
  - [ ] Different color for high-confidence placements

#### Explainability Panel
- [ ] **ExplainabilityDrawer** component (optional)
  - [ ] Side drawer showing all placement decisions
  - [ ] List view of all generated slots
  - [ ] Click to highlight on grid
  - [ ] Filter by reasoning type

#### Visual Indicators
- [ ] Color-code cards by placement confidence:
  - [ ] Green: High confidence (perfect match)
  - [ ] Yellow: Medium confidence (compromise)
  - [ ] Red: Low confidence (forced placement)
- [ ] Or use subtle border/icon indicators

### Interaction
- [ ] Click info icon → show reasoning popover
- [ ] Hover on card → show brief reasoning tooltip
- [ ] "Why is this here?" button

### Content Formatting
- [ ] Format reasoning text in a user-friendly way
- [ ] Use icons to represent different factors:
  - [ ] ⚡ Energy compatibility
  - [ ] 🎯 Priority
  - [ ] ⏱️ Duration requirement
  - [ ] 📍 Availability

---

## Testing Checklist
- [ ] Test reasoning generation for all slot types
- [ ] Test reasoning display in popover
- [ ] Test formatting of different reasoning types
- [ ] Test reasoning accuracy (manual review)
- [ ] Test reasoning for edge cases (compromised placements)
- [ ] Test visual indicators for placement confidence
