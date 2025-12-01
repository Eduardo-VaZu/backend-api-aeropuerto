import type { Request, Response } from 'express';
export declare class RolController {
    getAllRoles(_req: Request, res: Response): Promise<Response<any, Record<string, any>>>;
    getRolById(req: Request, res: Response): Promise<Response<any, Record<string, any>> | undefined>;
    createRol(req: Request, res: Response): Promise<Response<any, Record<string, any>>>;
    updateRol(req: Request, res: Response): Promise<Response<any, Record<string, any>> | undefined>;
    deleteRol(req: Request, res: Response): Promise<Response<any, Record<string, any>> | undefined>;
}
//# sourceMappingURL=rol.controller.d.ts.map