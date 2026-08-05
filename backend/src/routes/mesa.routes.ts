import { Router } from "express";
import { ListarMesas } from "../controller/mesa.controller.js";
import { AuthMiddleware } from "../middleware/auth.middleware.js";

const router = Router()

router.use(AuthMiddleware)
router.get("/listar", ListarMesas)

export default router