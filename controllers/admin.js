import Admin from "../models/admin.js";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import { SALT_ROUNDS, TOKEN_KEY } from "../config.js";

export const signUp = async (req, res) => {
	try {
		const { username, password } = req.body;
		const password_digest = await bcrypt.hash(password, SALT_ROUNDS);
		const user = new Admin({
			username,
			password_digest,
		});

		await user.save();

		const payload = {
			id: user._id,
			username: user.username,
			exp: parseInt(exp.getTime() / 1000),
		};

		const token = jwt.sign(payload, TOKEN_KEY);
		res.status(201).json({ token });
	} catch (error) {
		res.status(400).json({ error: error.message });
	}
};

export const signIn = async (req, res) => {
	try {
		const { username, password } = req.body;
		const user = await Admin.findOne({ username: username }).select(
			"username password_digest"
		);
		if (await bcrypt.compare(password, user.password_digest)) {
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
