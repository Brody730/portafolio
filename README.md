# Portafolio Web Personal - Brody730

¡Bienvenido/a a mi portafolio web!

Este proyecto es una página dinámica desarrollada en HTML, CSS y JavaScript puro. Su objetivo principal es mostrar mis habilidades como desarrollador/a web y presentarme ante posibles empleadores de forma visual y llamativa.

## ✨ Características

- Diseño dinámico e interactivo
- Alta carga de CSS y JavaScript para una experiencia atractiva
- Módulo para cargar, visualizar y editar mi CV directamente desde la página
- Preparado para futuras integraciones o mejoras personales

## 🎯 Propósito

Este sitio fue creado como un proyecto personal para:

- Mostrar mi creatividad y habilidades técnicas
- Tener un espacio digital que funcione como carta de presentación
- Presentar mi currículum de forma editable y accesible desde cualquier dispositivo

## 📋 Uso del repositorio

- El código está disponible para referencia y aprendizaje. No reutilices textos, imágenes ni datos personales sin autorización.
- Si clonas o reutilizas el proyecto (excluyendo la información personal), agrégate en `humans.txt` dentro de la sección **Usuarios Autorizados** y mantén al creador como primera entrada.
- Cualquier publicación o demo basada en este repositorio debe atribuir claramente a Cesar Jozet Cruz Ramirez y enlazar a este repositorio.

## 🚫 Licencia

Este proyecto se distribuye bajo la **Licencia de Uso Personalizada — Portafolio de Cesar Jozet Cruz Ramirez**.

Lee el archivo [LICENSE](LICENSE) para conocer los permisos, condiciones y restricciones vigentes.

---

© 2025 Brody730. Todos los derechos reservados.

## 🎨 Diseño

- **Identidad:** rosa mexicano (`#e4007c`), azul tinta (`#0f1e3d`) y amarillo (`#ffc233`), con la tipografía Bricolage Grotesque.
- **Estilos:** todo vive en [`css/brand.css`](css/brand.css) (colores, botones, navegación, pie y cada página). `projects.html` agrega `css/projects-showcase.css` y `cv.html` agrega `css/cv-style.css`.
- **Comportamiento:** [`js/site.js`](js/site.js) maneja el menú móvil, la barra al hacer scroll y la animación de la portada.

## 🗂️ Cómo agregar o editar un proyecto

Todos los proyectos salen de un solo archivo: [`js/projects-data.js`](js/projects-data.js).

1. Copia uno de los objetos del arreglo `window.PROJECTS` y cambia sus datos.
2. Pon las capturas en `assets/images/projects/` (WebP, ~1280 px de ancho; las de celular con `type: 'mobile'`).
3. Con `featured: true` el proyecto aparece como caso de estudio en `projects.html` y en el inicio.
4. Si la demo se puede abrir dentro de un iframe, pon `embed: true` para que salga la pestaña **Demo en vivo**.

`projects.html#id-del-proyecto` abre directo la vista previa de ese proyecto (sirve para compartir un enlace).
