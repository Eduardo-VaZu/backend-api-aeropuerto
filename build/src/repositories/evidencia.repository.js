import { PrismaClient } from '@prisma/client';
const prisma = new PrismaClient();
export class EvidenciaRepository {
    /**
     * Busca todas las evidencias de un ticket específico.
     */
    async findByTicketId(id_ticket) {
        return prisma.evidencia.findMany({
            where: { id_ticket },
            orderBy: { fecha_subida: 'asc' }
        });
    }
    /**
     * Busca una evidencia por su ID.
     */
    async findById(id_evidencia) {
        return prisma.evidencia.findUnique({
            where: { id_evidencia },
        });
    }
    async create(data) {
        return prisma.evidencia.create({
            data,
        });
    }
    async delete(id_evidencia) {
        return prisma.evidencia.delete({
            where: { id_evidencia },
        });
    }
}
//# sourceMappingURL=evidencia.repository.js.map