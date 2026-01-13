import { type NextRequest, NextResponse } from "next/server";
import { getOrCreateSession } from "@/lib/session";

// type Context = {
//   params: Record<string, string | string[]> | Promise<Record<string, string | string[]>>;
// };

// Updated type to handle Next.js 15+ async params where context.params might be a Promise
// But for now let's stick to a generic context type that allows flexibility

type RouteHandler<T = any> = (
  request: NextRequest,
  context: T,
  sessionId: string
) => Promise<NextResponse> | NextResponse;

export function withSession<T = any>(handler: RouteHandler<T>) {
  return async (request: NextRequest, context: T) => {
    try {
      const sessionId = await getOrCreateSession();
      return await handler(request, context, sessionId);
    } catch (error) {
      console.error("Session middleware error:", error);
      return NextResponse.json(
        { error: "Internal Server Error" },
        { status: 500 }
      );
    }
  };
}
