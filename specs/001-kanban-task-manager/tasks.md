---
description: "Task list for Kanban Task Manager implementation"
---

# Tasks: Kanban Task Manager

**Input**: Design documents from `/specs/001-kanban-task-manager/`
**Prerequisites**: plan.md, spec.md, research.md, data-model.md, contracts/openapi.yaml

**Tests**: Tests are **MANDATORY** as per the Constitution. Every feature implementation must be preceded by a test task.

**Organization**: Tasks are grouped by user story to enable independent implementation and testing of each story.

## Format: `[ID] [P?] [Story] Description`

- **[P]**: Can run in parallel (different files, no dependencies)
- **[Story]**: Which user story this task belongs to (e.g., US1, US2, US3)
- Include exact file paths in descriptions

## Phase 1: Setup (Shared Infrastructure)

**Purpose**: Project initialization and basic structure

- [x] T001 Create Next.js project with TypeScript and Tailwind CSS in `.`
- [x] T002 [P] Configure BiomeJS for linting and formatting in `biome.json`
- [x] T003 [P] Configure Vitest for testing in `vitest.config.ts` and `tests/setup.ts`
- [x] T004 Setup Docker Compose for PostgreSQL in `docker-compose.yml`
- [x] T005 [P] Install dependencies: Drizzle ORM, dnd-kit, clsx, tailwind-merge

## Phase 2: Foundational (Blocking Prerequisites)

**Purpose**: Core infrastructure that MUST be complete before ANY user story can be implemented

**⚠️ CRITICAL**: No user story work can begin until this phase is complete

- [x] T006 Setup Drizzle ORM client and schema configuration in `lib/db.ts` and `drizzle.config.ts`
- [x] T007 Create base database schema (Session, Board, List, Card) in `lib/schema.ts`
- [x] T008 Create database migration script and run initial migration in `package.json`
- [x] T009 Implement session management utility (UUID generation/storage) in `lib/session.ts`
- [x] T010 Create API route wrapper for session validation in `lib/api-middleware.ts`

**Checkpoint**: Foundation ready - user story implementation can now begin in parallel

## Phase 3: User Story 1 - Guest Session & Board Management (Priority: P1)

**Goal**: Users can visit the site, get a guest session, and create/view boards.

**Independent Test**:

1. Open app -> Check LocalStorage for Session ID.
2. Create Board -> Verify in DB and UI.
3. Refresh -> Verify Board persists.

### Tests for User Story 1 ⚠️

> **NOTE: Write these tests FIRST, ensure they FAIL before implementation**

- [ ] T011 [P] [US1] Create unit tests for Session utility in `tests/unit/session.test.ts`
- [ ] T012 [P] [US1] Create integration tests for Board API (GET/POST) in `tests/integration/boards-api.test.ts`

### Implementation for User Story 1

- [ ] T013 [US1] Implement Session creation logic in `app/page.tsx` (Landing Page)
- [ ] T014 [US1] Implement GET /api/boards endpoint in `app/api/boards/route.ts`
- [ ] T015 [US1] Implement POST /api/boards endpoint in `app/api/boards/route.ts`
- [ ] T016 [US1] Create BoardList component in `components/kanban/BoardList.tsx`
- [ ] T017 [US1] Create CreateBoardDialog component in `components/kanban/CreateBoardDialog.tsx`
- [ ] T018 [US1] Integrate Board management into Landing Page in `app/page.tsx`

**Checkpoint**: At this point, User Story 1 should be fully functional and testable independently

## Phase 4: User Story 2 - Kanban List & Card Management (Priority: P1)

**Goal**: Users can manage lists and cards within a board, including drag-and-drop.

**Independent Test**:

1. Open Board -> Create Lists -> Create Cards.
2. Drag Card between lists -> Verify persistence.
3. Reorder Lists -> Verify persistence.

### Tests for User Story 2 ⚠️

- [ ] T019 [P] [US2] Create integration tests for List API (POST, Reorder) in `tests/integration/lists-api.test.ts`
- [ ] T020 [P] [US2] Create integration tests for Card API (POST, PUT, Reorder) in `tests/integration/cards-api.test.ts`

### Implementation for User Story 2

- [ ] T021 [US2] Implement GET /api/boards/[id] endpoint (with lists/cards) in `app/api/boards/[id]/route.ts`
- [ ] T022 [US2] Implement POST /api/lists endpoint in `app/api/lists/route.ts`
- [ ] T023 [US2] Implement PUT /api/lists/reorder endpoint in `app/api/lists/reorder/route.ts`
- [ ] T024 [US2] Implement POST /api/cards endpoint in `app/api/cards/route.ts`
- [ ] T025 [US2] Implement PUT /api/cards/[id] endpoint in `app/api/cards/[id]/route.ts`
- [ ] T026 [US2] Implement PUT /api/cards/reorder endpoint in `app/api/cards/reorder/route.ts`
- [ ] T027 [US2] Create BoardView page in `app/boards/[id]/page.tsx`
- [ ] T028 [US2] Create KanbanBoard component with dnd-kit context in `components/kanban/KanbanBoard.tsx`
- [ ] T029 [US2] Create KanbanList component (droppable) in `components/kanban/KanbanList.tsx`
- [ ] T030 [US2] Create KanbanCard component (draggable) in `components/kanban/KanbanCard.tsx`
- [ ] T031 [US2] Implement drag-and-drop logic (optimistic updates) and DragOverlay for visual feedback in `components/kanban/KanbanBoard.tsx`

**Checkpoint**: At this point, User Stories 1 AND 2 should both work independently

## Phase 5: User Story 3 - Mobile Responsiveness (Priority: P2)

**Goal**: Ensure the application is usable on mobile devices.

**Independent Test**:

1. Open on mobile simulator.
2. Verify layout stacks vertically where appropriate.
3. Verify touch drag-and-drop works.

### Tests for User Story 3 ⚠️

- [ ] T032 [P] [US3] Create unit test for mobile detection utility (if needed) in `tests/unit/mobile.test.ts`

### Implementation for User Story 3

- [ ] T033 [P] [US3] Update KanbanBoard styles for mobile scrolling in `components/kanban/KanbanBoard.tsx`
- [ ] T034 [P] [US3] Configure dnd-kit TouchSensor in `components/kanban/KanbanBoard.tsx`
- [ ] T035 [P] [US3] Optimize touch targets (min 44px) in `components/kanban/KanbanCard.tsx` and `components/kanban/KanbanList.tsx`
- [ ] T036 [P] [US3] Verify and adjust responsive breakpoints in `tailwind.config.ts`

**Checkpoint**: All user stories should now be independently functional

## Phase 6: Polish & Cross-Cutting Concerns

**Purpose**: Improvements that affect multiple user stories

- [ ] T037 [P] Update README.md with setup and usage instructions
- [ ] T038 [P] Add error toast notifications (using sonner or similar) in `app/layout.tsx`
- [ ] T039 [P] Run full test suite and fix any regressions
- [ ] T040 [P] Verify Vercel deployment configuration in `vercel.json` (if needed)
- [ ] T041 [P] Run `next build` locally to verify production build success
- [ ] T042 [P] Run Lighthouse audit to verify TTI < 1.5s performance goal

## Dependencies & Execution Order

### Phase Dependencies

- **Setup (Phase 1)**: No dependencies
- **Foundational (Phase 2)**: Depends on Setup
- **User Stories (Phase 3+)**: Depend on Foundational
- **Polish (Phase 6)**: Depends on User Stories

### User Story Dependencies

- **US1**: Independent after Foundational.
- **US2**: Independent after Foundational (technically depends on Board existence, but can be developed with mock data if needed, though sequential US1 -> US2 is recommended for this MVP).
- **US3**: Depends on US2 UI implementation.

### Parallel Opportunities

- T002, T003, T005 (Setup)
- T011, T012 (US1 Tests)
- T019, T020 (US2 Tests)
- T033, T034, T035 (US3 UI adjustments)

## Implementation Strategy

### MVP First (User Story 1 Only)

1. Complete Phase 1 & 2.
2. Complete Phase 3 (US1).
3. Validate: Can I create a board as a guest?

### Incremental Delivery

1. Add US2: Can I add lists/cards to that board?
2. Add US3: Can I do it on my phone?
