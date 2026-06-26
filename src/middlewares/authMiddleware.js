const jwt = require("jsonwebtoken");

// Verifica que el usuario envíe un token válido
const authMiddleware = (req, res, next) => {
    try {
        const authHeader = req.headers.authorization;

        // Validar formato Bearer
        if (!authHeader || !authHeader.startsWith("Bearer ")) {
            return res.status(401).json({
                message: "Token requerido (Bearer)"
            });
        }

        const token = authHeader.split(" ")[1];
        const decoded = jwt.verify(token, process.env.JWT_SECRET);
        req.user = decoded;
        next();

    } catch (error) {
        return res.status(401).json({
            message: "Token inválido"
        });
    }
};

module.exports = authMiddleware;