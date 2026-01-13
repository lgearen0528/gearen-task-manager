import { NextRequest, NextResponse } from 'next/server';
import { db } from '@/lib/db';
import { boards } from '@/lib/schema';
import { getOrCreateSession } from '@/lib/session';
import { desc, eq } from 'drizzle-orm';

export async function GET(req: NextRequest) {
  try {
    const sessionId = await getOrCreateSession();

    const result = await db
      .select()
      .from(boards)
      .where(eq(boards.sessionId, sessionId))
      .orderBy(desc(boards.createdAt));

    return NextResponse.json(result);
  } catch (error) {
    console.error('Error in GET /api/boards:', error);
    return NextResponse.json(
      { error: 'Internal Server Error' },
      { status: 500 }
    );
  }
}

export async function POST(req: NextRequest) {
  try {
    const sessionId = await getOrCreateSession();
    const body = await req.json();
    const { title } = body;

    if (!title || typeof title !== 'string' || title.trim().length === 0) {
      return NextResponse.json(
        { error: 'Title is required' },
        { status: 400 }
      );
    }

    const [newBoard] = await db
      .insert(boards)
      .values({
        title: title.trim(),
        sessionId,
      })
      .returning();

    return NextResponse.json(newBoard, { status: 201 });
  } catch (error) {
    console.error('Error in POST /api/boards:', error);
    return NextResponse.json(
      { error: 'Internal Server Error' },
      { status: 500 }
    );
  }
}
