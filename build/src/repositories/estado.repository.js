import { PrismaClient } from '@prisma/client';
const prisma = new PrismaClient();
export class EstadoRepository {
    async findAll() {
        return prisma.estado.findMany();
    }
    async findById(id_estado) {
        return prisma.estado.findUnique({
            where: { id_estado },
        });
    }
    async create(data) {
        return prisma.estado.create({
            data,
        });
    }
    async update(id_estado, data) {
        return prisma.estado.update({
            where: { id_estado },
            data,
        });
    }
    async delete(id_estado) {
        return prisma.estado.delete({
            where: { id_estado },
        });
    }
    // --- MÉTODO NUEVO (AQUÍ ESTÁ LA SOLUCIÓN) ---
    async findByName(nombre_estado) {
        return prisma.estado.findFirst({
            where: { nombre_estado },
        });
    }
}
//# sourceMappingURL=estado.repository.js.map