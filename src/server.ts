import express from "express";
import db from "./db/connection.js";
import routes from "./routes/index.js";
import logger from "morgan";
import cors from "cors";

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());
app.use(cors({
	origin: ['https://mayras-admin.netlify.app', 'http://localhost:3001', "http://localhost:5173", 'https://netlify.app'],
	methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
	allowedHeaders: ['Content-Type', 'Authorization']
}));
app.use(logger("dev"));
app.use("/api", routes);

db.on("connected", () => {
	app.listen(PORT);
});
