import { Router } from "express";

export const authorsRouter = Router();

let nextId = 3;
const authors = [
  { id: 1, name: "Robert C. Martin" },
  { id: 2, name: "Andrew Hunt" },
];

authorsRouter.get("/", (req, res) => {
  res.json(authors);
});

authorsRouter.get("/:id", (req, res) => {
  const id = Number(req.params.id);
  const author = authors.find((a) => a.id === id);
  if (!author) return res.status(404).json({ message: "Author not found" });
  res.json(author);
});

authorsRouter.post("/", (req, res) => {
  const { name } = req.body;
  if (!name) return res.status(400).json({ message: "name is required" });

  const author = { id: nextId++, name };
  authors.push(author);
  res.status(201).json(author);
});

authorsRouter.put("/:id", (req, res) => {
  const id = Number(req.params.id);
  const author = authors.find((a) => a.id === id);
  if (!author) return res.status(404).json({ message: "Author not found" });

  const { name } = req.body;
  if (name !== undefined) author.name = name;

  res.json(author);
});

authorsRouter.delete("/:id", (req, res) => {
  const id = Number(req.params.id);
  const index = authors.findIndex((a) => a.id === id);
  if (index === -1) return res.status(404).json({ message: "Author not found" });

  const removed = authors.splice(index, 1)[0];
  res.json({ message: "Author deleted", removed });
});

