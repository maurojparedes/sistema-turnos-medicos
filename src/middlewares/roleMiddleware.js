// Restringe acceso según el rol recibido
const roleMiddleware = (role) => {
    return (req, res, next) => {

        if (!req.user) {
            return res.status(401).json({
                message: "No autenticado"
            });
        }

        if (req.user.role !== role) {
            return res.status(403).json({
                message: "Acceso denegado"
            });
        }

        next();
    };
};

module.exports = roleMiddleware;