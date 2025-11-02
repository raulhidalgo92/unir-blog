// ============================================
// Variables Globales
// ============================================
let noticias = [];
let noticiasFiltradas = [];
let categoriaActual = 'todas';
let indiceCarrusel = 0;
let intervaloCarrusel = null;

// ============================================
// Datos de Noticias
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
// Inicialización
// ============================================
document.addEventListener('DOMContentLoaded', () => {
    // Cargar noticias
    noticias = NOTICIAS.noticias;
    noticiasFiltradas = noticias;
    
    inicializarCarrusel();
    inicializarCategorias();
    renderizarNoticias();
    inicializarMenuMovil();
});

// ============================================
// Carrusel de Últimas Noticias
// ============================================
function inicializarCarrusel() {
    const carouselTrack = document.getElementById('carousel-track');
    const indicatorsContainer = document.querySelector('.carousel-indicators');
    const btnPrev = document.querySelector('.carousel-btn-prev');
    const btnNext = document.querySelector('.carousel-btn-next');
    
    // Obtener las últimas 5 noticias para el carrusel
    const noticiasCarrusel = noticias.slice(0, 5);
    
    // Limpiar el carrusel
    carouselTrack.innerHTML = '';
    indicatorsContainer.innerHTML = '';
    
    // Crear items del carrusel
    noticiasCarrusel.forEach((noticia, index) => {
        // Item del carrusel
        const carouselItem = document.createElement('div');
        carouselItem.className = `carousel-item ${index === 0 ? 'active' : ''}`;
        carouselItem.setAttribute('data-index', index);
        
        carouselItem.innerHTML = `
            <img src="${noticia.imagen}" alt="${noticia.titulo}" loading="lazy">
            <div class="carousel-item-content">
                <h3 class="carousel-item-title">${noticia.titulo}</h3>
                <p class="carousel-item-description">${noticia.descripcionCorta}</p>
                <div class="carousel-item-meta">
                    <span>${formatearFecha(noticia.fecha)}</span>
                    <span>•</span>
                    <span>${noticia.autor}</span>
                    <span>•</span>
                    <span>${noticia.vistas} vistas</span>
                </div>
            </div>
        `;
        
        // Event listener para abrir detalle al hacer click
        carouselItem.style.cursor = 'pointer';
        carouselItem.addEventListener('click', () => {
            window.location.href = `detalle.html?id=${noticia.id}`;
        });
        
        carouselTrack.appendChild(carouselItem);
        
        // Indicador
        const indicator = document.createElement('button');
        indicator.className = `carousel-indicator ${index === 0 ? 'active' : ''}`;
        indicator.setAttribute('aria-label', `Ir a la noticia ${index + 1}`);
        indicator.setAttribute('role', 'tab');
        indicator.addEventListener('click', () => irACarrusel(index));
        indicatorsContainer.appendChild(indicator);
    });
    
    // Event listeners para botones
    btnPrev.addEventListener('click', () => cambiarCarrusel(-1));
    btnNext.addEventListener('click', () => cambiarCarrusel(1));
    
    // Auto-play del carrusel
    iniciarAutoPlay();
    
    // Pausar auto-play al hover
    const carouselContainer = document.querySelector('.carousel-container');
    carouselContainer.addEventListener('mouseenter', pausarAutoPlay);
    carouselContainer.addEventListener('mouseleave', iniciarAutoPlay);
    
    // Touch events para móviles
    let touchStartX = 0;
    let touchEndX = 0;
    
    carouselContainer.addEventListener('touchstart', (e) => {
        touchStartX = e.changedTouches[0].screenX;
    });
    
    carouselContainer.addEventListener('touchend', (e) => {
        touchEndX = e.changedTouches[0].screenX;
        manejarSwipe();
    });
    
    function manejarSwipe() {
        if (touchEndX < touchStartX - 50) {
            cambiarCarrusel(1);
        }
        if (touchEndX > touchStartX + 50) {
            cambiarCarrusel(-1);
        }
    }
}

function cambiarCarrusel(direccion) {
    const items = document.querySelectorAll('.carousel-item');
    const indicators = document.querySelectorAll('.carousel-indicator');
    
    if (items.length === 0) return;
    
    // Remover clase active del item actual
    items[indiceCarrusel].classList.remove('active');
    indicators[indiceCarrusel].classList.remove('active');
    
    // Calcular nuevo índice
    indiceCarrusel += direccion;
    if (indiceCarrusel < 0) {
        indiceCarrusel = items.length - 1;
    } else if (indiceCarrusel >= items.length) {
        indiceCarrusel = 0;
    }
    
    // Agregar clase active al nuevo item
    items[indiceCarrusel].classList.add('active');
    indicators[indiceCarrusel].classList.add('active');
    
    // Actualizar track position
    const track = document.getElementById('carousel-track');
    track.style.transform = `translateX(-${indiceCarrusel * 100}%)`;
    
    // Reiniciar auto-play
    pausarAutoPlay();
    iniciarAutoPlay();
}

function irACarrusel(index) {
    const items = document.querySelectorAll('.carousel-item');
    const indicators = document.querySelectorAll('.carousel-indicator');
    
    if (items.length === 0 || index < 0 || index >= items.length) return;
    
    items[indiceCarrusel].classList.remove('active');
    indicators[indiceCarrusel].classList.remove('active');
    
    indiceCarrusel = index;
    
    items[indiceCarrusel].classList.add('active');
    indicators[indiceCarrusel].classList.add('active');
    
    const track = document.getElementById('carousel-track');
    track.style.transform = `translateX(-${indiceCarrusel * 100}%)`;
    
    pausarAutoPlay();
    iniciarAutoPlay();
}

function iniciarAutoPlay() {
    pausarAutoPlay();
    intervaloCarrusel = setInterval(() => {
        cambiarCarrusel(1);
    }, 5000); // Cambiar cada 5 segundos
}

function pausarAutoPlay() {
    if (intervaloCarrusel) {
        clearInterval(intervaloCarrusel);
        intervaloCarrusel = null;
    }
}

// ============================================
// Sistema de Categorías y Filtrado
// ============================================
function inicializarCategorias() {
    const chipsContainer = document.querySelector('.chips-container');
    
    // Obtener todas las categorías únicas
    const categorias = ['todas', ...new Set(noticias.map(n => n.categoria))];
    
    // Crear chips para cada categoría
    categorias.forEach(categoria => {
        const chip = document.createElement('button');
        chip.className = `chip ${categoria === 'todas' ? 'chip-active' : ''}`;
        chip.textContent = categoria === 'todas' ? 'Todas' : categoria;
        chip.setAttribute('data-categoria', categoria);
        chip.setAttribute('aria-pressed', categoria === 'todas' ? 'true' : 'false');
        chip.addEventListener('click', () => filtrarPorCategoria(categoria));
        chipsContainer.appendChild(chip);
    });
}

function filtrarPorCategoria(categoria) {
    categoriaActual = categoria;
    
    // Actualizar chips
    const chips = document.querySelectorAll('.chip');
    chips.forEach(chip => {
        const chipCategoria = chip.getAttribute('data-categoria');
        if (chipCategoria === categoria) {
            chip.classList.add('chip-active');
            chip.setAttribute('aria-pressed', 'true');
        } else {
            chip.classList.remove('chip-active');
            chip.setAttribute('aria-pressed', 'false');
        }
    });
    
    // Filtrar noticias
    if (categoria === 'todas') {
        noticiasFiltradas = noticias;
    } else {
        noticiasFiltradas = noticias.filter(noticia => noticia.categoria === categoria);
    }
    
    // Renderizar noticias filtradas
    renderizarNoticias();
}

// ============================================
// Renderizar Grid de Noticias
// ============================================
function renderizarNoticias() {
    const newsGrid = document.getElementById('news-grid');
    const noResults = document.getElementById('no-results');
    
    // Limpiar grid
    newsGrid.innerHTML = '';
    
    if (noticiasFiltradas.length === 0) {
        noResults.style.display = 'block';
        return;
    }
    
    noResults.style.display = 'none';
    
    // Crear tarjetas de noticias
    noticiasFiltradas.forEach((noticia, index) => {
        const newsCard = document.createElement('article');
        newsCard.className = 'news-card';
        newsCard.setAttribute('role', 'listitem');
        newsCard.style.animationDelay = `${index * 0.1}s`;
        
        newsCard.innerHTML = `
            <div class="news-card-image">
                <img src="${noticia.imagen}" alt="${noticia.titulo}" loading="lazy">
                <span class="news-card-category">${noticia.categoria}</span>
            </div>
            <div class="news-card-content">
                <div class="news-card-meta">
                    <span class="news-card-date">
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                            <circle cx="12" cy="12" r="10"></circle>
                            <polyline points="12 6 12 12 16 14"></polyline>
                        </svg>
                        ${formatearFecha(noticia.fecha)}
                    </span>
                    <span class="news-card-author">${noticia.autor}</span>
                </div>
                <h3 class="news-card-title">${noticia.titulo}</h3>
                <p class="news-card-description">${noticia.descripcionCorta}</p>
                <div class="news-card-footer">
                    <span class="news-card-views">
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                            <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"></path>
                            <circle cx="12" cy="12" r="3"></circle>
                        </svg>
                        ${noticia.vistas}
                    </span>
                    <span class="news-card-read-more">Leer más</span>
                </div>
            </div>
        `;
        
        // Event listener para toda la tarjeta
        newsCard.style.cursor = 'pointer';
        newsCard.addEventListener('click', () => {
            window.location.href = `detalle.html?id=${noticia.id}`;
        });
        
        // Event listener para "Leer más" (previene la propagación, pero ambos llevan al mismo lugar)
        const readMoreBtn = newsCard.querySelector('.news-card-read-more');
        readMoreBtn.style.cursor = 'pointer';
        
        newsGrid.appendChild(newsCard);
    });
}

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


// ============================================
// Menu Mobile
// ============================================
function inicializarMenuMovil() {
    const menuToggle = document.querySelector('.menu-toggle');
    const navMenu = document.querySelector('.nav-menu');
    const navLinks = document.querySelectorAll('.nav-menu a');
    
    menuToggle.addEventListener('click', () => {
        menuToggle.classList.toggle('active');
        navMenu.classList.toggle('active');
        const isExpanded = navMenu.classList.contains('active');
        menuToggle.setAttribute('aria-expanded', isExpanded);
    });
    
    // Cerrar menú al hacer clic en un enlace
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            menuToggle.classList.remove('active');
            navMenu.classList.remove('active');
            menuToggle.setAttribute('aria-expanded', 'false');
        });
    });
    
    // Cerrar menú al hacer clic fuera
    document.addEventListener('click', (e) => {
        if (!menuToggle.contains(e.target) && !navMenu.contains(e.target)) {
            menuToggle.classList.remove('active');
            navMenu.classList.remove('active');
            menuToggle.setAttribute('aria-expanded', 'false');
        }
    });
}

// ============================================
// Scroll Animations (Intersection Observer)
// ============================================
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Observar elementos con animación al hacer scroll
document.addEventListener('DOMContentLoaded', () => {
    const animatedElements = document.querySelectorAll('.section-title, .about-content');
    animatedElements.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(20px)';
        el.style.transition = 'opacity 0.6s ease-out, transform 0.6s ease-out';
        observer.observe(el);
    });
});

