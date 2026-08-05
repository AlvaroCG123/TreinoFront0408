import { prisma } from "../lib/prisma.js"
import bcrypt from "bcrypt"

async function main() {
    try {

        console.log("seed iniciando")

        const senhaAdmin = await bcrypt.hash("admin123", 10)
        const senhaCerimonialista = await bcrypt.hash("cerimonia123", 10)

        const dataDoBanco = new Intl.DateTimeFormat('pt-br', {
            timeZone: 'America/Sao_Paulo',
            dateStyle: 'short',
            timeStyle: 'short'
        }).format(new Date())

        const admin = await prisma.usuario.create({
            data: {
                nome_completo: "Admin Master",
                email: "admin@wedding.com",
                senha: senhaAdmin,
                cargo: "ADMIN",
                criado_em: dataDoBanco
            }
        })

        const cerimonalista = await prisma.usuario.create({
            data: {
                nome_completo: "Cerimonialista",
                email: "cerimonia@wedding.com",
                senha: senhaCerimonialista,
                cargo: "CERIMONIALISTA",
                criado_em: dataDoBanco
            }
        })

        console.log("admin e cerimonialista criados")

        await prisma.mesa.createMany({
            data: [
                { id: 1, lotacao_maxima: 6 },
                { id: 2, lotacao_maxima: 6 },
                { id: 3, lotacao_maxima: 6 },
                { id: 4, lotacao_maxima: 6 },
                { id: 5, lotacao_maxima: 6 },
                { id: 6, lotacao_maxima: 6 },
            ]
        })

        console.log("mesas criadas")

        await prisma.convidado.createMany({
            data: [
                { nome_completo: 'Ana Silva', telefone: '(51) 98765-4321', email: 'ana.silva@email.com', mesa_id: 1, criado_em: dataDoBanco },
                { nome_completo: 'Bruno Costa', telefone: '(51) 99876-5432', email: 'bruno.costa@email.com', mesa_id: 1, criado_em: dataDoBanco },
                { nome_completo: 'Carlos Eduardo Oliveira', telefone: '(51) 91234-5678', email: 'carlos.edu@email.com', mesa_id: 2, criado_em: dataDoBanco },
                { nome_completo: 'Daniela Souza', telefone: '(51) 92345-6789', email: 'dani.souza@email.com', mesa_id: 2, criado_em: dataDoBanco },
                { nome_completo: 'Eduardo Lima', telefone: '(51) 93456-7890', email: 'edu.lima@email.com', mesa_id: 3, criado_em: dataDoBanco },
                { nome_completo: 'Fernanda Alves', telefone: '(51) 94567-8901', email: 'fe.alves@email.com', mesa_id: 3, criado_em: dataDoBanco },
                { nome_completo: 'Gabriel Pereira', telefone: '(51) 95678-9012', email: 'gabi.pereira@email.com', mesa_id: 4, criado_em: dataDoBanco },
                { nome_completo: 'Helena Santos', telefone: '(51) 96789-0123', email: 'helena.santos@email.com', mesa_id: 4, criado_em: dataDoBanco },
                { nome_completo: 'Igor Martins', telefone: '(51) 97890-1234', email: 'igor.martins@email.com', mesa_id: 5, criado_em: dataDoBanco },
                { nome_completo: 'Juliana Ferreira', telefone: '(51) 98901-2345', email: 'ju.ferreira@email.com', mesa_id: 5, criado_em: dataDoBanco }
            ]
        })

        console.log("convidiados criados")
        console.log("seed finalizado")

    } catch (error) {
        console.error("Falha: ", error)
    } finally {
        await prisma.$disconnect()
    }
}

await main()