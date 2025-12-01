import type { LiberacionTicket } from '../models/liberacion.model.js';
import type { Prisma } from '@prisma/client';
export declare class LiberacionRepository {
    findAll(): Promise<LiberacionTicket[]>;
    findById(id_liberacion: number): Promise<LiberacionTicket | null>;
    findByTicketId(id_ticket: number): Promise<LiberacionTicket[]>;
    create(data: Prisma.liberacion_ticketCreateInput): Promise<LiberacionTicket>;
    delete(id_liberacion: number): Promise<LiberacionTicket>;
    createLiberationAndUnassignTicket(liberacionData: Prisma.liberacion_ticketCreateInput, id_ticket: number): Promise<LiberacionTicket>;
}
//# sourceMappingURL=liberacion.repository.d.ts.map