import type { SolicitudCambioArea, SolicitudCambioAreaCreateDTO, SolicitudCambioAreaUpdateDTO } from '../models/solicitudcambioarea.model.js';
export declare class SolicitudCambioAreaRepository {
    findAll(): Promise<SolicitudCambioArea[]>;
    findById(id_solicitud: number): Promise<SolicitudCambioArea | null>;
    create(data: SolicitudCambioAreaCreateDTO): Promise<SolicitudCambioArea>;
    update(id_solicitud: number, data: SolicitudCambioAreaUpdateDTO): Promise<SolicitudCambioArea>;
    delete(id_solicitud: number): Promise<SolicitudCambioArea>;
}
//# sourceMappingURL=solicitudcambioarea.repository.d.ts.map