import { PrismaClient } from '@prisma/client';
const prisma = new PrismaClient();
export class AreaRepository {
    async findAll() {
        return prisma.area.findMany();
    }
    async findById(id_area) {
        return prisma.area.findUnique({
            where: { id_area },
        });
    }
    async create(data) {
        return prisma.area.create({
            data,
        });
    }
    async update(id_area, data) {
        return prisma.area.update({
            where: { id_area },
            data,
        });
    }
    async delete(id_area) {
        return prisma.area.delete({
            where: { id_area },
        });
    }
}
//# sourceMappingURL=area.repository.js.map