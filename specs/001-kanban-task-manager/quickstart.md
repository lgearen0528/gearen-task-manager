# Quickstart: Kanban Task Manager

## Prerequisites

- Docker & Docker Compose
- Node.js 20+
- pnpm (recommended) or npm

## Setup

1.  **Clone the repository**:

    ```bash
    git clone <repo-url>
    cd gearen-task-manager
    ```

2.  **Install dependencies**:

    ```bash
    pnpm install
    ```

3.  **Start the development environment**:

    ```bash
    docker-compose up -d
    ```

    This starts the PostgreSQL database.

4.  **Run database migrations**:

    ```bash
    pnpm db:push
    ```

5.  **Start the application**:

    ```bash
    pnpm dev
    ```

6.  **Open the app**:
    Visit [http://localhost:3000](http://localhost:3000)

## Testing

Run the test suite:

```bash
pnpm test
```

## Linting

Run BiomeJS checks:

```bash
pnpm lint
```
