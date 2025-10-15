# API de Gestión de Pedidos

API REST para gestionar usuarios, productos y pedidos con Node.js, Express y MongoDB.

## 🚀 Características

- CRUD completo de Usuarios
- CRUD completo de Productos
- CRUD completo de Pedidos
- Relaciones entre usuarios y pedidos
- Control de stock de productos
- Cálculo automático de totales de pedidos
- **Documentación interactiva con Swagger UI**
- **Colección de Postman lista para importar**

## 📋 Requisitos Previos

- Node.js (versión 14 o superior)
- MongoDB (local o remoto)
- Postman (para probar los endpoints)

## 🔧 Instalación

1. **Instalar dependencias:**
```bash
cd api-pedidos
npm install
```

2. **Configurar variables de entorno:**
El archivo `.env` ya está creado con:
```
PORT=3000
MONGODB_URI=mongodb://localhost:27017/api-pedidos
```

3. **Asegúrate de tener MongoDB ejecutándose:**
```bash
# Si tienes MongoDB instalado localmente:
mongod
```

4. **Iniciar el servidor:**
```bash
npm start
```

O para desarrollo con auto-reinicio:
```bash
npm run dev
```

## � Acceder a la Documentación

Una vez iniciado el servidor, puedes acceder a:

- **Swagger UI (Interfaz Interactiva)**: http://localhost:3000/api-docs
- **OpenAPI JSON**: http://localhost:3000/api-docs.json
- **API Principal**: http://localhost:3000

### 🔍 Importar en Postman

1. Abre Postman
2. Click en "Import" (parte superior izquierda)
3. Selecciona el archivo `postman_collection.json` del proyecto
4. La colección se importará con todos los endpoints listos para usar
5. Puedes configurar las variables de entorno (usuario_id, producto_id, pedido_id) según los IDs que obtengas

## �📚 Endpoints de la API

### 👥 Usuarios

#### Obtener todos los usuarios
```
GET http://localhost:3000/api/usuarios
```

#### Obtener un usuario por ID
```
GET http://localhost:3000/api/usuarios/:id
```

#### Crear un nuevo usuario
```
POST http://localhost:3000/api/usuarios
Content-Type: application/json

{
  "nombre": "Juan Pérez",
  "email": "juan@example.com",
  "telefono": "123456789",
  "direccion": "Calle Principal 123"
}
```

#### Actualizar un usuario
```
PUT http://localhost:3000/api/usuarios/:id
Content-Type: application/json

{
  "nombre": "Juan Pérez Actualizado",
  "telefono": "987654321"
}
```

#### Eliminar un usuario
```
DELETE http://localhost:3000/api/usuarios/:id
```

### 📦 Productos

#### Obtener todos los productos
```
GET http://localhost:3000/api/productos
```

#### Obtener un producto por ID
```
GET http://localhost:3000/api/productos/:id
```

#### Crear un nuevo producto
```
POST http://localhost:3000/api/productos
Content-Type: application/json

{
  "nombre": "Laptop",
  "descripcion": "Laptop de alta gama",
  "precio": 1200,
  "stock": 10,
  "categoria": "Electrónica"
}
```

#### Actualizar un producto
```
PUT http://localhost:3000/api/productos/:id
Content-Type: application/json

{
  "precio": 1100,
  "stock": 15
}
```

#### Eliminar un producto
```
DELETE http://localhost:3000/api/productos/:id
```

### 🛒 Pedidos

#### Obtener todos los pedidos
```
GET http://localhost:3000/api/pedidos
```

#### Obtener un pedido por ID
```
GET http://localhost:3000/api/pedidos/:id
```

#### Obtener pedidos de un usuario
```
GET http://localhost:3000/api/pedidos/usuario/:usuarioId
```

#### Crear un nuevo pedido
```
POST http://localhost:3000/api/pedidos
Content-Type: application/json

{
  "usuario": "ID_DEL_USUARIO",
  "productos": [
    {
      "producto": "ID_DEL_PRODUCTO",
      "cantidad": 2
    }
  ],
  "direccionEnvio": "Calle Principal 123"
}
```

**Nota:** El total se calcula automáticamente y el stock se actualiza al crear el pedido.

#### Actualizar estado de un pedido
```
PATCH http://localhost:3000/api/pedidos/:id/estado
Content-Type: application/json

{
  "estado": "enviado"
}
```

Estados válidos: `pendiente`, `procesando`, `enviado`, `entregado`, `cancelado`

#### Eliminar un pedido
```
DELETE http://localhost:3000/api/pedidos/:id
```

## 🧪 Flujo de Prueba con Postman

### Opción 1: Usando Swagger UI (Recomendado)

1. Inicia el servidor: `npm start`
2. Abre tu navegador en: http://localhost:3000/api-docs
3. Verás todos los endpoints con ejemplos interactivos
4. Puedes probar directamente desde la interfaz haciendo clic en "Try it out"

### Opción 2: Usando Postman

1. **Importar la colección:**
   - Abre Postman
   - Click en "Import"
   - Selecciona `postman_collection.json`

2. **Crear un usuario:**
   - POST a `/api/usuarios` con los datos del usuario

2. **Crear productos:**
   - POST a `/api/productos` con los datos de varios productos

3. **Crear un pedido:**
   - POST a `/api/pedidos` usando el ID del usuario y los IDs de los productos
   - El sistema calculará automáticamente el total y actualizará el stock

4. **Consultar pedidos:**
   - GET a `/api/pedidos` para ver todos los pedidos
   - GET a `/api/pedidos/:id` para ver un pedido específico

5. **Actualizar estado del pedido:**
   - PATCH a `/api/pedidos/:id/estado` para cambiar el estado

## 📁 Estructura del Proyecto

```
api-pedidos/
├── src/
│   ├── config/
│   │   └── database.js         # Configuración de MongoDB
│   ├── controllers/
│   │   ├── usuarioController.js
│   │   ├── productoController.js
│   │   └── pedidoController.js
│   ├── models/
│   │   ├── Usuario.js
│   │   ├── Producto.js
│   │   └── Pedido.js
│   ├── routes/
│   │   ├── usuarios.js
│   │   ├── productos.js
│   │   └── pedidos.js
│   └── app.js                  # Servidor principal
├── .env                        # Variables de entorno
├── .gitignore
└── package.json
```

## 🔐 Variables de Entorno

- `PORT`: Puerto del servidor (por defecto: 3000)
- `MONGODB_URI`: URI de conexión a MongoDB

## 🛠️ Tecnologías Utilizadas

- **Node.js**: Runtime de JavaScript
- **Express**: Framework web
- **MongoDB**: Base de datos NoSQL
- **Mongoose**: ODM para MongoDB
- **CORS**: Middleware para permitir peticiones desde otros orígenes
- **dotenv**: Manejo de variables de entorno

## 📝 Notas

- Los pedidos incluyen población automática de datos de usuarios y productos
- El stock de productos se actualiza automáticamente al crear pedidos
- Todos los modelos incluyen timestamps (createdAt, updatedAt)
- Se valida stock disponible antes de crear un pedido

## 🐛 Solución de Problemas

**MongoDB no conecta:**
- Verifica que MongoDB esté ejecutándose
- Verifica la URI en el archivo `.env`

**Error de puerto en uso:**
- Cambia el puerto en el archivo `.env`

**Error al instalar dependencias:**
- Elimina `node_modules` y `package-lock.json`
- Ejecuta `npm install` nuevamente
