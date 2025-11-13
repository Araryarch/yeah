// TODO: tulis operasi CRUD disini

import { db } from "../config/database";

export interface Todo {
  id: number;
  deskripsi: string;
}

export const getAllTodos = async (): Promise<Todo[]> => {
  return db.all("SELECT * FROM todolist");
};

export const createTodoItem = async (deskripsi: string) => {
  const result = await db.run("INSERT INTO todolist (deskripsi) VALUES (?)", [
    deskripsi,
  ]);
  return { id: result.lastID, deskripsi };
};

export const deleteTodoItem = async (id: string) => {
  const result = await db.run("DELETE FROM todolist WHERE id = ?", [
    Number(id),
  ]);
  return result.changes;
};
