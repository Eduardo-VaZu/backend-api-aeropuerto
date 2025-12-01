import type { Estado, EstadoCreateDTO, EstadoUpdateDTO } from '../models/estado.model.js';
export declare class EstadoRepository {
    findAll(): Promise<Estado[]>;
    findById(id_estado: number): Promise<Estado | null>;
    create(data: EstadoCreateDTO): Promise<Estado>;
    update(id_estado: number, data: EstadoUpdateDTO): Promise<Estado>;
    delete(id_estado: number): Promise<Estado>;
    findByName(nombre_estado: string): Promise<Estado | null>;
}
//# sourceMappingURL=estado.repository.d.ts.map