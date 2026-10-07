import { Router } from "express";
import clientRoutes from "./clients.js";
import adminRoutes from "./admin.js";

const router = Router();

router.get("/", (req, res) => res.send("This is the api root!"));

router.use("/", clientRoutes);
router.use("/", adminRoutes);

export default router;
