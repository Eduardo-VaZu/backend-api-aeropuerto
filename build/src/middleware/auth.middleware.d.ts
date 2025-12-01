import type { Request, Response, NextFunction } from 'express';
export interface AuthRequest extends Request {
    user?: {
        id: number;
        email: string;
        id_rol: number;
        id_area: number;
        permisos: string[];
    };
}
export declare const protect: (req: AuthRequest, res: Response, next: NextFunction) => void | Response;
//# sourceMappingURL=auth.middleware.d.ts.map