// Importa Express para crear las rutas de autenticación.
const express = require('express')
const router = express.Router()

// Importa las funciones de registro e inicio de sesión.
const {
    registrarUsuario,
    iniciarSesion
} = require('../controllers/authController')

// Ruta para registrar un usuario nuevo.
router.post('/registro', registrarUsuario)

// Ruta para iniciar sesión y obtener un token JWT.
router.post('/login', iniciarSesion)

// Exporta las rutas para utilizarlas en app.js.
module.exports = router