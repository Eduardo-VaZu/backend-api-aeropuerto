import type { TicketRepository } from "../repositories/ticket.repository.js";
import type { CategoriaRepository } from "../repositories/categoria.repository.js";
import type { EstadoRepository } from "../repositories/estado.repository.js";
import type { Ticket } from "../models/ticket.model.js";
import type { UsuarioRepository } from "../repositories/usuario.repository.js";
export interface CreateTicketDto {
    titulo: string;
    descripcion: string;
    id_categoria: number;
    id_pasajero?: number;
}
export interface UpdateTicketDto {
    titulo?: string;
    descripcion?: string;
}
export declare class TicketService {
    private ticketRepository;
    private categoriaRepository;
    private estadoRepository;
    private usuarioRepository;
    constructor(ticketRepository: TicketRepository, categoriaRepository: CategoriaRepository, estadoRepository: EstadoRepository, usuarioRepository: UsuarioRepository);
    getAllTickets(): Promise<Ticket[]>;
    getTicketById(id_ticket: number): Promise<Ticket>;
    /**
     * Obtiene todos los tickets asignados a un área específica.
     */
    getTicketsByAreaId(id_area: number): Promise<Ticket[]>;
    /**
     * Obtiene todos los tickets asignados a un responsable (usuario) específico.
     */
    getTicketsByResponsibleId(id_usuario: number): Promise<Ticket[]>;
    /**
     * Asigna un ticket a un operador
     */
    assignTicketToOperator(id_ticket: number, id_operador: number): Promise<Ticket>;
    /**
     * Asigna un ticket al usuario que está actualmente logueado.
     */
    claimTicket(id_ticket: number, user: {
        id: number;
        id_area: number | null;
    }): Promise<Ticket>;
    /**
     * Lógica de negocio para crear un ticket.
     */
    createTicket(data: CreateTicketDto, id_usuario_creador: number): Promise<Ticket>;
    /**
     * Actualiza solo detalles menores de un ticket.
     * Otros cambios (estado, responsable, área) deben tener sus propios métodos.
     */
    updateTicketDetails(id_ticket: number, data: UpdateTicketDto): Promise<Ticket>;
    /**
     * Elimina un ticket. (En un sistema real, se prefiere cambiar el estado a "Cancelado").
     */
    deleteTicket(id_ticket: number): Promise<Ticket>;
}
//# sourceMappingURL=ticket.service.d.ts.map