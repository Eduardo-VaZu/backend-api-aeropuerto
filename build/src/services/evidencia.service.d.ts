import { EvidenciaRepository } from '../repositories/evidencia.repository.js';
import { TicketRepository } from '../repositories/ticket.repository.js';
import type { Evidencia, CreateEvidenciaDto } from '../models/evidencia.model.js';
export declare class EvidenciaService {
    private evidenciaRepository;
    private ticketRepository;
    constructor(evidenciaRepository: EvidenciaRepository, ticketRepository: TicketRepository);
    getEvidenciasByTicketId(id_ticket: number): Promise<Evidencia[]>;
    /**
     * Lógica de negocio para crear un registro de evidencia.
     * El archivo YA FUE SUBIDO por el middleware multer.
     */
    createEvidencia(data: CreateEvidenciaDto): Promise<Evidencia>;
    /**
     * Lógica de negocio para eliminar una evidencia.
     * 1. Elimina el registro de la BD.
     * 2. Elimina el archivo físico del servidor.
     */
    deleteEvidencia(id_evidencia: number): Promise<Evidencia>;
    /**
     * Helper para borrar físicamente el archivo del disco.
     */
    private deleteFileFromServer;
}
//# sourceMappingURL=evidencia.service.d.ts.map