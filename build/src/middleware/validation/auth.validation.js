import { body, validationResult } from 'express-validator';
const isFieldValidationError = (err) => {
    return err.type === 'field';
};
export const handleValidationErrors = (req, res, next) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
        const formattedErrors = errors.array()
            .filter(isFieldValidationError)
            .map((err) => ({
            param: err.path,
            message: err.msg
        }));
        return res.status(400).json({ errors: formattedErrors });
    }
    next();
};
export const loginValidation = [
    body('email')
        .exists().withMessage('El email es obligatorio.')
        .isEmail().withMessage('El email debe ser una dirección de correo válida.')
        .normalizeEmail(),
    body('password')
        .exists().withMessage('La contraseña es obligatoria.')
        .isLength({ min: 8 }).withMessage('La contraseña debe tener al menos 8 caracteres.'),
    handleValidationErrors
];
//# sourceMappingURL=auth.validation.js.map