import type { Comentario, ComentarioCreateDTO, ComentarioUpdateDTO } from '../models/comentarios.model.js';
export declare class ComentarioRepository {
    findAll(): Promise<Comentario[]>;
    findById(id_comentario: number): Promise<Comentario | null>;
    create(data: ComentarioCreateDTO): Promise<Comentario>;
    update(id_comentario: number, data: ComentarioUpdateDTO): Promise<Comentario>;
    delete(id_comentario: number): Promise<Comentario>;
}
//# sourceMappingURL=comentarios.repository.d.ts.map