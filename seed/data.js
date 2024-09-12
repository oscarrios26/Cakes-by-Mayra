import db from "../db/connection.js";
import Admin from "../models/admin.js";
import bcrypt from "bcrypt";
import Admin from "../models/admin.js";
import { SALT_ROUNDS } from "../config.js";

const insertData = async () => {
	await db.dropDatabase();
	try {
		const username = process.env.username;
		const password = process.env.password;
		const password_digest = await bcrypt.hash(password, SALT_ROUNDS);
		const user = new Admin({
			username,
			password_digest,
		});

		await user.save();
		res.status(201);
	} catch (error) {
		res.status(400).json({ error: error.message });
	}
	db.close();
};

insertData();
