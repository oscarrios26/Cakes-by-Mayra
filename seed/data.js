import Admin from "../models/admin.js";
import bcrypt from "bcrypt";
import { SALT_ROUNDS } from "../config.js";

const signUp = async () => {
	try {
		const username = process.env.username;
		const password = process.env.password;
		const password_digest = await bcrypt.hash(password, +SALT_ROUNDS);
		Admin.createCollection({
			username,
			password: password_digest,
		});
		console.log(password_digest);
	} catch (error) {
		throw error;
	}
};

signUp();
