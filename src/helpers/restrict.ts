import type { Request, Response, NextFunction } from "express";
import jwt from "jsonwebtoken";

const restrict = (req: Request, res: Response, next: NextFunction) => {
	try {
		const authHeader = req.headers.authorization;
		if (!authHeader) {
			res.status(403).send("Unauthorized");
			return;
		}
		const token = authHeader.split(" ")[1];
		if (token) {
			if (jwt.verify(token, process.env.TOKEN_KEY!)) {
				next();
			}
		}
	} catch (error) {
		res.status(403).send("Unauthorized");
	}
};

export default restrict;
