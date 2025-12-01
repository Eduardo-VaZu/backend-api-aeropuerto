import type { Pasajero, PasajeroCreateDTO, PasajeroUpdateDTO } from '../models/pasajero.model.js';
export declare class PasajeroRepository {
    findAll(): Promise<Pasajero[]>;
    findById(id_pasajero: number): Promise<Pasajero | null>;
    create(data: PasajeroCreateDTO): Promise<Pasajero>;
    update(id_pasajero: number, data: PasajeroUpdateDTO): Promise<Pasajero>;
    delete(id_pasajero: number): Promise<Pasajero>;
    findByDocumentoId(documento_id: string): Promise<Pasajero | null>;
}
//# sourceMappingURL=pasajero.repository.d.ts.map