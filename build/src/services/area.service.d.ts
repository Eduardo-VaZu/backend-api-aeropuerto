import type { AreaRepository } from "../repositories/area.repository.js";
import type { Area } from "../models/area.model.js";
export declare class AreaService {
    private areaRepository;
    constructor(areaRepository: AreaRepository);
    getAllAreas(): Promise<Area[]>;
    getAreaById(id_area: number): Promise<Area>;
    createArea(data: Omit<Area, 'id_area'>): Promise<Area>;
    updateArea(id_area: number, data: Partial<Omit<Area, 'id_area'>>): Promise<Area>;
    deleteArea(id_area: number): Promise<Area>;
}
//# sourceMappingURL=area.service.d.ts.map