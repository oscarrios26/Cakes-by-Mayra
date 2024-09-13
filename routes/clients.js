import { Router } from "express";
import * as controllers from "../controllers/clients.js";
import restrict from "../helpers/restrict.js";
const router = Router();

router.post("/cake-clients", restrict, controllers.createCakeClient);
router.get("/cake-clients", restrict, controllers.getCakeClients);
router.get("/cake-clients/:id", restrict, controllers.getCakeClient);
router.put("/cake-clients/:id", restrict, controllers.updateCakeClient);
router.delete("/cake-clients/:id", restrict, controllers.deleteCakeClient);

router.post("/cookie-clients", restrict, controllers.createCookieClient);
router.get("/cookie-clients", restrict, controllers.getCookieClients);
router.get("/cookie-clients/:id", restrict, controllers.getCookieClient);
router.put("/cookie-clients/:id", restrict, controllers.updateCookieClient);
router.delete("/cookie-clients/:id", restrict, controllers.deleteCookieClient);

export default router;
