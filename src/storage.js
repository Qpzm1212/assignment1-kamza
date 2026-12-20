import fs from "node:fs/promises";
import path from "node:path";

const DATA_DIR = path.resolve("data");
const DATA_FILE = path.join(DATA_DIR, "contacts.json");

export async function readAll() {
  try {
    const content = await fs.readFile(DATA_FILE, "utf-8");
    return JSON.parse(content.replace(/^\uFEFF/, ""));
  } catch (err) {
    if (err.code === "ENOENT") {
      await fs.mkdir(DATA_DIR, { recursive: true });
      await fs.writeFile(DATA_FILE, "[]", "utf-8");
      return [];
    }
    throw err;
  }
}

export async function writeAll(records) {
  await fs.mkdir(DATA_DIR, { recursive: true });
  await fs.writeFile(DATA_FILE, JSON.stringify(records, null, 2), "utf-8");
}
