import { db } from '@/lib/db';
import { boards } from '@/lib/schema';
import { getOrCreateSession } from '@/lib/session';
import { desc, eq } from 'drizzle-orm';
import BoardList from '@/components/BoardList';

export default async function Home() {
  const sessionId = await getOrCreateSession();

  const boardsData = await db
    .select()
    .from(boards)
    .where(eq(boards.sessionId, sessionId))
    .orderBy(desc(boards.createdAt));

  // Serialize dates for client component
  const serializedBoards = boardsData.map((board) => ({
    ...board,
    createdAt: board.createdAt.toISOString(),
    updatedAt: board.updatedAt.toISOString(),
  }));

  return (
    <div className="flex min-h-screen flex-col items-center p-8 bg-zinc-50 dark:bg-black font-sans text-zinc-900 dark:text-zinc-100">
      <header className="mb-12 text-center">
        <h1 className="text-4xl font-extrabold tracking-tight mb-2">
          Gearen Task Manager
        </h1>
        <p className="text-zinc-500 dark:text-zinc-400">
          Simple, session-based task management.
        </p>
      </header>

      <main className="w-full">
        <BoardList initialBoards={serializedBoards} />
      </main>
    </div>
  );
}
