
import { SQLiteDatabase } from "expo-sqlite";
import { safeExec, safeRun, safeSelect, safeSelectOne, safeSelectAll } from "../utils";

export async function create(
  db: SQLiteDatabase,
  name: string,
  notes: string
) {
  const result = await safeRun(db,
    "INSERT INTO chores (name, notes) VALUES (?, ?)",
    [name, notes]
  );

  return result.lastInsertRowId;
}

export async function readAll(db: SQLiteDatabase) {
  return await safeSelectAll(db, "SELECT * FROM chores ORDER BY id ASC");
}

export async function getById(
  db: SQLiteDatabase,
  id: number
) {
  return await safeSelectOne<{
    id: number;
    name: string;
    notes: string;
  }>(db, "SELECT * FROM chores WHERE id = ?", [id]);
}

export async function getByName(
  db: SQLiteDatabase,
  name: string
) {
  return await safeSelectOne<{
    id: number;
    name: string;
    notes: string;
  }>(db, "SELECT * FROM chores WHERE name = ?", [name]);
}

export async function update(
  db: SQLiteDatabase,
  id: number,
  name: string,
  notes: string
) {
  const result = await safeRun(
    db,
    `UPDATE chores
       SET name = ?, notes = ?
       WHERE id = ?`,
    [name, notes, id]
  );

  return result.changes; // number of rows updated
}

export async function destroy(db: SQLiteDatabase, id: number) {
  const result = await safeRun(
    db,
    "DELETE FROM chores WHERE id = ?",
    [id]
  );

  return result.changes; // rows deleted
}

export async function exists(db: SQLiteDatabase, id: number) {
  const row = await safeSelectOne<{ count: number }>(
    db,
    "SELECT COUNT(*) as count FROM chores WHERE id = ?",
    [id]
  );

  return row?.count === 1;
}

