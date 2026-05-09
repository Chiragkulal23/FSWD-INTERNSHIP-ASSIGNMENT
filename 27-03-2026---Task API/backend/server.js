import express from "express";
import cors from "cors";

const app = express();
app.use(cors());
app.use(express.json());

// In-memory tasks (resets when server restarts)
let nextId = 3;
const tasks = [
  { id: 1, title: "Setup project", done: true },
  { id: 2, title: "Build CRUD API", done: false },
];

app.get("/api", (req, res) => {
  res.json({ message: "Task API is running" });
});

app.get("/api/tasks", (req, res) => {
  res.json(tasks);
});

app.get("/api/tasks/:id", (req, res) => {
  const id = Number(req.params.id);
  const task = tasks.find((t) => t.id === id);
  if (!task) return res.status(404).json({ message: "Task not found" });
  res.json(task);
});

app.post("/api/tasks", (req, res) => {
  const { title, done } = req.body;
  if (!title) return res.status(400).json({ message: "title is required" });

  const task = { id: nextId++, title, done: Boolean(done) };
  tasks.push(task);
  res.status(201).json(task);
});

app.put("/api/tasks/:id", (req, res) => {
  const id = Number(req.params.id);
  const task = tasks.find((t) => t.id === id);
  if (!task) return res.status(404).json({ message: "Task not found" });

  const { title, done } = req.body;
  if (title !== undefined) task.title = title;
  if (done !== undefined) task.done = Boolean(done);

  res.json(task);
});

app.delete("/api/tasks/:id", (req, res) => {
  const id = Number(req.params.id);
  const index = tasks.findIndex((t) => t.id === id);
  if (index === -1) return res.status(404).json({ message: "Task not found" });

  const removed = tasks.splice(index, 1)[0];
  res.json({ message: "Task deleted", removed });
});

const PORT = 5000;
app.listen(PORT, () => console.log(`Server running on http://localhost:${PORT}`));

