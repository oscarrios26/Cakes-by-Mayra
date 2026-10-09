import Admin from "../models/admin.js";
import ErrorLogs from "../models/ErrorLogs.js";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import type { Request, Response } from "express";


export const signIn = async (req: Request, res: Response) => {
  try {
    const { username, password } = req.body;
    const user = await Admin.findOne({ username: username }).select(
      "username password"
    );
    if (!user) {
      res.status(401).send("Invalid Credentials");
      return;
    }
    if (await bcrypt.compare(password, user.password)) {
      const today = new Date();
      const exp = new Date(today);
      exp.setDate(today.getDate() + 30);
      const payload = {
        id: user._id,
        username: user.username,
        exp: Math.floor(exp.getTime() / 1000),
      };
      const token = jwt.sign(payload, process.env.TOKEN_KEY!);
      res.status(201).json({ token });
    } else {
      res.status(401).send("Invalid Credentials");
    }
  } catch (error: unknown) {
    res.status(500).json({ error: (error as Error).message });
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

