import type { RolRepository } from "../repositories/rol.repository.js";
import type { Rol } from "../models/rol.model.js";
export declare class RolService {
    private rolRepository;
    constructor(rolRepository: RolRepository);
    getAllRoles(): Promise<Rol[]>;
    getRolById(id_rol: number): Promise<Rol>;
    createRol(data: Omit<Rol, 'id_rol'>): Promise<Rol>;
    updateRol(id_rol: number, data: Partial<Omit<Rol, 'id_rol'>>): Promise<Rol>;
    deleteRol(id_rol: number): Promise<Rol>;
}
//# sourceMappingURL=rol.service.d.ts.map