import type { Response } from 'express';
import type { AuthRequest } from '../middleware/auth.middleware.js';
export declare class LiberacionController {
    createLiberacion(req: AuthRequest, res: Response): Promise<Response<any, Record<string, any>>>;
    getLiberacionesByTicketId(req: AuthRequest, res: Response): Promise<Response<any, Record<string, any>> | undefined>;
    getAllLiberaciones(_req: AuthRequest, res: Response): Promise<Response<any, Record<string, any>>>;
    deleteLiberacion(req: AuthRequest, res: Response): Promise<Response<any, Record<string, any>> | undefined>;
}
//# sourceMappingURL=liberacion.controller.d.ts.map