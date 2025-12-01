import type { CategoriaRepository } from "../repositories/categoria.repository.js";
import type { AreaRepository } from "../repositories/area.repository.js";
import type { Categoria, CategoriaCreateDTO, CategoriaUpdateDTO } from "../models/categoria.model.js";
export declare class CategoriaService {
    private categoriaRepository;
    private areaRepository;
    constructor(categoriaRepository: CategoriaRepository, areaRepository: AreaRepository);
    getAllCategorias(): Promise<Categoria[]>;
    getCategoriaById(id_categoria: number): Promise<Categoria>;
    private validateArea;
    createCategoria(data: CategoriaCreateDTO): Promise<Categoria>;
    updateCategoria(id_categoria: number, data: CategoriaUpdateDTO): Promise<Categoria>;
    deleteCategoria(id_categoria: number): Promise<Categoria>;
}
//# sourceMappingURL=categoria.service.d.ts.map