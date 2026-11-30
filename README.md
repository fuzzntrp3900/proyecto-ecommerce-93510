# 🧩 HCS e-commerce

**Helix Carriers & Sleeves (HCS)** es una tienda online  que ofrece bolsos, carteras, estuches y artículos de viaje confeccionados en cuero de alta calidad y costuras reforzadas. Nuestros productos son muy resistentes para que puedas portar tus pertenencias de forma segura a donde sea que vayas.
## 🛠️ Tecnologias Implementadas:

- 🎨[Bootstrap5](https://getbootstrap.com/)
- 📦 **[React Icons](https://react-icons.github.io/react-icons/)** 
## 🎛️ Componentes:

- **Navbar:** contiene el brand de la tienda, las categorias y el carrito con el contador de items.
- **CartWidget:** componente que representa el carrito y el badge de conteo de items.
- **ItemListContainer:** es el contenedor principal que almacena el titulo de la app y proximamente el listado de productos.
- **ItemList:** componente que se encarga de la logica para cargar el listado de productos mock. Se utilizaron los estados loading, products, error.
- **Item:** componente tipo card que muestra nombre, imagen y precio de producto.
- **ItemDetailContainer:** contenedor encargado de gestionar la vista de detalle de un producto individual mediante el hook `useProduct`, manejando los estados `data`, `loading` y `error`.
- **ItemDetail:** componente de presentación que muestra la información completa del producto elegido (galería de imágenes, descripción, precio, stock y contador).
## ⚙️ Arquitectura y Lógica de Datos:

Para simular la petición a una base de datos o API externa, los datos se obtienen de forma asíncrona desde `src/mocks/products.js`:

**1.Promesas (`Promise`):**
- `getProducts`   Facilita obtener el catálogo de productos. Se aplica un retraso simulado de **2 segundos (2000 ms)** antes de responder.
- `getProductById` Filtra un product obteniendo  los datos (`resolve`) o capturando un error con reject.

**2-Hooks Personalizados:** 
- `useProduct`: recibe como parámetro el `id` del producto, ejecuta la petición asíncrona y administra los estados `data`, `loading` y `error` para entregar la información lista al contenedor.
## 🚀 Configuracion/Ejecución:

1. clonar el repositorio:
```bash
git clone https://github.com/fuzzntrp3900/proyecto-ecommerce-93510.git
```

2. instalar las dependencias:
```bash
#instala la carpeta node_modules para correr el proyecto
npm install
```

3. ejecutarlo:
```bash
#abre el enlace local del proyecto en el navegador
npm start 
```
