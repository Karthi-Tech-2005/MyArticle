import { Router } from "express";
import {
  getTodos, getTodo, createTodo, updateTodo, deleteTodo
} from "../controllers/todoController.js";

const router = Router();
router.route("/").get(getTodos).post(createTodo);
router.route("/:id").get(getTodo).patch(updateTodo).delete(deleteTodo);

export default router;
