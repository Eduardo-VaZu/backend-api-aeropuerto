import { PrismaClient } from '@prisma/client';
const prisma = new PrismaClient();
export class CategoriaRepository {
    async findAll() {
        return prisma.categoria.findMany({
            include: {
                area_default: true,
            },
        });
    }
    async findById(id_categoria) {
        return prisma.categoria.findUnique({
            where: { id_categoria },
            include: {
                area_default: true,
            },
        });
    }
    async create(data) {
        return prisma.categoria.create({
            data,
        });
    }
    async update(id_categoria, data) {
        return prisma.categoria.update({
            where: { id_categoria },
            data,
        });
    }
    async delete(id_categoria) {
        return prisma.categoria.delete({
            where: { id_categoria },
        });
    }
}
//# sourceMappingURL=categoria.repository.js.map