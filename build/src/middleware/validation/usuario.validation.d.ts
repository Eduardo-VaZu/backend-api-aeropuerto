import type { Request, Response, NextFunction } from 'express';
export declare const handleValidationErrors: (req: Request, res: Response, next: NextFunction) => void | Response;
export declare const createUsuarioValidation: (((req: Request, res: Response, next: NextFunction) => void | Response) | import("express-validator").ValidationChain)[];
export declare const updateUsuarioValidation: (((req: Request, res: Response, next: NextFunction) => void | Response) | import("express-validator").ValidationChain)[];
//# sourceMappingURL=usuario.validation.d.ts.map