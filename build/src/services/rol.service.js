import { BadRequestError, NotFoundError } from "../errors/custom.error.js";
export class RolService {
    rolRepository;
    constructor(rolRepository) {
        this.rolRepository = rolRepository;
    }
    async getAllRoles() {
        return this.rolRepository.findAll();
    }
    async getRolById(id_rol) {
        const rol = await this.rolRepository.findById(id_rol);
        if (!rol) {
            throw new NotFoundError('Rol con ID ${id_rol}');
        }
        return rol;
    }
    async createRol(data) {
        if (!data.nombre_rol || data.nombre_rol.trim() === '') {
            throw new BadRequestError("El nombre del rol es obligatorio.");
        }
        return this.rolRepository.create(data);
    }
    async updateRol(id_rol, data) {
        await this.getRolById(id_rol);
        return this.rolRepository.update(id_rol, data);
    }
    async deleteRol(id_rol) {
        return this.rolRepository.delete(id_rol);
    }
}
//# sourceMappingURL=rol.service.js.map