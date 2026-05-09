import express from "express";
import cors from "cors";
import { booksRouter } from "./routes/books.js";
import { authorsRouter } from "./routes/authors.js";

const app = express();

app.use(cors());
app.use(express.json());

app.get("/api", (req, res) => {
  res.json({ message: "Route Master API is running" });
});

app.use("/api/books", booksRouter);
app.use("/api/authors", authorsRouter);

const PORT = 5000;
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});

