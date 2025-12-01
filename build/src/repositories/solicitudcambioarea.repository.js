import { PrismaClient } from '@prisma/client';
const prisma = new PrismaClient();
// Basado en el schema 'solicitud_cambio_area'
export class SolicitudCambioAreaRepository {
    async findAll() {
        return prisma.solicitud_cambio_area.findMany({
            include: {
                ticket: true,
                solicitante: true,
                aprobador: true,
                area_origen: true,
                area_destino: true,
            },
        });
    }
    async findById(id_solicitud) {
        return prisma.solicitud_cambio_area.findUnique({
            where: { id_solicitud },
            include: {
                ticket: true,
                solicitante: true,
                aprobador: true,
                area_origen: true,
                area_destino: true,
            },
        });
    }
    async create(data) {
        return prisma.solicitud_cambio_area.create({
            data,
        });
    }
    async update(id_solicitud, data) {
        return prisma.solicitud_cambio_area.update({
            where: { id_solicitud },
            data,
        });
    }
    async delete(id_solicitud) {
        return prisma.solicitud_cambio_area.delete({
            where: { id_solicitud },
        });
    }
}
//# sourceMappingURL=solicitudcambioarea.repository.js.map