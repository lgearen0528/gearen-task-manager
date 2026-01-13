"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

type Board = {
  id: string;
  title: string;
  createdAt: string;
};

export default function BoardList({
  initialBoards,
}: {
  initialBoards: Board[];
}) {
  const [boards, setBoards] = useState<Board[]>(initialBoards);
  const [newBoardTitle, setNewBoardTitle] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const router = useRouter();

  const handleCreateBoard = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newBoardTitle.trim()) return;

    setIsLoading(true);
    try {
      const res = await fetch("/api/boards", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ title: newBoardTitle }),
      });

      if (!res.ok) {
        console.error("Failed to create board");
        return;
      }

      const newBoard = await res.json();
      setBoards((prev) => [newBoard, ...prev]);
      setNewBoardTitle("");
      router.refresh(); // Refresh server components if needed
    } catch (error) {
      console.error("Error creating board:", error);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="w-full max-w-md mx-auto p-4">
      <h2 className="text-2xl font-bold mb-4">My Boards</h2>

      <form onSubmit={handleCreateBoard} className="mb-8 flex gap-2">
        <input
          type="text"
          value={newBoardTitle}
          onChange={(e) => setNewBoardTitle(e.target.value)}
          placeholder="New Board Title"
          className="flex-1 p-2 border rounded border-gray-300 dark:border-gray-700 dark:bg-zinc-800"
          disabled={isLoading}
        />
        <button
          type="submit"
          disabled={isLoading || !newBoardTitle.trim()}
          className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 disabled:opacity-50"
        >
          {isLoading ? "Creating..." : "Create"}
        </button>
      </form>

      {boards.length === 0 ? (
        <p className="text-gray-500 text-center">
          No boards yet. Create one to get started!
        </p>
      ) : (
        <ul className="space-y-2">
          {boards.map((board) => (
            <li
              key={board.id}
              className="p-4 border rounded shadow-sm hover:shadow-md transition-shadow bg-white dark:bg-zinc-900 border-gray-200 dark:border-gray-800"
            >
              <h3 className="font-semibold">{board.title}</h3>
              <p className="text-xs text-gray-500">
                Created {new Date(board.createdAt).toLocaleDateString()}
              </p>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
