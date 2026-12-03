// Importa jsonwebtoken para verificar los tokens recibidos.
const jwt = require('jsonwebtoken')

// Middleware que protege las rutas mediante autenticación JWT.
const verificarToken = (req, res, next) => {

    // Obtiene el encabezado de autorización de la solicitud.
    const authorization = req.headers.authorization

    // Comprueba que exista el encabezado y tenga el formato Bearer.
    if (!authorization || !authorization.startsWith('Bearer ')) {
        return res.status(401).json({
            mensaje: 'Acceso denegado. Se requiere un token'
        })
    }

    // Extrae el token del encabezado Authorization.
    const token = authorization.split(' ')[1]

    try {
        // Verifica que el token sea válido usando la clave secreta.
        const datosUsuario = jwt.verify(token, process.env.JWT_SECRET)

        // Guarda los datos del usuario para utilizarlos en la ruta protegida.
        req.usuario = datosUsuario

        // Permite continuar con la ejecución de la solicitud.
        next()

    } catch (error) {
        // Rechaza tokens inválidos o vencidos.
        return res.status(401).json({
            mensaje: 'Token invalido o expirado'
        })
    }
}

// Exporta el middleware para proteger las rutas.
module.exports = verificarToken