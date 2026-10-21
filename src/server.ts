import express from "express";
import db from "./db/connection.js";
import routes from "./routes/index.js";
import logger from "morgan";
import cors from "cors";

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());
app.use(cors({
	origin: ['https://mayras-admin.netlify.app', 'https://www.cakesbymayraa.com', 'https://cakes-by-mayra-3da61922f9d1.herokuapp.com', 'https://cakes-by-mayra-74bc11bbbc35.herokuapp.com'],
	methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
	allowedHeaders: ['Content-Type', 'Authorization']
}));
app.use(logger("dev"));
app.use("/api", routes);

db.on("connected", () => {
	app.listen(PORT);
});
