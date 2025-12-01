import type { Request, Response } from 'express';
export declare class CategoriaController {
    getAll(_req: Request, res: Response): Promise<void>;
    getById(req: Request, res: Response): Promise<void>;
    create(req: Request, res: Response): Promise<void>;
    update(req: Request, res: Response): Promise<void>;
    remove(req: Request, res: Response): Promise<Response<any, Record<string, any>> | void>;
}
//# sourceMappingURL=categoria.controller.d.ts.map