import * as TaskModel from "../models/taskModel.js";

export function getTasks(req, res) {
  res.json(TaskModel.getAll());
}

export function getTaskById(req, res) {
  const id = Number(req.params.id);
  const task = TaskModel.getById(id);
  if (!task) return res.status(404).json({ message: "Task not found" });
  res.json(task);
}

export function createTask(req, res) {
  const { title, done } = req.body;
  if (!title) return res.status(400).json({ message: "title is required" });

  const task = TaskModel.create({ title, done: Boolean(done) });
  res.status(201).json(task);
}

export function updateTask(req, res) {
  const id = Number(req.params.id);
  const task = TaskModel.update(id, req.body);
  if (!task) return res.status(404).json({ message: "Task not found" });
  res.json(task);
}

export function deleteTask(req, res) {
  const id = Number(req.params.id);
  const removed = TaskModel.remove(id);
  if (!removed) return res.status(404).json({ message: "Task not found" });
  res.json({ message: "Task deleted", removed });
}

