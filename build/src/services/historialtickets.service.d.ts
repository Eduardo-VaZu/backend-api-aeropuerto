import type { HistorialTicketRepository } from "../repositories/historialtickets.repository.js";
import type { TicketRepository } from "../repositories/ticket.repository.js";
import type { UsuarioRepository } from "../repositories/usuario.repository.js";
import type { HistorialTicket, HistorialTicketCreateDTO, HistorialTicketUpdateDTO } from "../models/historialtickets.model.js";
export declare class HistorialTicketsService {
    private historialRepository;
    private ticketRepository;
    private usuarioRepository;
    constructor(historialRepository: HistorialTicketRepository, ticketRepository: TicketRepository, usuarioRepository: UsuarioRepository);
    getAllHistorialTickets(): Promise<HistorialTicket[]>;
    getHistorialTicketById(id_historial: number): Promise<HistorialTicket>;
    private validateTicket;
    private validateUsuario;
    createHistorialTicket(data: HistorialTicketCreateDTO): Promise<HistorialTicket>;
    updateHistorialTicket(id_historial: number, data: HistorialTicketUpdateDTO): Promise<HistorialTicket>;
    deleteHistorialTicket(id_historial: number): Promise<HistorialTicket>;
}
//# sourceMappingURL=historialtickets.service.d.ts.map