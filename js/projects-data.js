/* ================================================================
   DATOS DE PROYECTOS
   Una sola fuente para projects.html (y los destacados del inicio).
   Para agregar un proyecto: copia un objeto, cambia los datos y pon
   sus capturas en assets/images/projects/.

   Campos:
     id          identificador único (se usa en la URL: projects.html#id)
     featured    true = aparece como caso de estudio grande
     categories  web | producto | movil | backend
     gallery     capturas; type "mobile" se muestra en marco de celular
     links       demo / repo / download (deja fuera los que no apliquen)
     embed       true si la demo se puede ver dentro del portafolio (iframe)
     privateRepo true si el código es privado (se muestra un candado)
   ================================================================ */
const IMG = 'assets/images/projects/';

window.PROJECTS = [
    {
        id: 'live-stage',
        featured: true,
        title: 'Live Stage Assistant',
        kicker: 'Software para ministerios de alabanza',
        tagline: 'Detecta el tono que se está cantando, sugiere acordes, proyecta letras y separa pistas. Web + app de escritorio para Windows, macOS y Linux.',
        year: '2026',
        status: 'En producción',
        accent: '#f5a524',
        categories: ['producto', 'web'],
        role: 'Producto completo: idea, diseño, frontend, audio, escritorio y despliegue',
        summary: 'Un músico en el escenario necesita saber en qué tono va la canción, qué acordes siguen y que la letra avance sola. Live Stage Assistant escucha el micrófono, detecta la nota en tiempo real, deduce la tonalidad y muestra los acordes transportados. Además proyecta letras (tipo OpenLP), trae himnario y Biblia sin internet, separa instrumentos de una canción con IA y se controla desde el celular con un QR.',
        highlights: [
            'Detección de tono en tiempo real con AudioWorklet y algoritmo YIN',
            'Proyección a segunda pantalla con PowerPoint, PDF y OpenLyrics',
            'Separación de pistas con IA (Demucs) y letra tipo karaoke',
            'Control remoto desde el celular vía QR y modo banda / JAM con Supabase',
            'Instaladores para Windows, macOS y Linux generados con GitHub Actions'
        ],
        stack: ['React 18', 'TypeScript', 'Vite', 'Tauri 2 (Rust)', 'Web Audio', 'Supabase', 'Python', 'PWA'],
        cover: IMG + 'live-stage-escenario.webp',
        gallery: [
            { src: IMG + 'live-stage-escenario.webp', alt: 'Escenario: nota en vivo detectada desde el micrófono' },
            { src: IMG + 'live-stage-proyeccion.webp', alt: 'Proyección de letras y diapositivas' },
            { src: IMG + 'live-stage-pistas.webp', alt: 'Separación de pistas desde YouTube o multitrack' },
            { src: IMG + 'live-stage-inicio.webp', alt: 'Inicio con todas las secciones de la app' },
            { src: IMG + 'live-stage-movil.webp', alt: 'Versión móvil del escenario', type: 'mobile' }
        ],
        links: {
            demo: 'https://autotune-nu.vercel.app',
            repo: 'https://github.com/Brody730/Autotune',
            download: 'https://github.com/Brody730/Autotune/releases/latest'
        },
        embed: true
    },
    {
        id: 'carrera-emmanuel-3k',
        featured: true,
        title: 'Carrera Emmanuel 3K',
        kicker: 'PWA offline-first para un evento real',
        tagline: 'Inscripciones, circuito en 3D, GPS sin señal, números con QR y caja para organizadores. Todo funciona en el celular aunque no haya internet.',
        year: '2026',
        status: 'En producción',
        accent: '#ff1a2e',
        categories: ['producto', 'movil', 'web'],
        role: 'Desarrollo full stack, diseño de la experiencia y despliegue',
        summary: 'Una carrera comunitaria de 3 km necesitaba organizar inscripciones, pagos en efectivo, playeras y el día del evento, con corredores que muchas veces no tienen señal. La app guarda todo en el teléfono y sincroniza sola cuando vuelve el internet.',
        highlights: [
            'Circuito real en 3D (Three.js) con la salida y meta en el templo',
            'Modo carrera sin señal: flecha en cada giro, vibración y aviso de fuera de ruta',
            'Inscripción con correo, Google o Facebook y número con QR para imprimir',
            'Panel de organizadores: caja, paquetes por talla, patrocinadores y moderación',
            'Pruebas con Vitest e integración continua en GitHub Actions'
        ],
        stack: ['React 18', 'TypeScript', 'Three.js', 'Supabase', 'PWA', 'Service Worker', 'Vitest', 'Vercel'],
        cover: IMG + 'carrera-inicio.webp',
        gallery: [
            { src: IMG + 'carrera-inicio.webp', alt: 'Portada con el circuito en 3D' },
            { src: IMG + 'carrera-circuito.webp', alt: 'Práctica del circuito con GPS' },
            { src: IMG + 'carrera-movil.webp', alt: 'Vista móvil de la app', type: 'mobile' }
        ],
        links: {
            demo: 'https://carrera-emmanuel-3k.vercel.app'
        },
        privateRepo: true,
        embed: true
    },
    {
        id: 'abarrosmart',
        featured: true,
        title: 'AbarroSmart',
        kicker: 'Punto de venta con IA para tienditas',
        tagline: 'POS, inventario y marketplace para tiendas de abarrotes mexicanas. Escáner de código de barras, conteo de inventario por foto con IA y pedidos a domicilio.',
        year: '2026',
        status: 'Demo funcional',
        accent: '#e0a43a',
        categories: ['producto', 'web', 'movil'],
        role: 'Producto completo: frontend, base de datos, IA y despliegue',
        summary: 'Las tienditas de la esquina llevan el inventario en libreta. AbarroSmart les da un punto de venta táctil, inventario con autocompletado de productos y un marketplace para que sus clientes pidan con entrega o para recoger, con un costo de operación de $0.',
        highlights: [
            'Escáner de código de barras en tiempo real (móvil y escritorio) con modo venta continua',
            'Conteo de inventario por foto: la IA dice qué hay en el estante y cuánto',
            'Reportes del día, ganancia, top 5 y sugerencias de reabastecimiento con IA',
            'Login multitenant para negocios y clientes, pedidos delivery y pick-up',
            'Infraestructura 100 % gratuita: Vercel, Supabase y Groq'
        ],
        stack: ['React', 'Vite', 'Supabase', 'Groq (IA)', 'ZXing', 'Open Food Facts', 'Vercel Functions'],
        cover: IMG + 'abarrosmart-inicio.webp',
        gallery: [
            { src: IMG + 'abarrosmart-inicio.webp', alt: 'Landing de AbarroSmart' },
            { src: IMG + 'abarrosmart-movil.webp', alt: 'Versión móvil', type: 'mobile' }
        ],
        links: {
            demo: 'https://abarrosmart.vercel.app'
        },
        privateRepo: true,
        embed: true
    },
    {
        id: 'cheskoretos',
        featured: true,
        title: 'ChesKoretos',
        kicker: 'App de lealtad y gamificación para un negocio',
        tagline: 'PWA para un negocio local de bebidas: menú, ruleta de premios, retos, arcade, tarjeta de sellos con QR, Google Wallet y notificaciones push.',
        year: '2026',
        status: 'En producción',
        accent: '#ff7a00',
        categories: ['producto', 'web', 'movil'],
        role: 'Desarrollo full stack, base de datos y despliegue',
        summary: 'Un negocio de bebidas en el parque quería que la gente regresara. ChesKoretos convierte cada visita en un juego: gira la ruleta, cumple retos en familia, junta sellos en tu CheskoCard y recibe avisos cuando hay promociones.',
        highlights: [
            'Tarjeta de lealtad con QR que el negocio escanea para validar sellos',
            'Pase de Google Wallet firmado con JWT desde una función serverless',
            'Notificaciones push reales (Web Push + VAPID) disparadas por webhooks de la base de datos',
            'Lógica sensible en funciones RPC de Postgres, no en el navegador',
            'PWA instalable con Service Worker y caché offline'
        ],
        stack: ['JavaScript', 'Supabase (Postgres)', 'Vercel Functions', 'Node.js', 'Web Push', 'Google Wallet API', 'PWA'],
        cover: IMG + 'cheskoretos-inicio.webp',
        gallery: [
            { src: IMG + 'cheskoretos-inicio.webp', alt: 'Portada de ChesKoretos' },
            { src: IMG + 'cheskoretos-ruleta.webp', alt: 'Ruleta de premios' },
            { src: IMG + 'cheskoretos-menu.webp', alt: 'Menú de bebidas' },
            { src: IMG + 'cheskoretos-arcade.webp', alt: 'Arcade con tabla de puntos' },
            { src: IMG + 'cheskoretos-movil.webp', alt: 'Vista móvil', type: 'mobile' }
        ],
        links: {
            demo: 'https://cheskoretos.vercel.app',
            repo: 'https://github.com/Brody730/cheskoretos'
        },
        embed: true
    },
    {
        id: 'biblioteca-biblica-3d',
        featured: true,
        title: 'Biblioteca Bíblica 3D',
        kicker: 'Recurso educativo gratuito',
        tagline: 'Los 66 libros de la Biblia para ver en 3D, imprimir y armar. Con lotería, sopas de letras y pirinola para el ministerio infantil.',
        year: '2026',
        status: 'Publicado',
        accent: '#a3262a',
        categories: ['web'],
        role: 'Diseño, ilustración, desarrollo y PDFs imprimibles',
        summary: 'Maestros de escuela dominical necesitaban material para enseñar los libros de la Biblia. Cada libro tiene su propio dibujo, una cita, un dato curioso y una plantilla para armarlo en 3D. Todo se puede imprimir desde el navegador o descargar en PDF.',
        highlights: [
            'Visor 3D de cada libro que se gira con el dedo o el mouse',
            'Librero con búsqueda y filtros por sección',
            'Impresión por libro, sección o rango en hoja carta',
            'Juegos imprimibles: lotería (66 cartas, 16 tablas), 6 sopas de letras y pirinola con 330 preguntas',
            'Sitio estático rápido publicado en GitHub Pages'
        ],
        stack: ['HTML', 'CSS 3D', 'JavaScript', 'Print CSS', 'PDF', 'GitHub Pages'],
        cover: IMG + 'biblioteca-inicio.webp',
        gallery: [
            { src: IMG + 'biblioteca-inicio.webp', alt: 'Librero con los 66 libros' },
            { src: IMG + 'biblioteca-libro.webp', alt: 'Visor 3D del libro de Daniel' },
            { src: IMG + 'biblioteca-loteria.webp', alt: 'Lotería bíblica imprimible' },
            { src: IMG + 'biblioteca-movil.webp', alt: 'Vista móvil', type: 'mobile' }
        ],
        links: {
            demo: 'https://brody730.github.io/biblioteca-biblica-3d/',
            repo: 'https://github.com/Brody730/biblioteca-biblica-3d'
        },
        embed: true
    },

    /* ---------------- Resto de proyectos ---------------- */
    {
        id: 'erp-prospectos',
        title: 'ERP de distribución + PWA de ventas',
        kicker: 'Trabajo para empresa',
        tagline: 'Mantenimiento y extensión de un ERP empresarial en PHP, y una PWA mobile-first para que los vendedores de campo trabajen sus prospectos desde el celular.',
        year: '2026',
        status: 'En producción',
        accent: '#3b82f6',
        categories: ['backend', 'movil'],
        role: 'Desarrollador del ERP y de la PWA',
        summary: 'El ERP de la empresa no estaba pensado para usarse desde el celular. Construí una PWA independiente que se conecta al ERP por un puente, sin tocar el código heredado: agenda del día, prospectos, un asistente por etapas con cámara para adjuntar evidencia y funcionamiento offline.',
        highlights: [
            'PWA instalable con Service Worker y pantalla offline',
            'Asistente por etapas (A-D) con captura de fotos y subida de adjuntos',
            'Integración con el ERP heredado sin modificarlo',
            'Despliegue y operación en servidor Linux de producción'
        ],
        stack: ['PHP', 'MySQL / MariaDB', 'JavaScript', 'PWA', 'Linux'],
        cover: IMG + 'prospectos-movil.webp',
        coverType: 'mobile',
        gallery: [
            { src: IMG + 'prospectos-movil.webp', alt: 'Inicio de la PWA de prospectos', type: 'mobile' }
        ],
        links: {
            repo: 'https://github.com/Brody730/prospectos-pwa'
        },
        note: 'El ERP es código privado de la empresa; aquí solo se muestra la PWA.'
    },
    {
        id: 'lana',
        title: 'Lana',
        kicker: 'Finanzas personales',
        tagline: 'Dashboard web para controlar ingresos y gastos, con captura rápida desde un bot de Telegram y exportación a Excel.',
        year: '2026',
        status: 'Funcional',
        accent: '#e8b64c',
        categories: ['backend', 'web'],
        role: 'Backend, frontend y bot',
        summary: 'Anotar gastos tiene que ser tan fácil como mandar un mensaje. Con Lana escribes "GASTE 500 EN TACOS" en Telegram y aparece en tu dashboard con su categoría.',
        highlights: [
            'API REST con FastAPI, autenticación con JWT y contraseñas con bcrypt',
            'Bot de Telegram con webhook para registrar movimientos en lenguaje natural',
            'Resumen de ingresos, egresos, balance y gastos por categoría',
            'Exportación a Excel con openpyxl'
        ],
        stack: ['Python', 'FastAPI', 'SQLAlchemy', 'SQLite', 'JWT', 'Telegram Bot API', 'Chart.js'],
        cover: IMG + 'lana-dashboard.webp',
        gallery: [
            { src: IMG + 'lana-dashboard.webp', alt: 'Dashboard con resumen y gastos por categoría (datos de ejemplo)' },
            { src: IMG + 'lana-login.webp', alt: 'Inicio de sesión' },
            { src: IMG + 'lana-movil.webp', alt: 'Vista móvil', type: 'mobile' }
        ],
        links: {},
        privateRepo: true
    },
    {
        id: 'mal',
        title: 'MAL: respaldo automático de celulares',
        kicker: 'Infraestructura y Linux',
        tagline: 'Respalda fotos y videos del celular a la computadora cada 30 minutos, desde cualquier red y sin abrir puertos en el router.',
        year: '2026',
        status: 'En uso',
        accent: '#38bdf8',
        categories: ['backend'],
        role: 'Arquitectura y scripts',
        summary: 'El celular abre un túnel SSH reverso hacia un VPS en AWS; la computadora llega al celular a través de ese puente y sincroniza con rsync. Tres scripts de Bash configuran todo.',
        highlights: [
            'Túnel reverso permanente con autossh desde Termux',
            'VPS en AWS EC2 como puente, solo con el puerto 22 abierto',
            'Sincronización con rsync vía ProxyJump desde WSL',
            'Soporta varios celulares, cada uno con su propio puerto'
        ],
        stack: ['Bash', 'SSH', 'autossh', 'rsync', 'AWS EC2', 'Termux', 'WSL'],
        cover: IMG + 'mal-arquitectura.webp',
        gallery: [
            { src: IMG + 'mal-arquitectura.webp', alt: 'Arquitectura: celular, VPS y PC' }
        ],
        links: {
            repo: 'https://github.com/Brody730/mal'
        }
    },
    {
        id: 'bugtracker',
        title: 'BugTracker',
        kicker: 'Mesa de ayuda interna',
        tagline: 'Sistema de tickets con roles (cliente, desarrollador y manager), proyectos, historial y dashboard ejecutivo.',
        year: '2026',
        status: 'Funcional',
        accent: '#4f46e5',
        categories: ['backend', 'web'],
        role: 'Desarrollo full stack',
        summary: 'Para dejar de reportar fallas por WhatsApp: cada reporte tiene área, canal (ERP, red, equipo), prioridad, responsable y fecha límite, y el manager ve el avance de todo en un tablero.',
        highlights: [
            'Roles y permisos: cliente, desarrollador y manager',
            'Tickets con prioridad, estado, adjuntos, comentarios e historial',
            'Dashboard con críticos abiertos y progreso por proyecto',
            'Protección CSRF y contraseñas con bcrypt'
        ],
        stack: ['PHP 8', 'MySQL', 'Tailwind CSS', 'Alpine.js'],
        cover: IMG + 'bugtracker-dashboard.webp',
        gallery: [
            { src: IMG + 'bugtracker-dashboard.webp', alt: 'Dashboard del manager (datos de ejemplo)' },
            { src: IMG + 'bugtracker-login.webp', alt: 'Inicio de sesión' }
        ],
        links: {
            repo: 'https://github.com/Brody730/bugtracker'
        }
    },
    {
        id: 'cotizador',
        title: 'CotizadorPro',
        kicker: 'Cotizaciones en línea',
        tagline: 'Los clientes se registran, configuran el servicio que necesitan y reciben su cotización en PDF por correo.',
        year: '2025',
        status: 'Terminado',
        accent: '#059669',
        categories: ['web', 'backend'],
        role: 'Desarrollo full stack',
        summary: 'Sistema para generar y gestionar cotizaciones de servicios digitales con registro de usuarios, recuperación de contraseña y panel para ver el historial.',
        highlights: [
            'Generación automática de PDF con TCPDF',
            'Envío de correos con PHPMailer',
            'Recuperación de contraseña con tokens que expiran',
            'Protección contra inyección SQL y validación de entradas'
        ],
        stack: ['PHP', 'MySQL', 'TCPDF', 'PHPMailer'],
        cover: IMG + 'cotizador-inicio.webp',
        gallery: [
            { src: IMG + 'cotizador-inicio.webp', alt: 'Página de inicio' }
        ],
        links: {
            demo: 'https://jozetrairez.infinityfree.me/cotizaciones/',
            repo: 'https://github.com/Brody730/cotizaciones'
        }
    },
    {
        id: 'tlatec',
        title: 'TLATEC · Teteocan Technologies',
        kicker: 'Freelance en equipo',
        tagline: 'Landing page de paquetes de servicios digitales para una empresa de tecnología, con tabla comparativa y modales por servicio.',
        year: '2025',
        status: 'Publicado',
        accent: '#14b8a6',
        categories: ['web'],
        role: 'Frontend en equipo',
        summary: 'Primera etapa de la landing de Teteocan. El trabajo continuó en un repositorio privado de la empresa; este repo queda como referencia.',
        highlights: [
            'Diseño responsive para móvil, tablet y escritorio',
            'Tabla comparativa de 4 paquetes y modal por servicio',
            'Botón flotante de WhatsApp y animaciones en hover'
        ],
        stack: ['HTML', 'CSS', 'JavaScript', 'Bootstrap'],
        cover: IMG + 'tlatec-landing.webp',
        gallery: [
            { src: IMG + 'tlatec-landing.webp', alt: 'Landing de TLATEC' }
        ],
        links: {
            demo: 'https://tlatec.teteocan.com',
            repo: 'https://github.com/Brody730/teteocan-landing-page'
        }
    },
    {
        id: 'bison-grill',
        title: 'Bison Grill · Comandas',
        kicker: 'App para meseros',
        tagline: 'Toma de pedidos para un restaurante: login del mesero, selección de mesa, menú por categorías y comanda final.',
        year: '2025',
        status: 'Demo funcional',
        accent: '#f97316',
        categories: ['web'],
        role: 'Frontend',
        summary: 'Demo en React para agilizar la toma de órdenes en piso: el mesero elige la mesa, arma la comanda por categorías y la puede editar antes de enviarla.',
        highlights: [
            'Flujo completo: login, mesa, menú, comanda y edición',
            'La orden se conserva en localStorage si se recarga la página',
            'Publicado en Vercel'
        ],
        stack: ['React 19', 'Vite', 'CSS', 'Vercel'],
        cover: IMG + 'bison-comandas.webp',
        gallery: [
            { src: IMG + 'bison-comandas.webp', alt: 'Selección de mesa y comanda' }
        ],
        links: {
            demo: 'https://demobisson.vercel.app',
            repo: 'https://github.com/Brody730/demobisson'
        },
        embed: true,
        demoHint: 'Usuario: mesero · Contraseña: 1234'
    },
    {
        id: 'sisper',
        title: 'SISPER · Gestión de personal',
        kicker: 'Proyecto académico',
        tagline: 'Sistema para registrar personal, cargar datos desde CSV, consultarlos en tablas y generar reportes en PDF.',
        year: '2024',
        status: 'Terminado',
        accent: '#0ea5e9',
        categories: ['backend', 'web'],
        role: 'Desarrollo backend y frontend',
        summary: 'Proyecto académico enfocado en una necesidad real: dejar de capturar a mano los datos del personal. Se importan desde CSV, se validan y se exportan como reporte.',
        highlights: [
            'Importación de datos desde archivos CSV',
            'Registro y consulta de personal en tablas',
            'Generación de reportes en PDF con FPDF'
        ],
        stack: ['PHP', 'MySQL', 'JavaScript', 'FPDF', 'Bootstrap'],
        cover: IMG + 'sisper-login.webp',
        gallery: [
            { src: IMG + 'sisper-login.webp', alt: 'Inicio de sesión' },
            { src: IMG + 'sisper-dashboard.webp', alt: 'Panel principal' }
        ],
        links: {
            repo: 'https://github.com/Brody730/sisper1'
        }
    },
    {
        id: 'katpage',
        title: 'El Poder del Arte en la Infancia',
        kicker: 'Blog',
        tagline: 'Blog con carrusel, publicaciones y páginas de contacto, sobre la importancia del arte en el desarrollo infantil.',
        year: '2025',
        status: 'Terminado',
        accent: '#8b5cf6',
        categories: ['web'],
        role: 'Frontend',
        summary: 'Sitio de contenido con plantilla de blog adaptada: portada con carrusel, lista de publicaciones y páginas de cada post.',
        highlights: [
            'Carrusel de portada y lista de publicaciones',
            'Páginas de entrada, acerca de y contacto',
            'Diseño responsive con Bootstrap'
        ],
        stack: ['HTML', 'CSS', 'Bootstrap', 'JavaScript'],
        cover: IMG + 'katpage-blog.webp',
        gallery: [
            { src: IMG + 'katpage-blog.webp', alt: 'Portada del blog' }
        ],
        links: {
            repo: 'https://github.com/Brody730/katpage2'
        }
    },
    {
        id: 'fur-mariel',
        title: 'Real Fur Mariel',
        kicker: 'App móvil personal',
        tagline: 'App en Flutter con carrusel de fotos y un contador que calcula el tiempo transcurrido desde una fecha especial.',
        year: '2026',
        status: 'En desarrollo',
        accent: '#e11d48',
        categories: ['movil'],
        role: 'Proyecto personal',
        summary: 'Proyecto para practicar Flutter de punta a punta: estado con providers, pantallas, servicios y compilación para Android, iOS, web y escritorio.',
        highlights: [
            'Arquitectura por capas: models, providers, screens, services y widgets',
            'Carrusel de fotos con zoom y contador de tiempo en vivo',
            'Un solo código para Android, iOS, web y escritorio'
        ],
        stack: ['Flutter', 'Dart', 'Provider', 'Firebase Messaging'],
        icon: 'fas fa-mobile-alt',
        gallery: [],
        links: {
            repo: 'https://github.com/Brody730/Real_fur_mariel'
        }
    }
];

window.PROJECT_CATEGORIES = [
    { id: 'all', label: 'Todos', icon: 'fas fa-layer-group' },
    { id: 'web', label: 'Web', icon: 'fas fa-globe' },
    { id: 'movil', label: 'Móvil / PWA', icon: 'fas fa-mobile-alt' },
    { id: 'backend', label: 'Backend e infraestructura', icon: 'fas fa-server' }
];
