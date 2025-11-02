// ============================================
// Datos de Noticias (compartido con script.js)
// ============================================
const NOTICIAS = {
    "noticias": [
        {
            "id": 1,
            "titulo": "Revolución en la Inteligencia Artificial: Nuevos Modelos de Lenguaje",
            "descripcionCorta": "Los últimos avances en IA están transformando la forma en que interactuamos con la tecnología.",
            "descripcion": "Los investigadores han presentado nuevos modelos de lenguaje que superan todas las expectativas anteriores. Estos sistemas son capaces de entender contextos complejos, generar contenido creativo y asistir en tareas profesionales de manera nunca antes vista. La tecnología está siendo adoptada en sectores como la educación, la medicina y el entretenimiento.",
            "imagen": "https://images.unsplash.com/photo-1677442136019-21780ecad995?w=800&h=600&fit=crop",
            "categoria": "Tecnología",
            "fecha": "2025-01-28",
            "autor": "Ana García",
            "vistas": 1250
        },
        {
            "id": 2,
            "titulo": "Sostenibilidad: El Futuro de las Energías Renovables",
            "descripcionCorta": "El mundo se dirige hacia un futuro más verde con innovaciones en energía sostenible.",
            "descripcion": "La transición energética está en marcha. Nuevos proyectos de energía solar y eólica están surgiendo en todo el mundo, ofreciendo soluciones más eficientes y económicas. Los expertos predicen que para 2030, más del 50% de la energía mundial provendrá de fuentes renovables. Este cambio no solo beneficia al medio ambiente, sino que también crea millones de nuevos empleos.",
            "imagen": "https://images.unsplash.com/photo-1466611653911-95081537e5b7?w=800&h=600&fit=crop",
            "categoria": "Medio Ambiente",
            "fecha": "2025-01-27",
            "autor": "Carlos Martínez",
            "vistas": 980
        },
        {
            "id": 3,
            "titulo": "Innovaciones en Medicina: Tratamientos Personalizados",
            "descripcionCorta": "La medicina personalizada está revolucionando el tratamiento de enfermedades.",
            "descripcion": "Los avances en genómica y biotecnología están permitiendo el desarrollo de tratamientos personalizados basados en el perfil genético de cada paciente. Esta aproximación está mostrando resultados prometedores en el tratamiento del cáncer, enfermedades raras y condiciones crónicas. Los médicos ahora pueden adaptar los tratamientos específicamente para cada individuo, mejorando significativamente los resultados.",
            "imagen": "https://images.unsplash.com/photo-1559757148-5c350d0d3c56?w=800&h=600&fit=crop",
            "categoria": "Salud",
            "fecha": "2025-01-26",
            "autor": "Dr. Laura Sánchez",
            "vistas": 1450
        },
        {
            "id": 4,
            "titulo": "Arte Digital: NFT y el Nuevo Renacimiento Creativo",
            "descripcionCorta": "El arte digital está redefiniendo el mercado del arte contemporáneo.",
            "descripcion": "Los NFTs (Tokens No Fungibles) continúan evolucionando, ofreciendo nuevas formas para que los artistas monetizen su trabajo y los coleccionistas adquieran arte digital autenticado. Galerías virtuales, exposiciones inmersivas y nuevos formatos creativos están emergiendo, creando un ecosistema vibrante para el arte en la era digital.",
            "imagen": "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=800&h=600&fit=crop",
            "categoria": "Arte",
            "fecha": "2025-01-25",
            "autor": "María Fernández",
            "vistas": 890
        },
        {
            "id": 5,
            "titulo": "Deportes: Los Juegos Olímpicos del Futuro",
            "descripcionCorta": "La tecnología está transformando cómo experimentamos los eventos deportivos.",
            "descripcion": "Los próximos Juegos Olímpicos incorporarán tecnologías de realidad aumentada, análisis de datos en tiempo real y experiencias de visualización inmersivas. Los atletas están utilizando análisis avanzados para mejorar su rendimiento, mientras que los espectadores pueden disfrutar de ángulos de cámara únicos y estadísticas detalladas mediante aplicaciones móviles.",
            "imagen": "https://images.unsplash.com/photo-1574629810360-7efbbe195018?w=800&h=600&fit=crop",
            "categoria": "Deportes",
            "fecha": "2025-01-24",
            "autor": "Pedro López",
            "vistas": 1120
        },
        {
            "id": 6,
            "titulo": "Gastronomía: La Nueva Cocina Molecular",
            "descripcionCorta": "Los chefs están experimentando con ciencia y tecnología para crear experiencias culinarias únicas.",
            "descripcion": "La cocina molecular está ganando popularidad en restaurantes de alta gama. Los chefs están utilizando técnicas científicas para transformar ingredientes tradicionales en platos sorprendentes. Desde espumas y esferificaciones hasta platos impresos en 3D, la gastronomía está experimentando una revolución que combina arte, ciencia y sabor.",
            "imagen": "https://images.unsplash.com/photo-1556910103-1c02745aae4d?w=800&h=600&fit=crop",
            "categoria": "Gastronomía",
            "fecha": "2025-01-23",
            "autor": "Chef Roberto Vega",
            "vistas": 750
        },
        {
            "id": 7,
            "titulo": "Educación: El Aprendizaje Adaptativo",
            "descripcionCorta": "Plataformas educativas inteligentes personalizan el aprendizaje para cada estudiante.",
            "descripcion": "Las nuevas plataformas de aprendizaje adaptativo utilizan inteligencia artificial para crear experiencias educativas personalizadas. Estos sistemas analizan el progreso del estudiante, identifican áreas de dificultad y ajustan el contenido en tiempo real. Los resultados muestran mejoras significativas en el rendimiento académico y la retención de conocimiento.",
            "imagen": "https://images.unsplash.com/photo-1503676260728-1c00da094a0b?w=800&h=600&fit=crop",
            "categoria": "Educación",
            "fecha": "2025-01-22",
            "autor": "Prof. Elena Torres",
            "vistas": 1030
        },
        {
            "id": 8,
            "titulo": "Turismo Espacial: Viajes Más Accesibles",
            "descripcionCorta": "El turismo espacial se está volviendo más accesible gracias a nuevas tecnologías.",
            "descripcion": "Empresas privadas están haciendo realidad los viajes espaciales comerciales. Con costos reducidos y tecnología mejorada, más personas pueden experimentar la emoción de viajar al espacio. Los viajes suborbitales y las estaciones espaciales turísticas están en desarrollo, marcando el comienzo de una nueva era en la exploración espacial.",
            "imagen": "https://images.unsplash.com/photo-1446776653964-20c1d3a81b06?w=800&h=600&fit=crop",
            "categoria": "Tecnología",
            "fecha": "2025-01-21",
            "autor": "Miguel Ángel Ruiz",
            "vistas": 1680
        }
    ]
};

// ============================================
// Funciones Auxiliares
// ============================================
function formatearFecha(fechaString) {
    const fecha = new Date(fechaString);
    const opciones = { 
        year: 'numeric', 
        month: 'long', 
        day: 'numeric' 
    };
    return fecha.toLocaleDateString('es-ES', opciones);
}

function obtenerParametroURL(nombre) {
    const urlParams = new URLSearchParams(window.location.search);
    return urlParams.get(nombre);
}

function buscarNoticiaPorId(id) {
    return NOTICIAS.noticias.find(noticia => noticia.id === parseInt(id));
}

function renderizarDetalleNoticia(noticia) {
    const newsDetail = document.getElementById('news-detail');
    const loading = document.getElementById('loading');
    const error = document.getElementById('error');
    
    if (!noticia) {
        loading.style.display = 'none';
        error.style.display = 'block';
        return;
    }
    
    loading.style.display = 'none';
    error.style.display = 'none';
    
    // Actualizar título de la página
    document.title = `${noticia.titulo} | NoticiasHoy`;
    
    // Renderizar el contenido del detalle
    newsDetail.innerHTML = `
        <div class="news-detail-header">
            <div class="news-detail-top">
                <a href="index.html#noticias" class="news-detail-back" aria-label="Volver a noticias">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                        <polyline points="15 18 9 12 15 6"></polyline>
                    </svg>
                    <span>Volver</span>
                </a>
                <div class="news-detail-categories">
                    <span class="category-tag">${noticia.categoria}</span>
                </div>
            </div>
            <h1 class="news-detail-title">${noticia.titulo}</h1>
            <div class="news-detail-meta">
                <span class="news-detail-date">
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                        <circle cx="12" cy="12" r="10"></circle>
                        <polyline points="12 6 12 12 16 14"></polyline>
                    </svg>
                    ${formatearFecha(noticia.fecha)}
                </span>
                <span class="news-detail-author">Por ${noticia.autor}</span>
                <span class="news-detail-views">
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                        <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"></path>
                        <circle cx="12" cy="12" r="3"></circle>
                    </svg>
                    ${noticia.vistas} vistas
                </span>
            </div>
        </div>
        <div class="news-detail-image">
            <img src="${noticia.imagen}" alt="${noticia.titulo}" loading="lazy">
        </div>
        <div class="news-detail-content">
            <p class="news-detail-short">${noticia.descripcionCorta}</p>
            <div class="news-detail-description">
                ${noticia.descripcion.split('\n').map(p => p.trim() ? `<p>${p}</p>` : '').join('')}
            </div>
        </div>
    `;
}

// ============================================
// Inicialización
// ============================================
document.addEventListener('DOMContentLoaded', () => {
    // Obtener ID de la URL
    const noticiaId = obtenerParametroURL('id');
    
    if (!noticiaId) {
        renderizarDetalleNoticia(null);
        return;
    }
    
    // Buscar la noticia
    const noticia = buscarNoticiaPorId(noticiaId);
    renderizarDetalleNoticia(noticia);
    
    // Inicializar menú móvil
    inicializarMenuMovil();
});

// ============================================
// Menu Mobile
// ============================================
function inicializarMenuMovil() {
    const menuToggle = document.querySelector('.menu-toggle');
    const navMenu = document.querySelector('.nav-menu');
    
    if (!menuToggle || !navMenu) return;
    
    menuToggle.addEventListener('click', () => {
        const isActive = menuToggle.classList.toggle('active');
        navMenu.classList.toggle('active');
        menuToggle.setAttribute('aria-expanded', isActive);
    });
    
    // Cerrar menú al hacer click en un enlace
    const navLinks = navMenu.querySelectorAll('a');
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            menuToggle.classList.remove('active');
            navMenu.classList.remove('active');
            menuToggle.setAttribute('aria-expanded', 'false');
        });
    });
}

