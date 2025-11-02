# Blog de Noticias - Proyecto Web

Un blog de noticias moderno, minimalista y totalmente responsive con carrusel interactivo, sistema de filtrado por categorías y páginas de detalle de noticias.

## 🚀 Inicio Rápido

Simplemente abre el archivo `index.html` en tu navegador. ¡No necesitas ningún servidor!

Los datos de noticias están embebidos directamente en el JavaScript, por lo que todo funciona sin configuración adicional.

## 📁 Estructura del Proyecto

```
.
├── index.html          # Página principal
├── detalle.html        # Página de detalle de noticias
├── styles.css          # Estilos y diseño responsive
├── script.js           # Lógica del carrusel, filtrado y navegación (con datos embebidos)
├── detalle.js          # Lógica de la página de detalle
├── assets/
│   ├── fonts/          # Fuentes personalizadas (Maximum Voltage)
│   └── images/         # Imágenes locales
└── README.md           # Este archivo
```

## ✨ Características

### Diseño y UX
- ✅ Diseño moderno y minimalista
- ✅ Totalmente responsive (móvil, tablet, desktop)
- ✅ Hero section con efectos de olas animadas
- ✅ Fuente personalizada "Maximum Voltage" para el logo
- ✅ Animaciones y transiciones suaves con cubic-bezier
- ✅ Efectos hover elegantes en todos los elementos interactivos

### Funcionalidades
- ✅ Carrusel de últimas noticias con auto-play y controles manuales
- ✅ Sistema de filtrado por categorías con chips animados
- ✅ Páginas de detalle de noticias con diseño minimalista
- ✅ Navegación completa entre secciones (Inicio, Noticias, Sobre el Autor)
- ✅ Navegación móvil con menú hamburguesa animado
- ✅ Sección "Sobre el Autor" con imagen y enlace a LinkedIn

### Técnicas
- ✅ Accesibilidad (ARIA, navegación por teclado)
- ✅ HTML válido según estándar W3C
- ✅ SEO optimizado con meta tags
- ✅ Loading states y manejo de errores
- ✅ URLs amigables con parámetros de consulta

## 🎨 Tecnologías

- **HTML5** semántico
- **CSS3** (Grid, Flexbox, Variables CSS, Animaciones, Keyframes)
- **JavaScript ES6+** (DOM API, Intersection Observer, History API)
- **Fuentes**: Google Fonts (Inter, Playfair Display) + Fuente personalizada (Maximum Voltage)

## 🎯 Navegación

- **Página Principal** (`index.html`): Listado de noticias con carrusel y filtros
- **Página de Detalle** (`detalle.html`): Vista completa de cada noticia con imagen destacada y contenido completo
- Las noticias se pueden abrir haciendo click en cualquier parte de la tarjeta o en el botón "Leer más"

## 📝 Notas

- Las imágenes se cargan desde Unsplash (URLs externas)
- Los datos de noticias están embebidos directamente en `script.js` y `detalle.js` (no se usa archivo JSON)
- Compatible con todos los navegadores modernos
- No requiere servidor, funciona directamente abriendo el HTML
- El proyecto usa solo archivos estáticos (HTML, CSS, JS)

## 🔧 Desarrollo

### Modificar Noticias

Para agregar o modificar noticias, edita el array `NOTICIAS` en:
- `script.js` (para la página principal)
- `detalle.js` (para la página de detalle)

Cada noticia debe tener la siguiente estructura:
```javascript
{
    "id": 1,
    "titulo": "Título de la noticia",
    "descripcionCorta": "Descripción breve...",
    "descripcion": "Descripción completa...",
    "imagen": "URL de la imagen",
    "categoria": "Nombre de la categoría",
    "fecha": "2025-01-28",
    "autor": "Nombre del autor",
    "vistas": 1250
}
```

### Personalización

- **Colores**: Modifica las variables CSS en `styles.css` (líneas iniciales)
- **Fuentes**: Los enlaces a Google Fonts están en `<head>` de cada HTML
- **Imágenes**: Puedes reemplazar las imágenes en `assets/images/` o usar URLs externas

## 📄 Licencia

Este proyecto es para uso educativo.

---

**Desarrollado por** Raúl Hidalgo Calvo - Project Manager IT | Angular Tech Lead

