import type { Rol } from '../models/rol.model.js';
export declare class RolRepository {
    findAll(): Promise<Rol[]>;
    findById(id_rol: number): Promise<Rol | null>;
    findByName(nombre_rol: string): Promise<Rol | null>;
    create(data: Omit<Rol, 'id_rol'>): Promise<Rol>;
    update(id_rol: number, data: Partial<Omit<Rol, 'id_rol'>>): Promise<Rol>;
    delete(id_rol: number): Promise<Rol>;
    getPermissionsByRoleId(id_rol: number): Promise<string[]>;
}
//# sourceMappingURL=rol.repository.d.ts.map