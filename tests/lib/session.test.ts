// @vitest-environment node

import { cookies } from "next/headers";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { db } from "@/lib/db";
import { getOrCreateSession, SESSION_COOKIE_NAME } from "@/lib/session";

vi.mock("server-only", () => ({}));

// Mock dependencies
vi.mock("next/headers", () => ({
  cookies: vi.fn(),
}));

vi.mock("@/lib/db", () => ({
  db: {
    insert: vi.fn(),
    select: vi.fn(),
  },
}));

// Mock schema
vi.mock("@/lib/schema", () => ({
  sessions: { id: "sessions" },
}));

describe("getOrCreateSession", () => {
  const mockCookies = {
    get: vi.fn(),
    set: vi.fn(),
  };

  beforeEach(() => {
    vi.resetAllMocks();
    vi.mocked(cookies).mockReturnValue(Promise.resolve(mockCookies) as any);
  });

  it("should return existing session id if cookie exists", async () => {
    mockCookies.get.mockReturnValue({ value: "existing-uuid" });

    // We assume if cookie exists, we just return it (optimistic)
    // Real impl might verify against DB, but for MVP optimization we trust cookie or verify later
    // Let's implement optimistic check for now, or verification?
    // User story 1 says: "Guest Session".
    // Let's implement verification to be safe.

    // Mock DB select to return session
    const mockLimit = vi.fn().mockResolvedValue([{ id: "existing-uuid" }]);
    const mockWhere = vi.fn().mockReturnValue({ limit: mockLimit });
    const mockFrom = vi.fn().mockReturnValue({ where: mockWhere });
    const mockSelect = vi.fn().mockReturnValue({ from: mockFrom });

    vi.mocked(db.select).mockImplementation(mockSelect as any);

    const sessionId = await getOrCreateSession();

    expect(sessionId).toBe("existing-uuid");
    expect(mockCookies.get).toHaveBeenCalledWith(SESSION_COOKIE_NAME);
  });

  it("should create new session if cookie missing", async () => {
    mockCookies.get.mockReturnValue(undefined);

    // Mock DB insert
    const mockValues = vi.fn().mockReturnThis();
    const mockReturning = vi.fn().mockResolvedValue([{ id: "new-uuid" }]);

    vi.mocked(db.insert).mockReturnValue({ values: mockValues } as any);
    mockValues.mockReturnValue({ returning: mockReturning } as any);

    const sessionId = await getOrCreateSession();

    expect(sessionId).toBe("new-uuid");
    expect(db.insert).toHaveBeenCalled();
    expect(mockCookies.set).toHaveBeenCalledWith(
      SESSION_COOKIE_NAME,
      "new-uuid",
      expect.objectContaining({ httpOnly: true })
    );
  });
});
