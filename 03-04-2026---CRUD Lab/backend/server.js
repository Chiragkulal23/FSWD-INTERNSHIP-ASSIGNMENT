import express from "express";
import cors from "cors";
import { connectDb } from "./db.js";
import { Note } from "./models/Note.js";

const app = express();
app.use(cors());
app.use(express.json());

const dbStatus = await connectDb().catch((err) => {
  console.log("MongoDB connection error:", err.message);
  return { connected: false, message: err.message };
});

function requireMongo(req, res, next) {
  if (!dbStatus?.connected) {
    return res.status(400).json({
      message: "MongoDB not connected. Set MONGODB_URI to enable CRUD.",
    });
  }
  next();
}

app.get("/api", (req, res) => {
  res.json({ message: "CRUD Lab API is running" });
});

// CRUD routes
app.get("/api/notes", requireMongo, async (req, res) => {
  const notes = await Note.find().sort({ createdAt: -1 });
  res.json(notes);
});

app.post("/api/notes", requireMongo, async (req, res) => {
  const { text } = req.body;
  if (!text) return res.status(400).json({ message: "text is required" });

  const note = await Note.create({ text });
  res.status(201).json(note);
});

app.put("/api/notes/:id", requireMongo, async (req, res) => {
  const { text } = req.body;
  const updated = await Note.findByIdAndUpdate(
    req.params.id,
    { text },
    { new: true, runValidators: true }
  );
  if (!updated) return res.status(404).json({ message: "Note not found" });
  res.json(updated);
});

app.delete("/api/notes/:id", requireMongo, async (req, res) => {
  const removed = await Note.findByIdAndDelete(req.params.id);
  if (!removed) return res.status(404).json({ message: "Note not found" });
  res.json({ message: "Note deleted", removed });
});

const PORT = 5000;
app.listen(PORT, () => console.log(`Server running on http://localhost:${PORT}`));

