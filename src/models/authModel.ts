import { getDb } from "../config/database";

export interface User {
  id: number;
  email: string;
  password: string;
  created_at: string;
}

export const findUserByEmail = async (
  email: string
): Promise<User | undefined> => {
  const db = getDb();
  const user = await db.get<User>(`SELECT * FROM users WHERE email = ?`, [
    email,
  ]);

  return user;
};

export const findUserById = async (id: number): Promise<User | undefined> => {
  const db = getDb();
  const user = await db.get<User>(`SELECT * FROM users WHERE id = ?`, [id]);
  return user;
};

export const createUser = async (
  email: string,
  password: string
): Promise<User> => {
  const db = getDb();

  await db.run(`INSERT INTO users (email, password) VALUES (?, ?)`, [
    email,
    password,
  ]);

  const user = await db.get<User>(`SELECT * FROM users WHERE email = ?`, [
    email,
  ]);

  if (!user) {
    throw new Error("Gagal membuat user");
  }

  return user;
};
