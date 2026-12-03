
// Importa Mongoose para definir el esquema del usuario.
const mongoose = require('mongoose')

// Define la estructura de los usuarios que se guardarán en MongoDB.
const usuarioSchema = new mongoose.Schema({

    // Nombre del usuario. Es un campo obligatorio.
    nombre: {
        type: String,
        required: true,
        trim: true
    },

    // Correo electrónico obligatorio y único para cada usuario.
    email: {
        type: String,
        required: true,
        unique: true,
        lowercase: true,
        trim: true
    },

    // Contraseña del usuario. Se almacenará encriptada con bcryptjs.
    password: {
        type: String,
        required: true
    }
})

// Crea y exporta el modelo para utilizarlo en los controladores.
module.exports = mongoose.model('Usuario', usuarioSchema)
