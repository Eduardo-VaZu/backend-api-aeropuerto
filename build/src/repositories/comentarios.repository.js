import { PrismaClient } from '@prisma/client';
const prisma = new PrismaClient();
export class ComentarioRepository {
    async findAll() {
        return prisma.comentario.findMany({
            include: {
                ticket: true, // Incluir la info del ticket
                usuario: true, // Incluir la info del usuario
            },
        });
    }
    async findById(id_comentario) {
        return prisma.comentario.findUnique({
            where: { id_comentario },
            include: {
                ticket: true,
                usuario: true,
            },
        });
    }
    async create(data) {
        // Asumimos que la base de datos (o Prisma) maneja 'fecha_comentario'
        // si se configuró con @default(now()) en el schema.prisma
        return prisma.comentario.create({
            data,
        });
    }
    async update(id_comentario, data) {
        return prisma.comentario.update({
            where: { id_comentario },
            data,
        });
    }
    async delete(id_comentario) {
        return prisma.comentario.delete({
            where: { id_comentario },
        });
    }
}
//# sourceMappingURL=comentarios.repository.js.map