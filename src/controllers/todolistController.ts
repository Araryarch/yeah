// TODO: Tulis logic untuk setiap endpoint disini

import { Request, Response } from "express";
import {
  getAllTodos,
  createTodoItem,
  deleteTodoItem,
} from "../models/todolistModel";
import { errorResponse, successResponse } from "../utils/response";

export const getTodos = async (_req: Request, res: Response) => {
  try {
    const todos = await getAllTodos();
    res
      .status(200)
      .json(successResponse(todos, "Daftar todo berhasil diambil"));
  } catch (error) {
    res.status(500).json(errorResponse((error as Error).message));
  }
};

export const createTodo = async (req: Request, res: Response) => {
  const { deskripsi } = req.body;
  if (!deskripsi) {
    return res.status(400).json(errorResponse("deskripsi wajib diisi", 400));
  }

  try {
    const todo = await createTodoItem(deskripsi);
    res.status(201).json(successResponse(todo, "Todo berhasil dibuat"));
  } catch (error) {
    res.status(500).json(errorResponse((error as Error).message));
  }
};

export const deleteTodo = async (req: Request, res: Response) => {
  const { id } = req.params;
  try {
    const changes = await deleteTodoItem(id);
    if (changes === 0) {
      return res.status(404).json(errorResponse("Todo tidak ditemukan", 404));
    }
    res.json(successResponse(null, `Todo dengan id ${id} berhasil dihapus`));
  } catch (error) {
    res.status(500).json(errorResponse((error as Error).message));
  }
};
