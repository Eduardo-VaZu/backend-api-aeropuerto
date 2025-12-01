export declare class CustomError extends Error {
    statusCode: number;
    code: string | undefined;
    constructor(message: string, statusCode: number, code?: string);
}
export declare class NotFoundError extends CustomError {
    constructor(entityName?: string);
}
export declare class BadRequestError extends CustomError {
    constructor(message?: string);
}
export declare class ConflictError extends CustomError {
    constructor(message?: string, code?: string);
}
export declare class ForbiddenError extends CustomError {
    constructor(message?: string);
}
//# sourceMappingURL=custom.error.d.ts.map