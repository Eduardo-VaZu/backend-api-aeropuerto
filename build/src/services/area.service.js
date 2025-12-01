import { BadRequestError, NotFoundError } from "../errors/custom.error.js";
export class AreaService {
    areaRepository;
    constructor(areaRepository) {
        this.areaRepository = areaRepository;
    }
    async getAllAreas() {
        return this.areaRepository.findAll();
    }
    async getAreaById(id_area) {
        const Area = await this.areaRepository.findById(id_area);
        if (!Area) {
            throw new NotFoundError('Area con ID ${id_area}');
        }
        return Area;
    }
    async createArea(data) {
        if (!data.nombre_area || data.nombre_area.trim() === '') {
            throw new BadRequestError('El nombre del Area es obligatorio.');
        }
        return this.areaRepository.create(data);
    }
    async updateArea(id_area, data) {
        await this.getAreaById(id_area);
        return this.areaRepository.update(id_area, data);
    }
    async deleteArea(id_area) {
        return this.areaRepository.delete(id_area);
    }
}
//# sourceMappingURL=area.service.js.map