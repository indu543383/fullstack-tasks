import express from "express";
import cors from "cors";
import morgan from "morgan";
import dotenv from "dotenv";
import tasksRouter from "./routes/tasks.js";
import { ensureDb } from "./utils/db.js";

dotenv.config();
const app = express();

ensureDb(); // make sure db.json exists

const PORT = process.env.PORT || 4000;
const CORS_ORIGIN = process.env.CORS_ORIGIN || "http://localhost:5173";

app.use(cors({ origin: CORS_ORIGIN }));
app.use(express.json());
app.use(morgan("dev"));

app.get("/api/health", (req, res) => {
  res.json({ ok: true, message: "API is healthy" });
});

app.use("/api/tasks", tasksRouter);

app.use((req, res) => {
  res.status(404).json({ error: "Not found" });
});

app.use((err, req, res, next) => {
  console.error(err);
  res.status(500).json({ error: "Server error" });
});

app.listen(PORT, () => {
  console.log(`Server listening on http://localhost:${PORT}`);
});
