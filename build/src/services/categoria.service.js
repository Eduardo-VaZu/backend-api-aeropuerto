import { BadRequestError, NotFoundError, ConflictError } from "../errors/custom.error.js";
export class CategoriaService {
    categoriaRepository;
    areaRepository;
    constructor(categoriaRepository, areaRepository) {
        this.categoriaRepository = categoriaRepository;
        this.areaRepository = areaRepository;
    }
    async getAllCategorias() {
        return this.categoriaRepository.findAll();
    }
    async getCategoriaById(id_categoria) {
        const categoria = await this.categoriaRepository.findById(id_categoria);
        if (!categoria) {
            throw new NotFoundError(`Categoría con ID ${id_categoria}`);
        }
        return categoria;
    }
    async validateArea(id_area) {
        const area = await this.areaRepository.findById(id_area);
        if (!area) {
            throw new BadRequestError(`El ID de Área por defecto ${id_area} no existe.`);
        }
    }
    async createCategoria(data) {
        if (!data.nombre_categoria || data.nombre_categoria.trim() === '') {
            throw new BadRequestError("El nombre de la categoría es obligatorio.");
        }
        if (!data.id_area_default) {
            throw new BadRequestError("El ID de área por defecto es obligatorio.");
        }
        await this.validateArea(data.id_area_default);
        try {
            return await this.categoriaRepository.create(data);
        }
        catch (error) {
            if (error.code === 'P2002' && error.meta?.target.includes('nombre_categoria')) {
                throw new ConflictError("Ya existe una categoría con ese nombre.", 'P2002');
            }
            throw error;
        }
    }
    async updateCategoria(id_categoria, data) {
        await this.getCategoriaById(id_categoria);
        if (data.id_area_default) {
            await this.validateArea(data.id_area_default);
        }
        if (data.nombre_categoria?.trim() === '') {
            throw new BadRequestError("El nombre de la categoría no puede estar vacío.");
        }
        try {
            return await this.categoriaRepository.update(id_categoria, data);
        }
        catch (error) {
            if (error.code === 'P2002' && error.meta?.target.includes('nombre_categoria')) {
                throw new ConflictError("Ya existe una categoría con ese nombre.", 'P2002');
            }
            throw error;
        }
    }
    async deleteCategoria(id_categoria) {
        return this.categoriaRepository.delete(id_categoria);
    }
}
//# sourceMappingURL=categoria.service.js.map