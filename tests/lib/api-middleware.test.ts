// @vitest-environment node

import { NextRequest, NextResponse } from "next/server";
import { describe, expect, it, vi } from "vitest";
import { withSession } from "@/lib/api-middleware";
import { getOrCreateSession } from "@/lib/session";

vi.mock("@/lib/session", () => ({
  getOrCreateSession: vi.fn(),
}));

describe("withSession", () => {
  it("should inject sessionId into handler", async () => {
    vi.mocked(getOrCreateSession).mockResolvedValue("test-session-id");

    const handler = vi
      .fn()
      .mockImplementation(async (_req, _ctx, sessionId) => {
        return NextResponse.json({ sessionId });
      });

    const wrapped = withSession(handler);

    const req = new NextRequest("http://localhost");
    const ctx = { params: {} };

    const res = await wrapped(req, ctx);
    const data = await res.json();

    expect(handler).toHaveBeenCalledWith(req, ctx, "test-session-id");
    expect(data).toEqual({ sessionId: "test-session-id" });
  });

  it("should handle errors from session creation", async () => {
    vi.mocked(getOrCreateSession).mockRejectedValue(
      new Error("Session failed")
    );

    const handler = vi.fn();
    const wrapped = withSession(handler);

    const req = new NextRequest("http://localhost");
    const ctx = { params: {} };

    const res = await wrapped(req, ctx);
    const data = await res.json();

    expect(res.status).toBe(500);
    expect(data).toEqual({ error: "Internal Server Error" });
  });
});
