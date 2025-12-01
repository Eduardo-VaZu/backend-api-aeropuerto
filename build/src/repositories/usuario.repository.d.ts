import type { Usuario, UsuarioCreateDTO, UsuarioUpdateDTO } from '../models/usuario.model.js';
export declare class UsuarioRepository {
    findAll(): Promise<Usuario[]>;
    findById(id_usuario: number): Promise<Usuario | null>;
    create(data: UsuarioCreateDTO): Promise<Usuario>;
    update(id_usuario: number, data: UsuarioUpdateDTO): Promise<Usuario>;
    softDelete(id_usuario: number): Promise<Usuario>;
    updateRefreshToken(id_usuario: number, refreshToken: string | null): Promise<void>;
    findByRefreshToken(refreshToken: string): Promise<Usuario | null>;
    findByEmailWithRole(email: string): Promise<Usuario | null>;
    findByIdWithRoleAndArea(id_usuario: number): Promise<Usuario | null>;
}
//# sourceMappingURL=usuario.repository.d.ts.map