import type { Response, NextFunction } from 'express';
import type { AuthRequest } from './auth.middleware.js';
export declare const authorizeDynamic: (requiredPermissionName: string) => (req: AuthRequest, res: Response, next: NextFunction) => void | Response;
//# sourceMappingURL=authorize.middleware.d.ts.map