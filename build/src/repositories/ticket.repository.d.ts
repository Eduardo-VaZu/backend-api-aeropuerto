import type { Ticket } from "../models/ticket.model.js";
import type { Prisma } from "@prisma/client";
export declare class TicketRepository {
    findAll(): Promise<Ticket[]>;
    findByAreaId(id_area: number): Promise<Ticket[]>;
    findByResponsibleId(id_usuario: number): Promise<Ticket[]>;
    findById(id_ticket: number): Promise<Ticket | null>;
    create(data: Prisma.ticketCreateInput): Promise<Ticket>;
    update(id_ticket: number, data: Partial<Omit<Ticket, "id_ticket">>): Promise<Ticket>;
    delete(id_ticket: number): Promise<Ticket>;
}
//# sourceMappingURL=ticket.repository.d.ts.map