import type { Request, Response, NextFunction } from 'express';
export declare const handleValidationErrors: (req: Request, res: Response, next: NextFunction) => void | Response;
export declare const createAreaValidation: (import("express-validator").ValidationChain | ((req: Request, res: Response, next: NextFunction) => void | Response))[];
export declare const updateAreaValidation: (import("express-validator").ValidationChain | ((req: Request, res: Response, next: NextFunction) => void | Response))[];
//# sourceMappingURL=area.validation.d.ts.map