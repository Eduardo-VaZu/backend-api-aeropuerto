import type { SolicitudCambioAreaRepository } from "../repositories/solicitudcambioarea.repository.js";
import type { TicketRepository } from "../repositories/ticket.repository.js";
import type { UsuarioRepository } from "../repositories/usuario.repository.js";
import type { AreaRepository } from "../repositories/area.repository.js";
import type { SolicitudCambioArea, SolicitudCambioAreaCreateDTO, SolicitudCambioAreaUpdateDTO } from "../models/solicitudcambioarea.model.js";
export declare class SolicitudCambioAreaService {
    private solicitudRepository;
    private ticketRepository;
    private usuarioRepository;
    private areaRepository;
    constructor(solicitudRepository: SolicitudCambioAreaRepository, ticketRepository: TicketRepository, usuarioRepository: UsuarioRepository, areaRepository: AreaRepository);
    getAllSolicitudes(): Promise<SolicitudCambioArea[]>;
    getSolicitudById(id_solicitud: number): Promise<SolicitudCambioArea>;
    private validateTicket;
    private validateUsuario;
    private validateArea;
    createSolicitud(data: SolicitudCambioAreaCreateDTO): Promise<SolicitudCambioArea>;
    updateSolicitud(id_solicitud: number, data: SolicitudCambioAreaUpdateDTO): Promise<SolicitudCambioArea>;
    deleteSolicitud(id_solicitud: number): Promise<SolicitudCambioArea>;
}
//# sourceMappingURL=solicitudcambioarea.service.d.ts.map