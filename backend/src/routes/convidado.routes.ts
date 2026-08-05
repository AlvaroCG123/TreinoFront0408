import { Router } from "express";
import { AtualizarDadosConvidado, CheckinConvidado, CriarConvidado, DeletarConvidado, DesfazerCheckinConvidado, EstatisticasDashboardConvidado, ListarConvidado } from "../controller/convidado.controller.js";
import { AuthMiddleware, VerificarCargo } from "../middleware/auth.middleware.js";

const router = Router()

router.use(AuthMiddleware)

router.post("/criar", VerificarCargo([`ADMIN`]),CriarConvidado)
router.put("/atualizar/:id", VerificarCargo([`ADMIN`]),AtualizarDadosConvidado)
router.delete("/deletar/:id", VerificarCargo([`ADMIN`]),DeletarConvidado)

router.get("/dashboard", VerificarCargo([`ADMIN`,`CERIMONIALISTA`]), EstatisticasDashboardConvidado)
router.get("/listar", VerificarCargo([`ADMIN`,`CERIMONIALISTA`]),ListarConvidado)
router.patch("/checkin/:id", VerificarCargo([`ADMIN`,`CERIMONIALISTA`]),CheckinConvidado)
router.patch("/desfazercheckin/:id", VerificarCargo([`ADMIN`]), DesfazerCheckinConvidado)

export default router