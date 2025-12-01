import type { liberacion_ticket } from '@prisma/client';
export interface LiberacionTicket extends liberacion_ticket {
}
export interface CreateLiberacionDto {
    id_ticket: number;
    comentario_liberacion?: string;
}
//# sourceMappingURL=liberacion.model.d.ts.map