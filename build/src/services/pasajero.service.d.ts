import type { PasajeroRepository } from "../repositories/pasajero.repository.js";
import type { Pasajero, PasajeroCreateDTO, PasajeroUpdateDTO } from "../models/pasajero.model.js";
export declare class PasajeroService {
    private pasajeroRepository;
    constructor(pasajeroRepository: PasajeroRepository);
    getAllPasajeros(): Promise<Pasajero[]>;
    getPasajeroById(id_pasajero: number): Promise<Pasajero>;
    getPasajeroByDocumentoId(documento_id: string): Promise<Pasajero | null>;
    createPasajero(data: PasajeroCreateDTO): Promise<Pasajero>;
    updatePasajero(id_pasajero: number, data: PasajeroUpdateDTO): Promise<Pasajero>;
    deletePasajero(id_pasajero: number): Promise<Pasajero>;
}
//# sourceMappingURL=pasajero.service.d.ts.map