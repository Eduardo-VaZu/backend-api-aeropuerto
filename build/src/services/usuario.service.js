import * as bcrypt from 'bcryptjs';
import { NotFoundError, BadRequestError } from '../errors/custom.error.js';
const SALT_ROUNDS = 10;
const OPERATIVE_ROLE_NAMES = ['Agente Operativo Junior', 'Agente Operativo Senior', 'Agente Operativo'];
export class UsuarioService {
    repository;
    rolRepository;
    operativeRoleIds = new Set();
    constructor(repository, rolRepository) {
        this.repository = repository;
        this.rolRepository = rolRepository;
    }
    async initialize() {
        for (const name of OPERATIVE_ROLE_NAMES) {
            const role = await this.rolRepository.findByName(name);
            if (role) {
                this.operativeRoleIds.add(role.id_rol);
            }
        }
    }
    async getAllUsuarios() {
        return this.repository.findAll();
    }
    async getUsuarioById(id_usuario) {
        return this.repository.findById(id_usuario);
    }
    async createUsuario(data) {
        const isOperativeRole = this.operativeRoleIds.has(data.id_rol);
        if (isOperativeRole && (data.id_area === undefined || data.id_area === null)) {
            throw new BadRequestError('Los usuarios con rol operativo deben tener un área asignada.');
        }
        const id_areaSource = isOperativeRole ? (data.id_area ?? null) : null;
        const hashedPassword = await bcrypt.hash(data.password, SALT_ROUNDS);
        const userData = {
            nombre: data.nombre,
            apellido: data.apellido,
            email: data.email,
            id_rol: data.id_rol,
            password: hashedPassword,
            id_area: id_areaSource
        };
        const newUsuario = await this.repository.create(userData);
        const { password, refresh_token, ...usuarioSeguro } = newUsuario;
        return usuarioSeguro;
    }
    async updateUsuario(id_usuario, data) {
        if (data.password) {
            data.password = await bcrypt.hash(data.password, SALT_ROUNDS);
        }
        if (data.id_rol !== undefined || data.id_area !== undefined) {
            const currentUser = await this.repository.findById(id_usuario);
            if (!currentUser) {
                throw new NotFoundError('Usuario');
            }
            const rolFinal = data.id_rol ?? currentUser.id_rol;
            let areaFinal = data.id_area;
            const isOperativeRoleFinal = this.operativeRoleIds.has(rolFinal);
            if (isOperativeRoleFinal) {
                if (areaFinal === undefined) {
                    areaFinal = currentUser.id_area;
                }
                if (areaFinal === null) {
                    throw new BadRequestError('El rol operativo requiere que se asigne un área.');
                }
            }
            else {
                areaFinal = null;
            }
            data.id_area = areaFinal;
        }
        return this.repository.update(id_usuario, data);
    }
    async deleteUsuario(id_usuario) {
        return this.repository.softDelete(id_usuario);
    }
}
//# sourceMappingURL=usuario.service.js.map