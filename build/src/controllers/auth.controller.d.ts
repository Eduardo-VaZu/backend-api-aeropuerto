import type { Request, Response } from 'express';
export interface AuthRequest extends Request {
    user?: {
        id: number;
        email: string;
        id_rol: number;
        id_area: number;
        permisos: string[];
    };
}
export declare class AuthController {
    login(req: Request, res: Response): Promise<Response>;
    getProfile(req: AuthRequest, res: Response): Promise<Response>;
    logout(req: AuthRequest, res: Response): Promise<Response>;
    refresh(req: Request, res: Response): Promise<Response>;
}
//# sourceMappingURL=auth.controller.d.ts.map