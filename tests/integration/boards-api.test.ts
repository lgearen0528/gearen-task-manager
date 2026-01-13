// @vitest-environment node
import { describe, it, expect, vi, beforeEach } from "vitest";
import { GET, POST } from "@/app/api/boards/route";
import { NextRequest } from "next/server";
import { db } from "@/lib/db";

// Mock dependencies
vi.mock("@/lib/db", () => ({
  db: {
    select: vi.fn(),
    insert: vi.fn(),
  },
}));

vi.mock("@/lib/session", () => ({
  getOrCreateSession: vi.fn().mockResolvedValue("test-session-id"),
}));

// Mock schema to avoid actual DB dependency issues in tests
vi.mock("@/lib/schema", () => ({
  boards: {
    id: "boards.id",
    sessionId: "boards.sessionId",
    title: "boards.title",
    createdAt: "boards.createdAt",
  },
}));

describe("/api/boards", () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  describe("GET", () => {
    it("should return 200 and empty list when no boards", async () => {
      // Setup mock chain for db.select().from().where().orderBy()
      const mockOrderBy = vi.fn().mockResolvedValue([]);
      const mockWhere = vi.fn().mockReturnValue({ orderBy: mockOrderBy });
      const mockFrom = vi.fn().mockReturnValue({ where: mockWhere });
      vi.mocked(db.select).mockReturnValue({ from: mockFrom } as any);

      const req = new NextRequest("http://localhost/api/boards");
      const res = await GET(req);
      const data = await res.json();

      expect(res.status).toBe(200);
      expect(data).toEqual([]);
    });

    it("should return lists of boards for the session", async () => {
      const mockBoards = [
        { id: "b1", title: "Board 1", sessionId: "test-session-id" },
        { id: "b2", title: "Board 2", sessionId: "test-session-id" },
      ];

      const mockOrderBy = vi.fn().mockResolvedValue(mockBoards);
      const mockWhere = vi.fn().mockReturnValue({ orderBy: mockOrderBy });
      const mockFrom = vi.fn().mockReturnValue({ where: mockWhere });
      vi.mocked(db.select).mockReturnValue({ from: mockFrom } as any);

      const req = new NextRequest("http://localhost/api/boards");
      const res = await GET(req);
      const data = await res.json();

      expect(res.status).toBe(200);
      expect(data).toEqual(mockBoards);
    });
  });

  describe("POST", () => {
    it("should create a new board and return it", async () => {
      const newBoard = {
        id: "b3",
        title: "New Board",
        sessionId: "test-session-id",
      };

      const mockReturning = vi.fn().mockResolvedValue([newBoard]);
      const mockValues = vi.fn().mockReturnValue({ returning: mockReturning });
      vi.mocked(db.insert).mockReturnValue({ values: mockValues } as any);

      const req = new NextRequest("http://localhost/api/boards", {
        method: "POST",
        body: JSON.stringify({ title: "New Board" }),
      });
      const res = await POST(req);
      const data = await res.json();

      expect(res.status).toBe(201);
      expect(data).toEqual(newBoard);
    });

    it("should return 400 if title is missing", async () => {
      const req = new NextRequest("http://localhost/api/boards", {
        method: "POST",
        body: JSON.stringify({}),
      });
      const res = await POST(req);

      expect(res.status).toBe(400);
    });
  });
});
