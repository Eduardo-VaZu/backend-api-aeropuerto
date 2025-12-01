import type { UsuarioRepository } from '../repositories/usuario.repository.js';
import type { Usuario, UsuarioCreateDTO, UsuarioUpdateDTO, UsuarioResponseDTO } from '../models/usuario.model.js';
import type { RolRepository } from '../repositories/rol.repository.js';
export declare class UsuarioService {
    private repository;
    private rolRepository;
    private operativeRoleIds;
    constructor(repository: UsuarioRepository, rolRepository: RolRepository);
    initialize(): Promise<void>;
    getAllUsuarios(): Promise<Usuario[]>;
    getUsuarioById(id_usuario: number): Promise<Usuario | null>;
    createUsuario(data: UsuarioCreateDTO): Promise<UsuarioResponseDTO>;
    updateUsuario(id_usuario: number, data: UsuarioUpdateDTO): Promise<Usuario>;
    deleteUsuario(id_usuario: number): Promise<Usuario>;
}
//# sourceMappingURL=usuario.service.d.ts.map