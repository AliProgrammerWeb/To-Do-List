// db.ts
import { openDB } from "idb";

const DB_NAME = "todo-db";
const STORE_NAME = "tasks";

export const dbPromise = openDB(DB_NAME, 1, {
  upgrade(db) {
    if (!db.objectStoreNames.contains(STORE_NAME)) {
      db.createObjectStore(STORE_NAME, { keyPath: "id" });
    }
  },
});

export async function saveTask(task: {
  id: number;
  title: string;
  description?: string | undefined;
  dueDate?: string | null;
  completed: boolean;
}) {
  const db = await dbPromise;
  await db.put(STORE_NAME, task);
}

export async function getAllTasks() {
  const db = await dbPromise;
  return db.getAll(STORE_NAME);
}

export async function deleteTask(id: number) {
  const db = await dbPromise;
  await db.delete(STORE_NAME, id);
}
