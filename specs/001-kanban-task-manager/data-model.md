# Data Model: Kanban Task Manager

## Entities

### Session

Represents a guest user session.

- `id`: UUID (Primary Key)
- `createdAt`: DateTime
- `lastActiveAt`: DateTime

### Board

A collection of lists.

- `id`: UUID (Primary Key)
- `title`: String (Max 100 chars)
- `sessionId`: UUID (Foreign Key -> Session.id)
- `createdAt`: DateTime
- `updatedAt`: DateTime

### List

A column in the Kanban board.

- `id`: UUID (Primary Key)
- `title`: String (Max 50 chars)
- `order`: Integer (0-indexed position)
- `boardId`: UUID (Foreign Key -> Board.id)
- `createdAt`: DateTime
- `updatedAt`: DateTime

### Card

A task item.

- `id`: UUID (Primary Key)
- `title`: String (Max 200 chars)
- `description`: Text (Optional)
- `order`: Integer (0-indexed position)
- `listId`: UUID (Foreign Key -> List.id)
- `createdAt`: DateTime
- `updatedAt`: DateTime

## Relationships

- **Session** has many **Boards** (1:N)
- **Board** has many **Lists** (1:N)
- **List** has many **Cards** (1:N)
