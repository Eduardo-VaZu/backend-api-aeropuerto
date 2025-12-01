import type { Area } from '../models/area.model.js';
export declare class AreaRepository {
    findAll(): Promise<Area[]>;
    findById(id_area: number): Promise<Area | null>;
    create(data: Omit<Area, 'id_area'>): Promise<Area>;
    update(id_area: number, data: Partial<Omit<Area, 'id_area'>>): Promise<Area>;
    delete(id_area: number): Promise<Area>;
}
//# sourceMappingURL=area.repository.d.ts.map