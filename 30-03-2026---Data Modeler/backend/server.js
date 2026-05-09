import express from "express";
import cors from "cors";
import { connectDb } from "./db.js";

const app = express();
app.use(cors());
app.use(express.json());

// Try to connect, but don't crash if MONGODB_URI is missing.
await connectDb().catch((err) => {
  console.log("MongoDB connection error:", err.message);
});

app.get("/api", (req, res) => {
  res.json({ message: "Data Modeler API is running" });
});

app.get("/api/schema", (req, res) => {
  // We return a plain explanation of the Mongoose model fields.
  res.json({
    model: "BlogPost",
    fields: {
      title: "String (required)",
      content: "String (required)",
      authorName: "String (required)",
      tags: "Array of strings (default: [])",
      isPublished: "Boolean (default: false)",
      createdAt: "Auto (timestamps)",
      updatedAt: "Auto (timestamps)",
    },
    example: {
      title: "My first blog",
      content: "This is my post content...",
      authorName: "Akshay",
      tags: ["mongodb", "mongoose"],
      isPublished: false,
    },
    note: "Set MONGODB_URI if you want to connect MongoDB.",
  });
});

const PORT = 5000;
app.listen(PORT, () => console.log(`Server running on http://localhost:${PORT}`));

