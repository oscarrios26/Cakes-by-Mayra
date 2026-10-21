import dotenv from 'dotenv';
dotenv.config();
import Admin from "../models/admin.js";
import ErrorLogs from "../models/ErrorLogs.js";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import type { Request, Response } from "express";


export const signIn = async (req: Request, res: Response): Promise<void> => {
  try {
    const { username, password } = req.body;

    if (!username || !password) {
      res.status(400).send("Username and password are required");
      return;
    }

    const user = await Admin.findOne({ username }).select("username password");
    if (!user || !user.password) {
      res.status(401).send("Invalid Credentials");
      return;
    }

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      res.status(401).send("Invalid Credentials");
      return;
    }

    const tokenKey = process.env.TOKEN_KEY;
    if (!tokenKey) {
      throw new Error("TOKEN_KEY is missing from environment variables configuration.");
    }

    const payload = {
      id: user._id.toString(),
      username: user.username,
    };

    const token = jwt.sign(payload, tokenKey, {
      expiresIn: '30d',
    });

    res.status(200).json({ token });

  } catch (error: unknown) {
    console.error("SignIn System Error:", error);
    res.status(500).json({ error: "Internal server error" });
  }
};


export const createErrorLog = async (req: Request, res: Response) => {
  try {
    const errorLog = new ErrorLogs(req.body);
    await errorLog.save();
    res.status(201).json(errorLog);
  } catch (error: unknown) {
    res.status(500).json({ error: (error as Error).message });
  }
};

