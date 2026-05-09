import express from "express";
import cors from "cors";
import bcrypt from "bcryptjs";
import { requireAuth, requireRole, signToken } from "./auth.js";

const app = express();
app.use(cors());
app.use(express.json());

// In-memory users (resets when server restarts)
// user shape: { id, email, passwordHash, role }
let nextId = 2;
const users = [];

async function seedAdmin() {
  const email = "admin@example.com";
  const passwordHash = await bcrypt.hash("admin123", 10);
  users.push({ id: 1, email, passwordHash, role: "admin" });
}

await seedAdmin();

app.get("/api", (req, res) => {
  res.json({ message: "Role Guard API is running" });
});

app.post("/api/auth/signup", async (req, res) => {
  const { email, password } = req.body;
  if (!email || !password) {
    return res.status(400).json({ message: "email and password are required" });
  }

  const exists = users.some((u) => u.email === email);
  if (exists) return res.status(409).json({ message: "Email already exists" });

  const passwordHash = await bcrypt.hash(password, 10);
  const user = { id: nextId++, email, passwordHash, role: "user" };
  users.push(user);
  res.status(201).json({ id: user.id, email: user.email, role: user.role });
});

app.post("/api/auth/login", async (req, res) => {
  const { email, password } = req.body;
  if (!email || !password) {
    return res.status(400).json({ message: "email and password are required" });
  }

  const user = users.find((u) => u.email === email);
  if (!user) return res.status(401).json({ message: "Invalid credentials" });

  const ok = await bcrypt.compare(password, user.passwordHash);
  if (!ok) return res.status(401).json({ message: "Invalid credentials" });

  const token = signToken({ id: user.id, email: user.email, role: user.role });
  res.json({ token });
});

app.get("/api/user/hello", requireAuth, (req, res) => {
  res.json({ message: `Hello ${req.user.email}`, role: req.user.role });
});

app.get("/api/admin/secret", requireAuth, requireRole("admin"), (req, res) => {
  res.json({ secret: "Only admins can see this", user: req.user });
});

const PORT = 5000;
app.listen(PORT, () => console.log(`Server running on http://localhost:${PORT}`));

