import type { comentario } from '@prisma/client';
export interface Comentario extends comentario {
}
export type ComentarioCreateDTO = Omit<Comentario, 'id_comentario' | 'fecha_comentario'>;
export type ComentarioUpdateDTO = Partial<ComentarioCreateDTO>;
//# sourceMappingURL=comentarios.model.d.ts.map