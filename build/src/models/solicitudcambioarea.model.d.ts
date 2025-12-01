import type { solicitud_cambio_area as PrismaSolicitud } from '@prisma/client';
export interface SolicitudCambioArea extends PrismaSolicitud {
}
export type SolicitudCambioAreaCreateDTO = Omit<SolicitudCambioArea, 'id_solicitud' | 'fecha_solicitud' | 'fecha_respuesta' | 'estado_solicitud'>;
export type SolicitudCambioAreaUpdateDTO = Partial<Omit<SolicitudCambioArea, 'id_solicitud'>>;
//# sourceMappingURL=solicitudcambioarea.model.d.ts.map