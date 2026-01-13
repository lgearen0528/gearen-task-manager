import "server-only";
import { eq } from "drizzle-orm";
import { cookies } from "next/headers";
import { db } from "@/lib/db";
import { sessions } from "@/lib/schema";

export const SESSION_COOKIE_NAME = "session_id";
const SESSION_DURATION_DAYS = 30;

export async function getOrCreateSession(): Promise<string> {
  const cookieStore = await cookies();
  const sessionCookie = cookieStore.get(SESSION_COOKIE_NAME);

  if (sessionCookie?.value) {
    // Verify session exists in DB
    const existingSession = await db
      .select({ id: sessions.id })
      .from(sessions)
      .where(eq(sessions.id, sessionCookie.value))
      .limit(1);

    if (existingSession.length > 0) {
      // Update last active? optional for now
      return sessionCookie.value;
    }
  }

  // Create new session
  const [newSession] = await db
    .insert(sessions)
    .values({})
    .returning({ id: sessions.id });

  if (!newSession) {
    throw new Error("Failed to create session");
  }

  // Set cookie
  cookieStore.set(SESSION_COOKIE_NAME, newSession.id, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
    maxAge: 60 * 60 * 24 * SESSION_DURATION_DAYS,
  });

  return newSession.id;
}
