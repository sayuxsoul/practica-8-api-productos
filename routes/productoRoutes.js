// Importa Express para definir las rutas de productos.
const express = require('express')
const router = express.Router()

// Importa el middleware que verifica los tokens JWT.
const verificarToken = require('../middlewares/auth')

// Importa las funciones del controlador de productos.
const {
    obtenerProductos,
    obtenerProductoPorId,
    crearProducto,
    actualizarProducto,
    eliminarProducto
} = require('../controllers/productoController')

// Rutas públicas: permiten consultar productos sin iniciar sesión.
router.get('/', obtenerProductos)
router.get('/:id', obtenerProductoPorId)

// Rutas protegidas: requieren un token JWT válido.
router.post('/', verificarToken, crearProducto)
router.put('/:id', verificarToken, actualizarProducto)
router.delete('/:id', verificarToken, eliminarProducto)

// Exporta las rutas para utilizarlas en app.js.
module.exports = router