import express from "express";

import {
  getTodos,
  addTodo,
  deleteTodo,
  updateTodo,
  toggleTodo,
} from "../controllers/todoController.js";

const router = express.Router();

router.get("/", getTodos);
router.post("/", addTodo);
router.put("/:id", updateTodo);
router.patch("/:id", toggleTodo);
router.delete("/:id", deleteTodo);

export default router;