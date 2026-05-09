import { Router } from "express";

export const booksRouter = Router();

// In-memory data (resets when server restarts)
let nextId = 3;
const books = [
  { id: 1, title: "Clean Code", year: 2008 },
  { id: 2, title: "The Pragmatic Programmer", year: 1999 },
];

booksRouter.get("/", (req, res) => {
  res.json(books);
});

booksRouter.get("/:id", (req, res) => {
  const id = Number(req.params.id);
  const book = books.find((b) => b.id === id);
  if (!book) return res.status(404).json({ message: "Book not found" });
  res.json(book);
});

booksRouter.post("/", (req, res) => {
  const { title, year } = req.body;
  if (!title) return res.status(400).json({ message: "title is required" });

  const book = { id: nextId++, title, year: Number(year) || null };
  books.push(book);
  res.status(201).json(book);
});

booksRouter.put("/:id", (req, res) => {
  const id = Number(req.params.id);
  const book = books.find((b) => b.id === id);
  if (!book) return res.status(404).json({ message: "Book not found" });

  const { title, year } = req.body;
  if (title !== undefined) book.title = title;
  if (year !== undefined) book.year = Number(year) || null;

  res.json(book);
});

booksRouter.delete("/:id", (req, res) => {
  const id = Number(req.params.id);
  const index = books.findIndex((b) => b.id === id);
  if (index === -1) return res.status(404).json({ message: "Book not found" });

  const removed = books.splice(index, 1)[0];
  res.json({ message: "Book deleted", removed });
});

