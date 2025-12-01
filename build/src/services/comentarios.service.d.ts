import type { ComentarioRepository } from "../repositories/comentarios.repository.js";
import type { TicketRepository } from "../repositories/ticket.repository.js";
import type { UsuarioRepository } from "../repositories/usuario.repository.js";
import type { Comentario, ComentarioCreateDTO, ComentarioUpdateDTO } from "../models/comentarios.model.js";
export declare class ComentarioService {
    private comentarioRepository;
    private ticketRepository;
    private usuarioRepository;
    constructor(comentarioRepository: ComentarioRepository, ticketRepository: TicketRepository, usuarioRepository: UsuarioRepository);
    getAllComentarios(): Promise<Comentario[]>;
    getComentarioById(id_comentario: number): Promise<Comentario>;
    /**
     * Valida si un Ticket existe.
     * Lanza BadRequestError si no se encuentra.
     */
    private validateTicket;
    /**
     * Valida si un Usuario existe.
     * Lanza BadRequestError si no se encuentra.
     */
    private validateUsuario;
    createComentario(data: ComentarioCreateDTO): Promise<Comentario>;
    updateComentario(id_comentario: number, data: ComentarioUpdateDTO): Promise<Comentario>;
    deleteComentario(id_comentario: number): Promise<Comentario>;
}
//# sourceMappingURL=comentarios.service.d.ts.map