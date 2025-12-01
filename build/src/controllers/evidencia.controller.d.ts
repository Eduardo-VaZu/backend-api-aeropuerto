import type { Response } from 'express';
import type { AuthRequest } from '../middleware/auth.middleware.js';
export declare class EvidenciaController {
    createEvidencia(req: AuthRequest, res: Response): Promise<Response<any, Record<string, any>>>;
    getEvidenciasByTicketId(req: AuthRequest, res: Response): Promise<Response<any, Record<string, any>> | undefined>;
    deleteEvidencia(req: AuthRequest, res: Response): Promise<Response<any, Record<string, any>> | undefined>;
}
//# sourceMappingURL=evidencia.controller.d.ts.map