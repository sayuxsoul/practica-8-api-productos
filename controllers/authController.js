// Importa las librerías necesarias para las contraseñas y los tokens JWT.
const bcrypt = require('bcryptjs')
const jwt = require('jsonwebtoken')

// Importa el modelo de usuarios de MongoDB.
const Usuario = require('../models/Usuario')

// Registra un usuario nuevo en la base de datos.
const registrarUsuario = async (req, res) => {
    try {
        const { nombre, email, password } = req.body

        // Verifica que todos los campos estén completos.
        if (!nombre?.trim() || !email?.trim() || !password) {
            return res.status(400).json({
                mensaje: 'Todos los campos son obligatorios'
            })
        }

        // Normaliza el correo para evitar duplicados por mayúsculas.
        const emailNormalizado = email.trim().toLowerCase()

        // Comprueba si ya existe una cuenta con ese correo.
        const usuarioExistente = await Usuario.findOne({
            email: emailNormalizado
        })

        if (usuarioExistente) {
            return res.status(409).json({
                mensaje: 'El correo electrónico ya está registrado'
            })
        }

        // Encripta la contraseña antes de guardarla.
        const passwordEncriptada = await bcrypt.hash(password, 10)

        // Guarda el nuevo usuario en MongoDB.
        const usuario = await Usuario.create({
            nombre: nombre.trim(),
            email: emailNormalizado,
            password: passwordEncriptada
        })

        // Devuelve los datos públicos, sin incluir la contraseña.
        return res.status(201).json({
            mensaje: 'Usuario registrado correctamente',
            usuario: {
                _id: usuario._id,
                nombre: usuario.nombre,
                email: usuario.email
            }
        })

    } catch (error) {
        // Maneja también posibles duplicados detectados por MongoDB.
        if (error.code === 11000) {
            return res.status(409).json({
                mensaje: 'El correo electrónico ya está registrado'
            })
        }

        console.error('Error al registrar usuario:', error)

        return res.status(500).json({
            mensaje: 'Error interno al registrar el usuario'
        })
    }
}

// Inicia sesión y genera un token JWT para el usuario.
const iniciarSesion = async (req, res) => {
    try {
        const { email, password } = req.body

        // Comprueba que se hayan enviado las credenciales.
        if (!email?.trim() || !password) {
            return res.status(400).json({
                mensaje: 'El correo y la contraseña son obligatorios'
            })
        }

        // Busca al usuario por su correo electrónico.
        const usuario = await Usuario.findOne({
            email: email.trim().toLowerCase()
        })

        // Utiliza el mismo mensaje si el usuario no existe o la clave falla.
        if (!usuario) {
            return res.status(401).json({
                mensaje: 'Credenciales invalidas'
            })
        }

        // Compara la contraseña recibida con el hash almacenado.
        const passwordValida = await bcrypt.compare(
            password,
            usuario.password
        )

        if (!passwordValida) {
            return res.status(401).json({
                mensaje: 'Credenciales invalidas'
            })
        }

        // Genera un token con el identificador del usuario y una duración de una hora.
        const token = jwt.sign(
            { id: usuario._id },
            process.env.JWT_SECRET,
            { expiresIn: '1h' }
        )

        // Devuelve el token y los datos públicos del usuario.
        return res.status(200).json({
            mensaje: 'Login exitoso',
            token,
            usuario: {
                _id: usuario._id,
                nombre: usuario.nombre,
                email: usuario.email
            }
        })

    } catch (error) {
        console.error('Error al iniciar sesión:', error)

        return res.status(500).json({
            mensaje: 'Error interno al iniciar sesión'
        })
    }
}

// Exporta las funciones para utilizarlas en las rutas de autenticación.
module.exports = {
    registrarUsuario,
    iniciarSesion
}