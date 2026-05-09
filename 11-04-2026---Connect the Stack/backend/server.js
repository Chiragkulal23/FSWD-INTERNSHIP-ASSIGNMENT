import express from "express";
import cors from "cors";

const app = express();
app.use(cors());
app.use(express.json());

// In-memory products
let nextId = 3;
const products = [
  { id: 1, name: "Notebook", price: 50 },
  { id: 2, name: "Pen", price: 10 },
];

app.get("/api", (req, res) => {
  res.json({ message: "Connect the Stack API is running" });
});

app.get("/api/products", (req, res) => {
  res.json(products);
});

app.post("/api/products", (req, res) => {
  const { name, price } = req.body;
  if (!name) return res.status(400).json({ message: "name is required" });

  const product = { id: nextId++, name, price: Number(price) || 0 };
  products.push(product);
  res.status(201).json(product);
});

const PORT = 5000;
app.listen(PORT, () => console.log(`Server running on http://localhost:${PORT}`));

