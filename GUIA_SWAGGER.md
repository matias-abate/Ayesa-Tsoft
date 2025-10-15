# 🚀 GUÍA RÁPIDA - API de Pedidos con Swagger

## ✅ ¿Qué se ha instalado?

### Dependencias agregadas:
- ✅ `swagger-ui-express` - Interfaz visual interactiva para la API
- ✅ `swagger-jsdoc` - Generación de documentación OpenAPI desde comentarios

## 📍 URLs Importantes

### 🌐 Servidor Principal
```
http://localhost:3000
```

### 📖 Documentación Swagger (OpenAPI)
```
http://localhost:3000/api-docs
```
**Aquí puedes ver y PROBAR todos los endpoints directamente desde el navegador**

### 📄 JSON de OpenAPI
```
http://localhost:3000/api-docs.json
```

## 🎯 Cómo usar Swagger UI

1. **Iniciar el servidor:**
   ```bash
   cd api-pedidos
   npm start
   ```

2. **Abrir Swagger en el navegador:**
   - Ir a: http://localhost:3000/api-docs
   
3. **Probar endpoints:**
   - Expande cualquier endpoint (ej: POST /api/usuarios)
   - Click en "Try it out"
   - Edita el JSON de ejemplo
   - Click en "Execute"
   - Ver la respuesta en tiempo real

## 📮 Cómo importar en Postman

### Método 1: Importar archivo JSON
1. Abre Postman
2. Click en "Import" (esquina superior izquierda)
3. Selecciona el archivo `postman_collection.json`
4. ¡Listo! Todos los endpoints estarán disponibles

### Método 2: Importar desde OpenAPI
1. Abre Postman
2. Click en "Import"
3. Selecciona "Link"
4. Pega: `http://localhost:3000/api-docs.json`
5. Click en "Continue" e "Import"

## 📋 Estructura de archivos creados/modificados

```
api-pedidos/
├── src/
│   ├── config/
│   │   └── swagger.js               ✨ NUEVO - Configuración OpenAPI
│   ├── routes/
│   │   ├── usuarios.js              🔄 ACTUALIZADO - Con documentación JSDoc
│   │   ├── productos.js             🔄 ACTUALIZADO - Con documentación JSDoc
│   │   └── pedidos.js               🔄 ACTUALIZADO - Con documentación JSDoc
│   └── app.js                       🔄 ACTUALIZADO - Integra Swagger UI
├── postman_collection.json          ✨ NUEVO - Colección para Postman
└── README.md                        🔄 ACTUALIZADO - Con info de Swagger
```

## 🎨 Características de Swagger UI

✅ **Visualización clara** de todos los endpoints  
✅ **Agrupados por categorías**: Usuarios, Productos, Pedidos  
✅ **Ejemplos de request/response** para cada endpoint  
✅ **Pruebas en vivo** sin salir del navegador  
✅ **Validación de esquemas** automática  
✅ **Descarga de OpenAPI JSON** para importar en otras herramientas  

## 🔥 Endpoints disponibles

### 👥 USUARIOS
- `GET /api/usuarios` - Listar todos
- `GET /api/usuarios/:id` - Obtener uno
- `POST /api/usuarios` - Crear nuevo
- `PUT /api/usuarios/:id` - Actualizar
- `DELETE /api/usuarios/:id` - Eliminar

### 📦 PRODUCTOS
- `GET /api/productos` - Listar todos
- `GET /api/productos/:id` - Obtener uno
- `POST /api/productos` - Crear nuevo
- `PUT /api/productos/:id` - Actualizar
- `DELETE /api/productos/:id` - Eliminar

### 🛒 PEDIDOS
- `GET /api/pedidos` - Listar todos
- `GET /api/pedidos/:id` - Obtener uno
- `GET /api/pedidos/usuario/:usuarioId` - Pedidos por usuario
- `POST /api/pedidos` - Crear nuevo
- `PATCH /api/pedidos/:id/estado` - Actualizar estado
- `DELETE /api/pedidos/:id` - Eliminar

## 💡 Tips útiles

### Para Swagger UI:
- Los endpoints con 🟢 son GET (solo lectura)
- Los endpoints con 🟡 son POST/PUT/PATCH (escritura)
- Los endpoints con 🔴 son DELETE
- Puedes ver los modelos de datos en "Schemas" al final

### Para Postman:
- Usa las variables de colección para guardar IDs
- Ejemplo: Crea un usuario, copia su `_id` y pégalo en la variable `usuario_id`
- Así puedes reutilizar los IDs en otros endpoints

## 🐛 Solución de problemas

**Swagger no carga:**
- Verifica que el servidor esté corriendo
- Revisa la consola por errores de sintaxis en los archivos de rutas

**"Cannot read package.json":**
- Asegúrate de estar en el directorio correcto: `cd api-pedidos`

**MongoDB no conecta:**
- Inicia MongoDB localmente: `mongod`
- O actualiza la URI en `.env` con MongoDB Atlas

## 🎯 Próximos pasos recomendados

1. ✅ Abre Swagger UI y familiarízate con la interfaz
2. ✅ Crea un usuario de prueba
3. ✅ Crea algunos productos
4. ✅ Crea un pedido con los IDs anteriores
5. ✅ Importa la colección en Postman
6. ✅ Prueba todos los endpoints

## 📞 Soporte

Si tienes dudas sobre:
- **Swagger**: Documentación en https://swagger.io/docs/
- **Postman**: Guías en https://learning.postman.com/
- **Esta API**: Revisa el README.md principal

---

**¡Todo listo para demostrar la API! 🚀**
