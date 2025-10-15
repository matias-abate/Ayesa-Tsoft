const Pedido = require('../models/Pedido');
const Producto = require('../models/Producto');

// Obtener todos los pedidos
exports.getPedidos = async (req, res) => {
  try {
    const pedidos = await Pedido.find()
      .populate('usuario', 'nombre email')
      .populate('productos.producto', 'nombre precio');
    res.json(pedidos);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Obtener un pedido por ID
exports.getPedido = async (req, res) => {
  try {
    const pedido = await Pedido.findById(req.params.id)
      .populate('usuario', 'nombre email telefono direccion')
      .populate('productos.producto', 'nombre descripcion precio');
    if (!pedido) {
      return res.status(404).json({ mensaje: 'Pedido no encontrado' });
    }
    res.json(pedido);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Obtener pedidos por usuario
exports.getPedidosByUsuario = async (req, res) => {
  try {
    const pedidos = await Pedido.find({ usuario: req.params.usuarioId })
      .populate('productos.producto', 'nombre precio');
    res.json(pedidos);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Crear un nuevo pedido
exports.createPedido = async (req, res) => {
  try {
    const { usuario, productos, direccionEnvio } = req.body;

    // Calcular el total del pedido
    let total = 0;
    const productosConPrecio = [];

    for (const item of productos) {
      const producto = await Producto.findById(item.producto);
      if (!producto) {
        return res.status(404).json({ 
          mensaje: `Producto ${item.producto} no encontrado` 
        });
      }
      if (producto.stock < item.cantidad) {
        return res.status(400).json({ 
          mensaje: `Stock insuficiente para ${producto.nombre}` 
        });
      }
      
      const subtotal = producto.precio * item.cantidad;
      total += subtotal;
      
      productosConPrecio.push({
        producto: item.producto,
        cantidad: item.cantidad,
        precioUnitario: producto.precio
      });

      // Actualizar el stock del producto
      producto.stock -= item.cantidad;
      await producto.save();
    }

    const pedido = new Pedido({
      usuario,
      productos: productosConPrecio,
      total,
      direccionEnvio
    });

    await pedido.save();
    
    const pedidoPopulado = await Pedido.findById(pedido._id)
      .populate('usuario', 'nombre email')
      .populate('productos.producto', 'nombre precio');
    
    res.status(201).json(pedidoPopulado);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
};

// Actualizar el estado de un pedido
exports.updateEstadoPedido = async (req, res) => {
  try {
    const { estado } = req.body;
    const pedido = await Pedido.findByIdAndUpdate(
      req.params.id,
      { estado },
      { new: true, runValidators: true }
    )
      .populate('usuario', 'nombre email')
      .populate('productos.producto', 'nombre precio');
    
    if (!pedido) {
      return res.status(404).json({ mensaje: 'Pedido no encontrado' });
    }
    res.json(pedido);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
};

// Eliminar un pedido
exports.deletePedido = async (req, res) => {
  try {
    const pedido = await Pedido.findByIdAndDelete(req.params.id);
    if (!pedido) {
      return res.status(404).json({ mensaje: 'Pedido no encontrado' });
    }
    res.json({ mensaje: 'Pedido eliminado correctamente' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};
