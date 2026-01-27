import Admin from "../models/admin.js";
import Mongodb from "../models/Mongodb.js";
import ErrorLogs from "../models/ErrorLogs.js";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import axios from "axios";
import { TOKEN_KEY } from "../config.js";

const today = new Date();
const exp = new Date(today);
exp.setDate(today.getDate() + 30);

export const signIn = async (req, res) => {
  try {
    const { username, password } = req.body;
    const user = await Admin.findOne({ username: username }).select(
      "username password"
    );
    if (await bcrypt.compare(password, user.password)) {
      const payload = {
        id: user._id,
        username: user.username,
        exp: parseInt(exp.getTime() / 1000),
      };

      const token = jwt.sign(payload, TOKEN_KEY);
      res.status(201).json({ token });
    } else {
      res.status(401).send("Invalid Credentials");
    }
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

export const createErrorLog = async (req, res) => {
  try {
    const errorLog = new ErrorLogs(req.body);
    await errorLog.save();
    res.status(201).json(errorLog);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

export const createMongoLog = async (req, res) => {
  try {
    const mongoLog = new Mongodb(req.body);
    await mongoLog.save();
    res.status(201).json(mongoLog);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

export const mongodbErrorLog = async (message) => {
  try {
    const response = await axios.post('/mongodb-error-logs/', message);
    return response.data;
  } catch (error) {
    throw error;
  }
};
