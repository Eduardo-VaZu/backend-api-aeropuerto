import type { EstadoRepository } from "../repositories/estado.repository.js";
import type { Estado, EstadoCreateDTO, EstadoUpdateDTO } from "../models/estado.model.js";
export declare class EstadoService {
    private estadoRepository;
    constructor(estadoRepository: EstadoRepository);
    getAllEstados(): Promise<Estado[]>;
    getEstadoById(id_estado: number): Promise<Estado>;
    createEstado(data: EstadoCreateDTO): Promise<Estado>;
    updateEstado(id_estado: number, data: EstadoUpdateDTO): Promise<Estado>;
    deleteEstado(id_estado: number): Promise<Estado>;
}
//# sourceMappingURL=estado.service.d.ts.map