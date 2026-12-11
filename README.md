# Catálogo web - Mercado Uno

## 1. Abrir el proyecto
1. Descomprime `tienda_catalogo.zip`.
2. Abre Visual Studio Code.
3. Selecciona **File > Open Folder** y abre la carpeta `tienda_catalogo`.
4. Abre `index.html` en el navegador. Puedes instalar la extensión **Live Server** en VS Code y elegir **Open with Live Server**.

## 2. Cambiar nombre y WhatsApp
Abre `js/app.js` y modifica:

```js
const STORE = {
  name: "MERCADO UNO",
  whatsapp: "50300000000",
  phone: ""
};
```

- `name`: nombre de tu negocio.
- `whatsapp`: tu número completo con código de país, solo números. Para El Salvador empieza con 503.
- No pongas `+`, espacios ni guiones.

## 3. Poner tus fotografías
Copia tus imágenes dentro de la carpeta `images`.
Luego abre `js/productos.js` y cambia los productos de ejemplo. Ejemplo:

```js
{
  id: 5,
  name: "Laptop Lenovo",
  category: "Tecnología",
  price: 450,
  description: "Laptop en excelente estado. Consulta especificaciones.",
  image: "images/laptop-lenovo.jpg",
  status: "Disponible"
}
```

El nombre del archivo en `image` debe coincidir exactamente con el nombre de tu foto.
Categorías sugeridas: Tecnología, Ropa y calzado, Hogar y mobiliario, Vehículos y repuestos, Electrónica, Herramientas, Otros.

## 4. Importante sobre los mensajes
- Los botones de WhatsApp funcionan al configurar tu número.
- Esta primera versión es un catálogo estático: no guarda mensajes en una base de datos ni tiene panel privado.
- Un formulario que reciba mensajes y los almacene requiere un servicio/backend adicional. Lo podemos agregar en una segunda etapa, sin necesidad de implementar pagos.

## 5. Antes de publicar
Reemplaza todos los productos, el nombre y el número de ejemplo. Prueba los enlaces y revisa las fotos en móvil y computadora.
