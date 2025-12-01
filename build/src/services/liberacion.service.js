import { LiberacionRepository } from '../repositories/liberacion.repository.js';
import { TicketRepository } from '../repositories/ticket.repository.js';
import { BadRequestError, NotFoundError } from '../errors/custom.error.js';
export class LiberacionService {
    liberacionRepository;
    ticketRepository;
    constructor(liberacionRepository, ticketRepository) {
        this.liberacionRepository = liberacionRepository;
        this.ticketRepository = ticketRepository;
    }
    async getAllLiberaciones() {
        return this.liberacionRepository.findAll();
    }
    async getLiberacionesByTicketId(id_ticket) {
        return this.liberacionRepository.findByTicketId(id_ticket);
    }
    async createLiberacion(data, id_usuario_liberador) {
        const { id_ticket, comentario_liberacion } = data;
        if (!id_ticket) {
            throw new BadRequestError('El ID del ticket es obligatorio.');
        }
        const ticket = await this.ticketRepository.findById(id_ticket);
        if (!ticket) {
            throw new NotFoundError(`Ticket con ID ${id_ticket} no encontrado.`);
        }
        if (ticket.id_usuario_responsable !== id_usuario_liberador) {
            throw new BadRequestError('No puedes liberar un ticket que no te pertenece.');
        }
        const liberacionData = {
            comentario_liberacion: comentario_liberacion || null,
            ticket: { connect: { id_ticket: id_ticket } },
            usuario_liberador: { connect: { id_usuario: id_usuario_liberador } }
        };
        return this.liberacionRepository.createLiberationAndUnassignTicket(liberacionData, id_ticket);
    }
    async deleteLiberacion(id_liberacion) {
        const liberacion = await this.liberacionRepository.findById(id_liberacion);
        if (!liberacion) {
            throw new NotFoundError(`Liberación con ID ${id_liberacion} no encontrada.`);
        }
        return this.liberacionRepository.delete(id_liberacion);
    }
}
//# sourceMappingURL=liberacion.service.js.map