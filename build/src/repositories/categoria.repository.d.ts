import type { Categoria, CategoriaCreateDTO, CategoriaUpdateDTO } from '../models/categoria.model.js';
export declare class CategoriaRepository {
    findAll(): Promise<Categoria[]>;
    findById(id_categoria: number): Promise<Categoria | null>;
    create(data: CategoriaCreateDTO): Promise<Categoria>;
    update(id_categoria: number, data: CategoriaUpdateDTO): Promise<Categoria>;
    delete(id_categoria: number): Promise<Categoria>;
}
//# sourceMappingURL=categoria.repository.d.ts.map