import { Router } from "express";
import * as controllers from "../controllers/admin.js";

const router = Router();
router.post("/sign-in", controllers.signIn);

export default router;
