import type { Response } from "express";
import type { AuthRequest } from "../middleware/auth.middleware.js";
import bcrypt from "bcrypt"
import { prisma } from "../../lib/prisma.js";
import jwt from 'jsonwebtoken'

export async function Login(req: AuthRequest, res: Response) {
    try {
        const { email, senha } = req.body

        if(!email || !senha){
            res.status(400).json({erro:"email e senha origatórios."})
            return
        }

        const usuario = await prisma.usuario.findUnique({
            where: {email}
        })

        if(!usuario || !(await bcrypt.compare(senha, usuario.senha ))){
            res.status(400).json({erro:"email ou senha Incorretos."})
            return
        }

        const token = jwt.sign(
            {id: usuario.id, cargo: usuario.cargo},
            process.env.JWT_SECRET as string,
            { expiresIn: "1d"}
        )

        res.status(200).json({
            mensagem: "login feito com sucesso", 
            token,
            usuario: {
                nome: usuario.nome_completo,
                cargo: usuario.cargo
            }
        })
    } catch (error) {
        res.status(400).json({erro:"Login Invalido"})
    }
}