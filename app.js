// Importa las dependencias necesarias para iniciar la API.
require('dotenv').config()
const express = require('express')
const mongoose = require('mongoose')

// Importa las rutas de autenticación y productos.
const authRoutes = require('./routes/authRoutes')
const productoRoutes = require('./routes/productoRoutes')

// Inicializa la aplicación Express.
const app = express()

// Define el puerto desde las variables de entorno.
const PORT = process.env.PORT || 3000

// Permite recibir y procesar datos en formato JSON.
app.use(express.json())

// Conecta las rutas de autenticación.
app.use('/auth', authRoutes)

// Conecta las rutas de productos.
app.use('/productos', productoRoutes)

// Verifica que las variables de entorno estén configuradas.
if (!process.env.MONGODB_URI || !process.env.JWT_SECRET) {
    console.error('Faltan variables de entorno en el archivo .env')
    process.exit(1)
}

// Conecta la aplicación con MongoDB y luego inicia el servidor.
mongoose.connect(process.env.MONGODB_URI)
    .then(() => {
        console.log('Conexión exitosa con MongoDB')

        app.listen(PORT, () => {
            console.log(`Servidor ejecutándose en http://localhost:${PORT}`)
        })
    })
    .catch((error) => {
        console.error('Error al conectar con MongoDB:', error.message)
        process.exit(1)
    })