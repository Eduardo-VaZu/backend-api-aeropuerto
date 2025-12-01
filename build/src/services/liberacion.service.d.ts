import { LiberacionRepository } from '../repositories/liberacion.repository.js';
import { TicketRepository } from '../repositories/ticket.repository.js';
import type { LiberacionTicket, CreateLiberacionDto } from '../models/liberacion.model.js';
export declare class LiberacionService {
    private liberacionRepository;
    private ticketRepository;
    constructor(liberacionRepository: LiberacionRepository, ticketRepository: TicketRepository);
    getAllLiberaciones(): Promise<LiberacionTicket[]>;
    getLiberacionesByTicketId(id_ticket: number): Promise<LiberacionTicket[]>;
    createLiberacion(data: CreateLiberacionDto, id_usuario_liberador: number): Promise<LiberacionTicket>;
    deleteLiberacion(id_liberacion: number): Promise<LiberacionTicket>;
}
//# sourceMappingURL=liberacion.service.d.ts.map