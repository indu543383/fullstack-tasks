import fs from "fs/promises";
import path from "path";
const DB_PATH = path.join(process.cwd(), "db.json");

export async function ensureDb() {
  try {
    await fs.access(DB_PATH);
  } catch {
    const seed = { tasks: [
      { id: "seed1", title: "Welcome to the app 🎉", notes: "Edit or delete me!", status: "open", createdAt: new Date().toISOString(), updatedAt: new Date().toISOString() }
    ]};
    await fs.writeFile(DB_PATH, JSON.stringify(seed, null, 2));
  }
}

export async function readDb() {
  const raw = await fs.readFile(DB_PATH, "utf-8");
  return JSON.parse(raw);
}

export async function writeDb(data) {
  await fs.writeFile(DB_PATH, JSON.stringify(data, null, 2));
}
