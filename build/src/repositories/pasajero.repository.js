import { PrismaClient } from '@prisma/client';
const prisma = new PrismaClient();
export class PasajeroRepository {
    async findAll() {
        return prisma.pasajero.findMany();
    }
    async findById(id_pasajero) {
        return prisma.pasajero.findUnique({
            where: { id_pasajero },
        });
    }
    async create(data) {
        return prisma.pasajero.create({
            data,
        });
    }
    async update(id_pasajero, data) {
        return prisma.pasajero.update({
            where: { id_pasajero },
            data,
        });
    }
    async delete(id_pasajero) {
        return prisma.pasajero.delete({
            where: { id_pasajero },
        });
    }
    async findByDocumentoId(documento_id) {
        return prisma.pasajero.findUnique({
            where: { documento_id },
        });
    }
}
//# sourceMappingURL=pasajero.repository.js.map