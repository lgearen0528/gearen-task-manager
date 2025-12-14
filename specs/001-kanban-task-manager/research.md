# Research: Kanban Task Manager Stack

**Date**: 2025-12-14
**Status**: Complete

## 1. ORM Choice: Drizzle ORM vs Prisma

### Decision: Drizzle ORM

**Rationale**:

- **Performance**: Drizzle has negligible runtime overhead and faster cold starts compared to Prisma's Rust binary, which is critical for Vercel serverless deployment.
- **Type Safety**: Offers "If it compiles, it runs" type safety that is closer to SQL, which aligns with the "modern practices" goal.
- **Serverless**: Designed with serverless in mind (lightweight).

**Alternatives Considered**:

- **Prisma**: Easier to learn initially, but heavier bundle size and slower cold starts.

## 2. Drag and Drop: dnd-kit vs react-beautiful-dnd

### Decision: dnd-kit

**Rationale**:

- **Modern Architecture**: Headless, modular architecture that works well with React 18 and Server Components (as client islands).
- **Maintenance**: Actively maintained. `react-beautiful-dnd` is largely unmaintained/deprecated by Atlassian.
- **Mobile**: Excellent touch sensor support for mobile responsiveness.

**Alternatives Considered**:

- **react-beautiful-dnd**: Deprecated.
- **hello-pangea/dnd**: A fork of rbd, but dnd-kit is a more modern rewrite.

## 3. Styling: Tailwind CSS

### Decision: Tailwind CSS

**Rationale**:

- **Standard**: It is the default styling solution for `create-next-app`.
- **Performance**: Zero runtime overhead (compiler generates static CSS).
- **Ecosystem**: Best-in-class integration with UI libraries (like shadcn/ui, if we choose to use one later).

**Alternatives Considered**:

- **CSS Modules**: Good, but slower development velocity for this type of app.
- **CSS-in-JS (Styled Components)**: Not recommended for Server Components due to runtime overhead.
