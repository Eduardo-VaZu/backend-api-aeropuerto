export class CustomError extends Error {
    statusCode;
    code;
    constructor(message, statusCode, code) {
        super(message);
        this.statusCode = statusCode;
        this.code = code;
        Object.setPrototypeOf(this, CustomError.prototype);
    }
}
export class NotFoundError extends CustomError {
    constructor(entityName = 'Recurso') {
        super(`${entityName} no encontrado.`, 404);
        Object.setPrototypeOf(this, NotFoundError.prototype);
    }
}
export class BadRequestError extends CustomError {
    constructor(message = 'Solicitud inválida. Verifique los datos.') {
        super(message, 400);
        Object.setPrototypeOf(this, BadRequestError.prototype);
    }
}
export class ConflictError extends CustomError {
    constructor(message = 'Conflicto de datos. El recurso ya existe.', code) {
        super(message, 409, code);
        Object.setPrototypeOf(this, ConflictError.prototype);
    }
}
export class ForbiddenError extends CustomError {
    constructor(message = 'Acceso denegado. Permisos insuficientes.') {
        super(message, 403);
        Object.setPrototypeOf(this, ForbiddenError.prototype);
    }
}
//# sourceMappingURL=custom.error.js.map