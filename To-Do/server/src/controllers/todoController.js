import mongoose from "mongoose";
import Todo from "../models/Todo.js";

export async function getTodos(req, res, next) {
  try {
    const filter = {};
    if (req.query.status === "active") filter.completed = false;
    if (req.query.status === "completed") filter.completed = true;
    if (req.query.search) {
      filter.$or = [
        { title: { $regex: req.query.search, $options: "i" } },
        { description: { $regex: req.query.search, $options: "i" } }
      ];
    }
    const todos = await Todo.find(filter).sort({ createdAt: -1 });
    res.json({ success: true, count: todos.length, data: todos });
  } catch (error) {
    next(error);
  }
}

export async function getTodo(req, res, next) {
  try {
    if (!mongoose.isValidObjectId(req.params.id)) {
      return res.status(400).json({ success: false, message: "Invalid todo ID" });
    }
    const todo = await Todo.findById(req.params.id);
    if (!todo) return res.status(404).json({ success: false, message: "Todo not found" });
    res.json({ success: true, data: todo });
  } catch (error) {
    next(error);
  }
}

export async function createTodo(req, res, next) {
  try {
    const { title, description, priority, dueDate } = req.body;
    if (!title || !title.trim()) {
      return res.status(400).json({ success: false, message: "Title is required" });
    }
    const todo = await Todo.create({ title, description, priority, dueDate: dueDate || null });
    res.status(201).json({ success: true, data: todo });
  } catch (error) {
    next(error);
  }
}

export async function updateTodo(req, res, next) {
  try {
    if (!mongoose.isValidObjectId(req.params.id)) {
      return res.status(400).json({ success: false, message: "Invalid todo ID" });
    }
    const allowed = ["title", "description", "completed", "priority", "dueDate"];
    const updates = Object.fromEntries(
      Object.entries(req.body).filter(([key]) => allowed.includes(key))
    );
    if (updates.title !== undefined && !String(updates.title).trim()) {
      return res.status(400).json({ success: false, message: "Title cannot be empty" });
    }
    if (updates.dueDate === "") updates.dueDate = null;
    const todo = await Todo.findByIdAndUpdate(req.params.id, updates, {
      new: true,
      runValidators: true
    });
    if (!todo) return res.status(404).json({ success: false, message: "Todo not found" });
    res.json({ success: true, data: todo });
  } catch (error) {
    next(error);
  }
}

export async function deleteTodo(req, res, next) {
  try {
    if (!mongoose.isValidObjectId(req.params.id)) {
      return res.status(400).json({ success: false, message: "Invalid todo ID" });
    }
    const todo = await Todo.findByIdAndDelete(req.params.id);
    if (!todo) return res.status(404).json({ success: false, message: "Todo not found" });
    res.json({ success: true, message: "Todo deleted" });
  } catch (error) {
    next(error);
  }
}
