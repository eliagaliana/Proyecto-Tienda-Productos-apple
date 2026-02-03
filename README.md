#  iStore - Catálogo Interactivo de Productos

Este proyecto es una aplicación web dinámica que simula una tienda online de productos Apple. El objetivo principal fue desarrollar la lógica de **filtrado de datos** y la manipulación del **DOM** en tiempo real mediante JavaScript.

La interfaz permite al usuario buscar productos, filtrar por características y gestionar una lista personalizada de favoritos.

## 🏗️ Funcionalidades Principales

La aplicación cuenta con tres bloques lógicos diferenciados:

- **Renderizado Dinámico:**
  - Los productos no están escritos en el HTML. Se generan automáticamente a partir de un array de objetos en JavaScript (simulando una base de datos).
- **Sistema de Filtrado Doble:**
  - 🔍 **Por Nombre:** Búsqueda en tiempo real (search bar) que actualiza la grilla mientras el usuario escribe.
  - 💰 **Por Precio:** Input (rango o numérico) que muestra solo los productos que cumplen con el presupuesto del usuario.
- **Gestión de Favoritos (Wishlist):**
  - Sección dedicada donde aparecen los productos seleccionados.
  - Botón interactivo (❤️) para agregar o quitar productos de la lista.

## 📂 Estructura del Proyecto

La organización de archivos separa la estructura, el diseño y la lógica:

- `index.html` → Contenedor principal. Incluye la barra de filtros, la grilla de productos y la sección de favoritos.
- `/css/style.css` → Estilos con diseño minimalista (inspirado en la estética Apple). Uso de **Grid** para la galería de productos.
- `/css/reset.css` → Normalización de estilos base del navegador.
- `/js/`
  - `data.js` → Contiene el array de datos (JSON) con la información de los productos (nombre, precio, imagen, categoría).
  - `productos.js` → Lógica principal: Event Listeners para los filtros y funciones para pintar el HTML.

## 🧰 Tecnologías Utilizadas

- **HTML5:** Semántica para la estructura.
- **CSS3:**
  - Diseño Responsivo (Mobile First).
  - Efectos visuales en botones y tarjetas (hover/transition).
- **JavaScript (ES6+):**
  - **Manipulación del DOM:** `createElement`, `appendChild`, `innerHTML`.
  - **Array Methods:** Uso intensivo de `.filter()` y `.forEach()` para la lógica de búsqueda.
  - **Eventos:** `click` para los favoritos.

## 📈 Resultados y Aprendizajes

- 🧠 **Lógica de Filtrado:** Implementación de filtros combinados (ej: buscar "iPhone" que cueste menos de "800€").
- 🔄 **Estado de la Aplicación:** Gestión de arrays para controlar qué se muestra en pantalla y qué está guardado en favoritos.
- 🎨 **UI/UX:** Feedback visual inmediato al usuario cuando interactúa con la tienda.

## 📝 Conclusiones

Este proyecto demuestra cómo transformar una web estática en una aplicación interactiva. **iStore** destaca por la fluidez en la búsqueda de productos y una gestión eficiente de los datos en el lado del cliente (Client-Side Rendering).

## 📧 Contacto

- **Autor:** Elia Galiana
- **LinkedIn:** www.linkedin.com/in/elia-galiana-sanabria-74992431a
- **Portofolio Web:** https://eliagaliana.github.io/elia-galiana.github.io/
