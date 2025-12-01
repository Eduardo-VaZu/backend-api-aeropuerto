import type { Request, Response, NextFunction } from 'express';
export declare const handleValidationErrors: (req: Request, res: Response, next: NextFunction) => void | Response;
export declare const createRolValidation: (import("express-validator").ValidationChain | ((req: Request, res: Response, next: NextFunction) => void | Response))[];
export declare const updateRolValidation: (import("express-validator").ValidationChain | ((req: Request, res: Response, next: NextFunction) => void | Response))[];
//# sourceMappingURL=rol.validation.d.ts.map