export const authorizeDynamic = (requiredPermissionName) => {
    return (req, res, next) => {
        if (!req.user || !req.user.permisos) {
            return res.status(403).json({ message: 'Acceso denegado. Permisos de usuario no disponibles.' });
        }
        const hasPermission = req.user.permisos.includes(requiredPermissionName);
        if (hasPermission) {
            next();
        }
        else {
            return res.status(403).json({
                message: `Acceso denegado. Requiere el permiso: ${requiredPermissionName}.`
            });
        }
    };
};
//# sourceMappingURL=authorize.middleware.js.map