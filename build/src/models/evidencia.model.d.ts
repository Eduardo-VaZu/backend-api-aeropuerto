import type { evidencia } from '@prisma/client';
export interface Evidencia extends evidencia {
}
export interface CreateEvidenciaDto {
    id_ticket: number;
    url_archivo: string;
    tipo_mime: string;
}
//# sourceMappingURL=evidencia.model.d.ts.map