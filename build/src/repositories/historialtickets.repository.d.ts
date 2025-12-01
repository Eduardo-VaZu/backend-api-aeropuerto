import type { HistorialTicket, HistorialTicketCreateDTO, HistorialTicketUpdateDTO } from '../models/historialtickets.model.js';
export declare class HistorialTicketRepository {
    findAll(): Promise<HistorialTicket[]>;
    findById(id_historial: number): Promise<HistorialTicket | null>;
    create(data: HistorialTicketCreateDTO): Promise<HistorialTicket>;
    update(id_historial: number, data: HistorialTicketUpdateDTO): Promise<HistorialTicket>;
    delete(id_historial: number): Promise<HistorialTicket>;
}
//# sourceMappingURL=historialtickets.repository.d.ts.map