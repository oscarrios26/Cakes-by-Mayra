import { Router } from "express";
import clientRoutes from "./clients.js";

const router = Router();

router.get("/", (req, res) => res.send("This is the api root!"));

router.use("/", clientRoutes);

export default router;
