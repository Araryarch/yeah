import { Request, Response, RequestHandler } from "express";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import { findUserByEmail, createUser, findUserById } from "../models/authModel";
import { successResponse, errorResponse } from "../utils/response";

const JWT_SECRET = process.env.JWT_SECRET || "hidupjokowi";

export interface AuthRequest extends Request {
  user: {
    id: number;
    email: string;
  };
}

export const register = async (req: Request, res: Response) => {
  const { email, password } = req.body as {
    email?: string;
    password?: string;
  };

  if (!email || !password) {
    return res
      .status(400)
      .json(errorResponse("email dan password wajib diisi", 400));
  }

  try {
    const existing = await findUserByEmail(email);
    if (existing) {
      return res.status(400).json(errorResponse("Email sudah terdaftar", 400));
    }

    const hashed = await bcrypt.hash(password, 10);

    const user = await createUser(email, hashed);

    res.status(201).json(successResponse(user, "Akun berhasil dibuat"));
  } catch (err) {
    res.status(500).json(errorResponse((err as Error).message));
  }
};

export const login = async (req: Request, res: Response) => {
  const { email, password } = req.body as {
    email?: string;
    password?: string;
  };

  if (!email || !password) {
    return res
      .status(400)
      .json(errorResponse("email dan password wajib diisi", 400));
  }

  try {
    const user = await findUserByEmail(email);
    if (!user) {
      return res.status(404).json(errorResponse("User tidak ditemukan", 404));
    }

    const match = await bcrypt.compare(password, user.password);
    if (!match) {
      return res.status(401).json(errorResponse("Password salah", 401));
    }

    const token = jwt.sign({ id: user.id, email: user.email }, JWT_SECRET, {
      expiresIn: "7d",
    });

    res.json(successResponse({ token, user }, "Login berhasil"));
  } catch (err) {
    res.status(500).json(errorResponse((err as Error).message));
  }
};

export const getProfile: RequestHandler = async (req, res) => {
  const userId = (req as any).user.id;

  const user = await findUserById(userId);

  if (!user) {
    return res.status(404).json(errorResponse("User tidak ditemukan", 404));
  }

  const { password, ...safeUser } = user;

  res.json(successResponse(safeUser, "Profil berhasil diambil"));
};
