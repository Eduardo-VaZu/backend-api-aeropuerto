import { PrismaClient } from '@prisma/client';
const prisma = new PrismaClient();
export class RolRepository {
    async findAll() {
        return prisma.rol.findMany();
    }
    async findById(id_rol) {
        return prisma.rol.findUnique({
            where: { id_rol },
        });
    }
    async findByName(nombre_rol) {
        return prisma.rol.findUnique({
            where: { nombre_rol },
        });
    }
    async create(data) {
        return prisma.rol.create({
            data,
        });
    }
    async update(id_rol, data) {
        return prisma.rol.update({
            where: { id_rol },
            data,
        });
    }
    async delete(id_rol) {
        return prisma.rol.delete({
            where: { id_rol },
        });
    }
    async getPermissionsByRoleId(id_rol) {
        const results = await prisma.rol_permiso.findMany({
            where: { id_rol },
            select: { permiso: { select: { nombre: true } } }
        });
        return results.map(rp => rp.permiso.nombre);
    }
}
//# sourceMappingURL=rol.repository.js.map