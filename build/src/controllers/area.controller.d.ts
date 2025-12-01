import type { Request, Response } from 'express';
export declare class AreaController {
    getAllAreas(_req: Request, res: Response): Promise<Response<any, Record<string, any>>>;
    getAreaById(req: Request, res: Response): Promise<Response<any, Record<string, any>> | undefined>;
    createArea(req: Request, res: Response): Promise<Response<any, Record<string, any>>>;
    updateArea(req: Request, res: Response): Promise<Response<any, Record<string, any>> | undefined>;
    deleteArea(req: Request, res: Response): Promise<Response<any, Record<string, any>> | undefined>;
}
//# sourceMappingURL=area.controller.d.ts.map