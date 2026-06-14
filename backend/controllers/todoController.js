import { db } from "../db/index.js";
import { todos } from "../db/schema.js";
import { eq } from "drizzle-orm";

export const getTodos = async (req, res) => {
  const data = await db.select().from(todos);
  res.json(data);
};

export const addTodo = async (req, res) => {
  const { task } = req.body;

  const newTodo = await db
    .insert(todos)
    .values({ task })
    .returning();

  res.json(newTodo);
};

export const deleteTodo = async (req, res) => {
  const id = Number(req.params.id);

  await db.delete(todos).where(eq(todos.id, id));

  res.json({ message: "Deleted" });
};

export const updateTodo = async (req, res) => {
  const id = Number(req.params.id);
  const { task } = req.body;

  await db
    .update(todos)
    .set({ task })
    .where(eq(todos.id, id));

  res.json({ message: "Updated" });
};

export const toggleTodo = async (req, res) => {
  const id = Number(req.params.id);
  const { completed } = req.body;

  await db
    .update(todos)
    .set({ completed })
    .where(eq(todos.id, id));

  res.json({ message: "Status Updated" });
};