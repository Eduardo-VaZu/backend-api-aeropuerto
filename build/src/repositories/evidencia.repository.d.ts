import type { Evidencia } from '../models/evidencia.model.js';
import type { Prisma } from '@prisma/client';
export declare class EvidenciaRepository {
    /**
     * Busca todas las evidencias de un ticket específico.
     */
    findByTicketId(id_ticket: number): Promise<Evidencia[]>;
    /**
     * Busca una evidencia por su ID.
     */
    findById(id_evidencia: number): Promise<Evidencia | null>;
    create(data: Prisma.evidenciaCreateInput): Promise<Evidencia>;
    delete(id_evidencia: number): Promise<Evidencia>;
}
//# sourceMappingURL=evidencia.repository.d.ts.map