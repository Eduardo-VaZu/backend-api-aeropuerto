import { PrismaClient } from '@prisma/client';
const prisma = new PrismaClient();
export class HistorialTicketRepository {
    async findAll() {
        return prisma.historial_ticket.findMany({
            include: {
                ticket: true,
                usuario: true,
            },
        });
    }
    async findById(id_historial) {
        return prisma.historial_ticket.findUnique({
            where: { id_historial },
            include: {
                ticket: true,
                usuario: true,
            },
        });
    }
    async create(data) {
        return prisma.historial_ticket.create({
            data,
        });
    }
    async update(id_historial, data) {
        return prisma.historial_ticket.update({
            where: { id_historial },
            data,
        });
    }
    async delete(id_historial) {
        return prisma.historial_ticket.delete({
            where: { id_historial },
        });
    }
}
//# sourceMappingURL=historialtickets.repository.js.map