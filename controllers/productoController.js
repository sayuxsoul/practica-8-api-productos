// Importa el modelo de productos de MongoDB.
const Producto = require('../models/Producto')

// Obtiene todos los productos registrados.
const obtenerProductos = async (req, res) => {
    try {
        const productos = await Producto.find()

        return res.status(200).json(productos)

    } catch (error) {
        console.error('Error al obtener productos:', error)

        return res.status(500).json({
            mensaje: 'Error al obtener los productos'
        })
    }
}

// Obtiene un producto específico mediante su ID.
const obtenerProductoPorId = async (req, res) => {
    try {
        const producto = await Producto.findById(req.params.id)

        if (!producto) {
            return res.status(404).json({
                mensaje: 'Producto no encontrado'
            })
        }

        return res.status(200).json(producto)

    } catch (error) {
        return res.status(400).json({
            mensaje: 'ID de producto invalido'
        })
    }
}

// Registra un producto nuevo en la base de datos.
const crearProducto = async (req, res) => {
    try {
        const nuevoProducto = new Producto(req.body)

        const productoGuardado = await nuevoProducto.save()

        return res.status(201).json(productoGuardado)

    } catch (error) {
        console.error('Error al crear producto:', error)

        return res.status(400).json({
            mensaje: 'No se pudo crear el producto',
            error: error.message
        })
    }
}

// Actualiza los datos de un producto existente.
const actualizarProducto = async (req, res) => {
    try {
        const productoActualizado = await Producto.findByIdAndUpdate(
            req.params.id,
            req.body,
            {
                new: true,
                runValidators: true
            }
        )

        if (!productoActualizado) {
            return res.status(404).json({
                mensaje: 'Producto no encontrado'
            })
        }

        return res.status(200).json(productoActualizado)

    } catch (error) {
        console.error('Error al actualizar producto:', error)

        return res.status(400).json({
            mensaje: 'No se pudo actualizar el producto',
            error: error.message
        })
    }
}

// Elimina un producto mediante su ID.
const eliminarProducto = async (req, res) => {
    try {
        const productoEliminado = await Producto.findByIdAndDelete(
            req.params.id
        )

        if (!productoEliminado) {
            return res.status(404).json({
                mensaje: 'Producto no encontrado'
            })
        }

        return res.status(200).json({
            mensaje: 'Producto eliminado correctamente',
            producto: productoEliminado
        })

    } catch (error) {
        console.error('Error al eliminar producto:', error)

        return res.status(400).json({
            mensaje: 'No se pudo eliminar el producto'
        })
    }
}

// Exporta las funciones para conectarlas con las rutas.
module.exports = {
    obtenerProductos,
    obtenerProductoPorId,
    crearProducto,
    actualizarProducto,
    eliminarProducto
}