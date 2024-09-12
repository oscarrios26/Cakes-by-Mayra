import { Router } from "express";
import * as controllers from "../controllers/clients.js";
import * as controllers from "../controllers/admin.js";

const router = Router();
router.post("/sign-up", controllers.signUp);
router.post("/sign-up", controllers.signIn);

router.post("/cake-clients", controllers.createCakeClient);
router.get("/cake-clients", controllers.getCakeClients);
router.get("/cake-clients/:id", controllers.getCakeClient);
router.put("/cake-clients/:id", controllers.updateCakeClient);
router.delete("/cake-clients/:id", controllers.deleteCakeClient);

router.post("/cookie-clients", controllers.createCookieClient);
router.get("/cookie-clients", controllers.getCookieClients);
router.get("/cookie-clients/:id", controllers.getCookieClient);
router.put("/cookie-clients/:id", controllers.updateCookieClient);
router.delete("/cookie-clients/:id", controllers.deleteCookieClient);

export default router;
