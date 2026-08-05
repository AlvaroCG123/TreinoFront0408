import type { Response } from "express"
import type { AuthRequest } from "../middleware/auth.middleware.js"
import { prisma } from "../../lib/prisma.js"

export async function ListarMesas(req: AuthRequest, res: Response) {
    try {

        const mesa = await prisma.mesa.findMany({
            select:{
                id: true,
                lotacao_maxima: true,
                convidados: {
                    select: {
                        nome_completo: true,
                        checkin: true
                    }
                },
                _count: {
                    select: {
                         convidados:{
                            where: {
                                checkin: true
                            }
                         }
                    }
                }
            }
        })

        res.status(200).json( mesa )
    } catch (error) {
        console.error("Falha: ", error)
        res.status(500).json({ error: "falha no prisma" })
    }
}