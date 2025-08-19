import { nanoid } from "nanoid";
import { readDb, writeDb } from "../utils/db.js";
import { validateTaskInput } from "../utils/validator.js";

export async function list(req, res) {
  const db = await readDb();
  const { status, q } = req.query;
  let tasks = db.tasks;

  if (status) tasks = tasks.filter(t => t.status === status);
  if (q) {
    const term = q.toLowerCase();
    tasks = tasks.filter(t =>
      t.title.toLowerCase().includes(term) ||
      (t.notes || "").toLowerCase().includes(term)
    );
  }
  res.json({ tasks });
}

export async function create(req, res) {
  const { ok, errors } = validateTaskInput(req.body, ["title"]);
  if (!ok) return res.status(400).json({ errors });

  const db = await readDb();
  const now = new Date().toISOString();
  const task = {
    id: nanoid(10),
    title: req.body.title.trim(),
    notes: (req.body.notes || "").trim(),
    status: "open",
    createdAt: now,
    updatedAt: now
  };
  db.tasks.push(task);
  await writeDb(db);
  res.status(201).json({ task });
}

export async function getOne(req, res) {
  const db = await readDb();
  const task = db.tasks.find(t => t.id === req.params.id);
  if (!task) return res.status(404).json({ error: "Task not found" });
  res.json({ task });
}

export async function update(req, res) {
  const allowed = ["title", "notes", "status"];
  const body = Object.fromEntries(Object.entries(req.body).filter(([k]) => allowed.includes(k)));
  const { ok, errors } = validateTaskInput(body);
  if (!ok) return res.status(400).json({ errors });

  const db = await readDb();
  const idx = db.tasks.findIndex(t => t.id === req.params.id);
  if (idx === -1) return res.status(404).json({ error: "Task not found" });

  const now = new Date().toISOString();
  db.tasks[idx] = { ...db.tasks[idx], ...body, updatedAt: now };
  await writeDb(db);
  res.json({ task: db.tasks[idx] });
}

export async function remove(req, res) {
  const db = await readDb();
  const idx = db.tasks.findIndex(t => t.id === req.params.id);
  if (idx === -1) return res.status(404).json({ error: "Task not found" });

  const [deleted] = db.tasks.splice(idx, 1);
  await writeDb(db);
  res.json({ task: deleted });
}
