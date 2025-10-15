const swaggerJsdoc = require('swagger-jsdoc');

const options = {
  definition: {
    openapi: '3.0.0',
    info: {
      title: 'API de Gestión de Pedidos',
      version: '1.0.0',
      description: 'API REST para gestionar usuarios, productos y pedidos',
      contact: {
        name: 'Soporte API',
        email: 'soporte@example.com'
      }
    },
    servers: [
      {
        url: 'http://localhost:3000',
        description: 'Servidor de desarrollo'
      }
    ],
    tags: [
      {
        name: 'Usuarios',
        description: 'Operaciones relacionadas con usuarios'
      },
      {
        name: 'Productos',
        description: 'Operaciones relacionadas con productos'
      },
      {
        name: 'Pedidos',
        description: 'Operaciones relacionadas con pedidos'
      }
    ],
    components: {
      schemas: {
        Usuario: {
          type: 'object',
          required: ['nombre', 'email'],
          properties: {
            _id: {
              type: 'string',
              description: 'ID del usuario'
            },
            nombre: {
              type: 'string',
              description: 'Nombre completo del usuario'
            },
            email: {
              type: 'string',
              format: 'email',
              description: 'Email del usuario'
            },
            telefono: {
              type: 'string',
              description: 'Teléfono del usuario'
            },
            direccion: {
              type: 'string',
              description: 'Dirección del usuario'
            },
            createdAt: {
              type: 'string',
              format: 'date-time'
            },
            updatedAt: {
              type: 'string',
              format: 'date-time'
            }
          }
        },
        Producto: {
          type: 'object',
          required: ['nombre', 'precio', 'stock'],
          properties: {
            _id: {
              type: 'string',
              description: 'ID del producto'
            },
            nombre: {
              type: 'string',
              description: 'Nombre del producto'
            },
            descripcion: {
              type: 'string',
              description: 'Descripción del producto'
            },
            precio: {
              type: 'number',
              minimum: 0,
              description: 'Precio del producto'
            },
            stock: {
              type: 'number',
              minimum: 0,
              description: 'Stock disponible'
            },
            categoria: {
              type: 'string',
              description: 'Categoría del producto'
            },
            createdAt: {
              type: 'string',
              format: 'date-time'
            },
            updatedAt: {
              type: 'string',
              format: 'date-time'
            }
          }
        },
        Pedido: {
          type: 'object',
          required: ['usuario', 'productos', 'direccionEnvio'],
          properties: {
            _id: {
              type: 'string',
              description: 'ID del pedido'
            },
            usuario: {
              type: 'string',
              description: 'ID del usuario que realiza el pedido'
            },
            productos: {
              type: 'array',
              items: {
                type: 'object',
                properties: {
                  producto: {
                    type: 'string',
                    description: 'ID del producto'
                  },
                  cantidad: {
                    type: 'number',
                    minimum: 1
                  },
                  precioUnitario: {
                    type: 'number'
                  }
                }
              }
            },
            total: {
              type: 'number',
              description: 'Total del pedido'
            },
            estado: {
              type: 'string',
              enum: ['pendiente', 'procesando', 'enviado', 'entregado', 'cancelado'],
              description: 'Estado del pedido'
            },
            direccionEnvio: {
              type: 'string',
              description: 'Dirección de envío'
            },
            createdAt: {
              type: 'string',
              format: 'date-time'
            },
            updatedAt: {
              type: 'string',
              format: 'date-time'
            }
          }
        },
        Error: {
          type: 'object',
          properties: {
            error: {
              type: 'string',
              description: 'Mensaje de error'
            },
            mensaje: {
              type: 'string',
              description: 'Mensaje descriptivo'
            }
          }
        }
      }
    }
  },
  apis: ['./src/routes/*.js']
};

const swaggerSpec = swaggerJsdoc(options);

module.exports = swaggerSpec;
