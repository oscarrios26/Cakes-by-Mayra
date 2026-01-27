import { Router } from "express";
import * as controllers from "../controllers/admin.js";

const router = Router();
router.post("/sign-in", controllers.signIn);
router.post("/error-logs", controllers.createErrorLog);
router.post("/mongodb-error-logs", controllers.createMongoLog);

export default router;
