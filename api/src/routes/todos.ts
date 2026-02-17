import { Router } from "express";
import { prisma } from "../db.js";
import { TodoStatus } from "@prisma/client";

const router = Router();

router.get("/", async (_req, res) => {
  try {
    const todos = await prisma.todo.findMany({
      orderBy: { createdAt: "desc" },
    });
    res.json(todos);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Failed to fetch todos" });
  }
});

router.post("/", async (req, res) => {
  try {
    const { title, description, status } = req.body;
    if (!title || typeof title !== "string" || title.trim().length === 0) {
      return res.status(400).json({ error: "Title is required" });
    }
    const validStatuses: TodoStatus[] = ["todo", "in_progress", "done"];
    const todoStatus: TodoStatus = validStatuses.includes(status) ? status : "todo";
    const todo = await prisma.todo.create({
      data: {
        title: title.trim(),
        description: typeof description === "string" ? description.trim() || null : null,
        status: todoStatus,
      },
    });
    res.status(201).json(todo);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Failed to create todo" });
  }
});

router.patch("/:id", async (req, res) => {
  try {
    const { id } = req.params;
    const { title, description, status } = req.body;
    const updates: { title?: string; description?: string | null; status?: TodoStatus } = {};
    if (typeof title === "string" && title.trim().length > 0) {
      updates.title = title.trim();
    }
    if (description !== undefined) {
      updates.description = typeof description === "string" ? (description.trim() || null) : null;
    }
    const validStatuses: TodoStatus[] = ["todo", "in_progress", "done"];
    if (validStatuses.includes(status)) {
      updates.status = status;
    }
    const todo = await prisma.todo.update({
      where: { id },
      data: updates,
    });
    res.json(todo);
  } catch (err: unknown) {
    console.error(err);
    if (err && typeof err === "object" && "code" in err && err.code === "P2025") {
      return res.status(404).json({ error: "Todo not found" });
    }
    res.status(500).json({ error: "Failed to update todo" });
  }
});

router.delete("/:id", async (req, res) => {
  try {
    const { id } = req.params;
    await prisma.todo.delete({
      where: { id },
    });
    res.status(204).send();
  } catch (err: unknown) {
    console.error(err);
    if (err && typeof err === "object" && "code" in err && err.code === "P2025") {
      return res.status(404).json({ error: "Todo not found" });
    }
    res.status(500).json({ error: "Failed to delete todo" });
  }
});

export default router;
