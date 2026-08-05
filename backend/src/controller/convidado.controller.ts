import type { Response } from "express";
import type { AuthRequest } from "../middleware/auth.middleware.js";
import { prisma } from "../../lib/prisma.js";

function DataFormata(){
    return new Intl.DateTimeFormat('pt-BR', {
            timeZone: "America/Sao_Paulo",
            dateStyle: 'short',
            timeStyle: 'short'
        }).format(new Date())
} 

export async function EstatisticasDashboardConvidado(req: AuthRequest, res: Response) {
    try {
        const convidados_total = await prisma.convidado.count()
        const confirmados = await prisma.convidado.count({ where: { checkin: true } })
        const pendentes = convidados_total - confirmados

        res.status(200).json({ convidados_total, confirmados, pendentes })
    } catch (error) {
        console.error("Falha: ", error)
        res.status(500).json({ error: "falha no prisma" })
    }
}

export async function ListarConvidado(req: AuthRequest, res: Response) {
    try {
        const listar = await prisma.convidado.findMany({
            orderBy: {
                nome_completo: 'asc'
            }
        })

        res.status(200).json(listar)
    } catch (error) {
        console.error("Falha: ", error)
        res.status(500).json({ error: "falha no prisma" })
    }
}

export async function CriarConvidado(req: AuthRequest, res: Response) {
    try {
        const { nome_completo, email, mesa_id, telefone } = req.body

        if (!nome_completo || !email || !mesa_id || !telefone ) {
            res.status(400).json({ error: "todos os dados sao obrigatórios." })
            return
        }

        const criar = await prisma.convidado.create({
            data: {
                nome_completo,
                email,
                mesa_id,
                telefone,
                criado_em: DataFormata()
            }
        })

        res.status(201).json(criar)
    } catch (error) {
        console.error("Falha: ", error)
        res.status(500).json({ error: "falha no prisma" })
    }
}

export async function AtualizarDadosConvidado(req: AuthRequest, res: Response) {
    try {
        const { id } = req.params
        const { nome_completo, email, mesa_id } = req.body

        if (!id) {
            res.status(400).json({ error: "Id origatório." })
            return
        }

        const convidado = await prisma.convidado.findUnique({ where: { id: Number(id) } })

        if (!convidado) {
            res.status(404).json({ error: "Convidado não encontrado." })
            return
        }

        if (!nome_completo || !email || !mesa_id) {
            res.status(400).json({ error: "todos os dados sao obrigatórios." })
            return
        }

        const atualizar = await prisma.convidado.update({
            where: {
                id: Number(id)
            },
            data: {
                nome_completo,
                email,
                mesa_id
            }
        })

        res.status(200).json(atualizar)
    } catch (error) {
        console.error("Falha: ", error)
        res.status(500).json({ error: "falha no prisma" })
    }
}

export async function CheckinConvidado(req: AuthRequest, res: Response) {
    try {
        const { id } = req.params

        if (!id) {
            res.status(400).json({ error: "Id origatório." })
            return
        }

        const convidado = await prisma.convidado.findUnique({ where: { id: Number(id) } })

        if (!convidado) {
            res.status(404).json({ error: "Convidado não encontrado." })
            return
        }

        if(convidado.checkin == true){
            res.status(400).json("Checkin já feito.")
        }

        const checkin = await prisma.convidado.update({
            where: {
                id: Number(id)
            },
            data: {
                checkin: true,
                checkin_em: DataFormata()
            }
        })

        res.status(200).json(checkin)
    } catch (error) {
        console.error("Falha: ", error)
        res.status(500).json({ error: "falha no prisma" })
    }
}

export async function DesfazerCheckinConvidado(req: AuthRequest, res: Response) {
    try {
        const { id } = req.params

        if (!id) {
            res.status(400).json({ error: "Id origatório." })
            return
        }

        const convidado = await prisma.convidado.findUnique({ where: { id: Number(id) } })

        if (!convidado) {
            res.status(404).json({ error: "Convidado não encontrado." })
            return
        }

        const desfazer = await prisma.convidado.update({
            where: {
                id: Number(id)
            },
            data: {
                checkin: false
            }
        })

        res.status(200).json(desfazer)
    } catch (error) {
        console.error("Falha: ", error)
        res.status(500).json({ error: "falha no prisma" })
    }
}

export async function DeletarConvidado(req: AuthRequest, res: Response) {
    try {
        const { id } = req.params

        if (!id) {
            res.status(400).json({ error: "Id origatório." })
            return
        }

        const convidado = await prisma.convidado.findUnique({ where: { id: Number(id) } })

        if (!convidado) {
            res.status(404).json({ error: "Convidado não encontrado." })
            return
        }

        const deletar = await prisma.convidado.delete({
            where: {
                id: Number(id)
            }
        })

        res.status(200).json(deletar)
    } catch (error) {
        console.error("Falha: ", error)
        res.status(500).json({ error: "falha no prisma" })
    }
}