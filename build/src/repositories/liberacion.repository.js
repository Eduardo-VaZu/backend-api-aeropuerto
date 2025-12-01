import { PrismaClient } from '@prisma/client';
const prisma = new PrismaClient();
export class LiberacionRepository {
    async findAll() {
        return prisma.liberacion_ticket.findMany({
            include: {
                usuario_liberador: { select: { nombre: true, apellido: true } }
            },
            orderBy: { fecha_liberacion: 'desc' }
        });
    }
    async findById(id_liberacion) {
        return prisma.liberacion_ticket.findUnique({
            where: { id_liberacion },
        });
    }
    async findByTicketId(id_ticket) {
        return prisma.liberacion_ticket.findMany({
            where: { id_ticket },
            include: {
                usuario_liberador: { select: { nombre: true, apellido: true } }
            },
            orderBy: { fecha_liberacion: 'asc' }
        });
    }
    async create(data) {
        return prisma.liberacion_ticket.create({
            data,
        });
    }
    async delete(id_liberacion) {
        return prisma.liberacion_ticket.delete({
            where: { id_liberacion },
        });
    }
    async createLiberationAndUnassignTicket(liberacionData, id_ticket) {
        try {
            const [nuevaLiberacion, _ticketActualizado] = await prisma.$transaction([
                prisma.liberacion_ticket.create({ data: liberacionData }),
                prisma.ticket.update({
                    where: { id_ticket },
                    data: {
                        id_usuario_responsable: null
                    }
                })
            ]);
            return nuevaLiberacion;
        }
        catch (error) {
            console.error("Transaction failed in createLiberationAndUnassignTicket: ", error);
            throw error;
        }
    }
}
//# sourceMappingURL=liberacion.repository.js.map