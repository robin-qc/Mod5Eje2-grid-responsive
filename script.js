// ==========================================================================
// DATOS DE LA GALERÍA
// ==========================================================================
const galleryData = [
    {
        id: 1,
        title: "Montañas Majestuosas",
        category: "nature",
        photographer: "Alex Rivera",
        location: "Alpes Suizos",
        date: "2023-06-15",
        description: "Captura al amanecer de los impresionantes picos alpinos cubiertos de nieve.",
        likes: 245,
        src: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=1200&h=800&fit=crop",
        thumbnail: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=400&h=300&fit=crop",
        resolution: "1200 × 800",
        featured: true
    },
    {
        id: 2,
        title: "Bosque Encantado",
        category: "nature",
        photographer: "Maya Chen",
        location: "Black Forest, Alemania",
        date: "2023-08-22",
        description: "Niebla matutina en el corazón de un bosque antiguo.",
        likes: 189,
        src: "https://images.unsplash.com/photo-1469474968028-56623f02e42e?w=1200&h=800&fit=crop",
        thumbnail: "https://images.unsplash.com/photo-1469474968028-56623f02e42e?w=400&h=300&fit=crop",
        resolution: "1200 × 800",
        featured: true
    },
    {
        id: 3,
        title: "Metrópolis Nocturna",
        category: "urban",
        photographer: "James Wilson",
        location: "Nueva York, USA",
        date: "2023-11-05",
        description: "Rascacielos iluminados contra el cielo nocturno.",
        likes: 312,
        src: "https://images.unsplash.com/photo-1477959858617-67f85cf4f1df?w=1200&h=800&fit=crop",
        thumbnail: "https://images.unsplash.com/photo-1477959858617-67f85cf4f1df?w=400&h=300&fit=crop",
        resolution: "1200 × 800",
        featured: true
    },
    {
        id: 4,
        title: "Lago Sereno",
        category: "water",
        photographer: "Sophia Martinez",
        location: "Lago Tahoe, USA",
        date: "2023-07-18",
        description: "Reflejos perfectos en las aguas cristalinas del lago.",
        likes: 178,
        src: "https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?w=1200&h=800&fit=crop",
        thumbnail: "https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?w=400&h=300&fit=crop",
        resolution: "1200 × 800"
    },
    {
        id: 5,
        title: "Carretera al Horizonte",
        category: "nature",
        photographer: "Carlos Ruiz",
        location: "Carretera 66, USA",
        date: "2023-09-12",
        description: "El camino infinito hacia el atardecer.",
        likes: 156,
        src: "https://images.unsplash.com/photo-1501785888041-af3ef285b470?w=1200&h=800&fit=crop",
        thumbnail: "https://images.unsplash.com/photo-1501785888041-af3ef285b470?w=400&h=300&fit=crop",
        resolution: "1200 × 800"
    },
    {
        id: 6,
        title: "Circuitos Digitales",
        category: "urban",
        photographer: "Tech Vision",
        location: "Silicon Valley, USA",
        date: "2023-10-30",
        description: "La belleza abstracta de la tecnología moderna.",
        likes: 203,
        src: "https://images.unsplash.com/photo-1518770660439-4636190af475?w=1200&h=800&fit=crop",
        thumbnail: "https://images.unsplash.com/photo-1518770660439-4636190af475?w=400&h=300&fit=crop",
        resolution: "1200 × 800"
    },
    {
        id: 7,
        title: "Sendero de Otoño",
        category: "nature",
        photographer: "Emma Thompson",
        location: "Vermont, USA",
        date: "2023-10-08",
        description: "Colores otoñales en un sendero forestal.",
        likes: 234,
        src: "https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=1200&h=800&fit=crop",
        thumbnail: "https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=400&h=300&fit=crop",
        resolution: "1200 × 800"
    },
    {
        id: 8,
        title: "Playa Paradisíaca",
        category: "water",
        photographer: "Luca Rossi",
        location: "Maldives",
        date: "2023-12-01",
        description: "Aguas turquesas y arena blanca al atardecer.",
        likes: 289,
        src: "https://images.unsplash.com/photo-1472214103451-9374bd1c798e?w=1200&h=800&fit=crop",
        thumbnail: "https://images.unsplash.com/photo-1472214103451-9374bd1c798e?w=400&h=300&fit=crop",
        resolution: "1200 × 800"
    },
    {
        id: 9,
        title: "Golden Hour",
        category: "nature",
        photographer: "David Kim",
        location: "Sahara Desert",
        date: "2023-05-20",
        description: "La última luz del día sobre las dunas del desierto.",
        likes: 198,
        src: "https://images.unsplash.com/photo-1475924156734-496f6cac6ec1?w=1200&h=800&fit=crop",
        thumbnail: "https://images.unsplash.com/photo-1475924156734-496f6cac6ec1?w=400&h=300&fit=crop",
        resolution: "1200 × 800"
    },
    {
        id: 10,
        title: "Profundidades Oceánicas",
        category: "water",
        photographer: "Marine Explorer",
        location: "Great Barrier Reef",
        date: "2023-04-14",
        description: "Vida marina en el arrecife de coral más grande del mundo.",
        likes: 267,
        src: "https://images.unsplash.com/photo-1500534314209-a25ddb2bd429?w=1200&h=800&fit=crop",
        thumbnail: "https://images.unsplash.com/photo-1500534314209-a25ddb2bd429?w=400&h=300&fit=crop",
        resolution: "1200 × 800"
    },
    {
        id: 11,
        title: "Jardín Floral",
        category: "nature",
        photographer: "Botanical Arts",
        location: "Keukenhof, Holanda",
        date: "2023-04-30",
        description: "Explosión de color en el jardín floral más famoso del mundo.",
        likes: 176,
        src: "https://images.unsplash.com/photo-1465146633011-14f8e0781093?w=1200&h=800&fit=crop",
        thumbnail: "https://images.unsplash.com/photo-1465146633011-14f8e0781093?w=400&h=300&fit=crop",
        resolution: "1200 × 800"
    },
    {
        id: 12,
        title: "Picos Nevados",
        category: "nature",
        photographer: "Extreme Peaks",
        location: "Himalayas, Nepal",
        date: "2023-01-25",
        description: "Cumbres heladas bajo un cielo azul intenso.",
        likes: 221,
        src: "https://images.unsplash.com/photo-1426604966848-d7adac402bff?w=1200&h=800&fit=crop",
        thumbnail: "https://images.unsplash.com/photo-1426604966848-d7adac402bff?w=400&h=300&fit=crop",
        resolution: "1200 × 800"
    }
];

// ==========================================================================
// VARIABLES GLOBALES
// ==========================================================================
let currentFilter = 'all';
let currentView = 'grid';
let currentSort = 'random';
let currentDensity = 'medium';
let currentPage = 1;
let itemsPerPage = 12;
let searchTerm = '';
let likedImages = JSON.parse(localStorage.getItem('likedImages')) || [];

// ==========================================================================
// INICIALIZACIÓN
// ==========================================================================
document.addEventListener('DOMContentLoaded', function() {
    initThemeToggle();
    initGallery();
    initEventListeners();
    initLightbox();
    updateStats();
    setCurrentYear();
    
    // Mostrar imágenes iniciales
    renderGallery();
});

// ==========================================================================
// INICIALIZACIÓN DE COMPONENTES
// ==========================================================================
function initGallery() {
    const gallery = document.getElementById('gallery');
    gallery.className = `gallery ${currentView}-view`;
    gallery.setAttribute('data-density', currentDensity);
}

function initEventListeners() {
    // Filtros
    document.querySelectorAll('.filter-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            document.querySelector('.filter-btn.active').classList.remove('active');
            btn.classList.add('active');
            currentFilter = btn.dataset.filter;
            currentPage = 1;
            renderGallery();
        });
    });
    
    // Vistas
    document.querySelectorAll('.view-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            document.querySelector('.view-btn.active').classList.remove('active');
            btn.classList.add('active');
            currentView = btn.dataset.view;
            document.getElementById('gallery').className = `gallery ${currentView}-view`;
            renderGallery();
        });
    });
    
    // Densidad de grid
    document.querySelectorAll('.grid-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            document.querySelector('.grid-btn.active').classList.remove('active');
            btn.classList.add('active');
            currentDensity = btn.dataset.density;
            document.getElementById('gallery').setAttribute('data-density', currentDensity);
            renderGallery();
        });
    });
    
    // Ordenamiento
    document.getElementById('sortSelect').addEventListener('change', function() {
        currentSort = this.value;
        renderGallery();
    });
    
    // Búsqueda
    document.getElementById('searchInput').addEventListener('input', debounce(function(e) {
        searchTerm = e.target.value.toLowerCase();
        currentPage = 1;
        renderGallery();
    }, 300));
    
    // Paginación
    document.querySelector('.pagination-btn.prev').addEventListener('click', goToPrevPage);
    document.querySelector('.pagination-btn.next').addEventListener('click', goToNextPage);
    
    // Volver arriba
    document.getElementById('backToTop').addEventListener('click', () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    });
    
    // Filtros del footer
    document.querySelectorAll('.footer-column a[data-filter]').forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const filter = link.dataset.filter;
            document.querySelector(`.filter-btn[data-filter="${filter}"]`).click();
        });
    });
    
    // Scroll para mostrar botón "volver arriba"
    window.addEventListener('scroll', () => {
        const backToTopBtn = document.getElementById('backToTop');
        if (window.scrollY > 300) {
            backToTopBtn.classList.add('visible');
        } else {
            backToTopBtn.classList.remove('visible');
        }
    });
}

function initLightbox() {
    const lightbox = document.getElementById('lightbox');
    const closeBtn = document.getElementById('lightboxClose');
    const prevBtn = document.getElementById('lightboxPrev');
    const nextBtn = document.getElementById('lightboxNext');
    const downloadBtn = document.getElementById('downloadBtn');
    const likeBtn = document.getElementById('likeBtn');
    const shareBtn = document.getElementById('shareBtn');
    
    closeBtn.addEventListener('click', closeLightbox);
    prevBtn.addEventListener('click', showPrevImage);
    nextBtn.addEventListener('click', showNextImage);
    likeBtn.addEventListener('click', toggleLike);
    shareBtn.addEventListener('click', shareImage);
    downloadBtn.addEventListener('click', downloadImage);
    
    // Cerrar con Escape
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && lightbox.classList.contains('active')) {
            closeLightbox();
        } else if (e.key === 'ArrowLeft' && lightbox.classList.contains('active')) {
            showPrevImage();
        } else if (e.key === 'ArrowRight' && lightbox.classList.contains('active')) {
            showNextImage();
        }
    });
    
    // Cerrar al hacer clic fuera
    lightbox.addEventListener('click', (e) => {
        if (e.target === lightbox) {
            closeLightbox();
        }
    });
}

// ==========================================================================
// RENDERIZADO DE GALERÍA
// ==========================================================================
function renderGallery() {
    const gallery = document.getElementById('gallery');
    const loadingState = document.getElementById('loadingState');
    const emptyState = document.getElementById('emptyState');
    
    // Mostrar estado de carga
    gallery.innerHTML = '';
    gallery.style.opacity = '0';
    loadingState.style.display = 'block';
    emptyState.style.display = 'none';
    
    // Obtener datos filtrados
    const filteredData = getFilteredData();
    
    // Simular carga (en producción sería una petición real)
    setTimeout(() => {
        if (filteredData.length === 0) {
            loadingState.style.display = 'none';
            emptyState.style.display = 'block';
            return;
        }
        
        // Paginación
        const startIndex = (currentPage - 1) * itemsPerPage;
        const endIndex = startIndex + itemsPerPage;
        const pageData = filteredData.slice(startIndex, endIndex);
        
        // Renderizar elementos
        gallery.innerHTML = pageData.map((item, index) => createGalleryItem(item, index)).join('');
        
        // Actualizar paginación
        updatePagination(filteredData.length);
        
        // Animar elementos
        setTimeout(() => {
            gallery.style.opacity = '1';
            const items = gallery.querySelectorAll('.gallery-item');
            items.forEach((item, i) => {
                setTimeout(() => {
                    item.classList.add('visible');
                }, i * 50);
            });
            
            // Agregar event listeners a los elementos
            items.forEach((item, i) => {
                item.addEventListener('click', () => openLightbox(pageData[i]));
                
                // Botón de like
                const likeBtn = item.querySelector('.item-btn.like');
                if (likeBtn) {
                    likeBtn.addEventListener('click', (e) => {
                        e.stopPropagation();
                        toggleImageLike(item.dataset.id);
                    });
                }
                
                // Botón de vista rápida
                const quickViewBtn = item.querySelector('.item-btn.eye');
                if (quickViewBtn) {
                    quickViewBtn.addEventListener('click', (e) => {
                        e.stopPropagation();
                        openLightbox(pageData[i]);
                    });
                }
            });
        }, 100);
        
        loadingState.style.display = 'none';
    }, 600);
}

function getFilteredData() {
    let filtered = [...galleryData];
    
    // Aplicar filtro
    if (currentFilter !== 'all') {
        filtered = filtered.filter(item => item.category === currentFilter);
    }
    
    // Aplicar búsqueda
    if (searchTerm) {
        filtered = filtered.filter(item => 
            item.title.toLowerCase().includes(searchTerm) ||
            item.description.toLowerCase().includes(searchTerm) ||
            item.photographer.toLowerCase().includes(searchTerm) ||
            item.location.toLowerCase().includes(searchTerm)
        );
    }
    
    // Aplicar ordenamiento
    filtered = sortData(filtered);
    
    return filtered;
}

function sortData(data) {
    const sorted = [...data];
    
    switch (currentSort) {
        case 'popular':
            return sorted.sort((a, b) => b.likes - a.likes);
        case 'recent':
            return sorted.sort((a, b) => new Date(b.date) - new Date(a.date));
        case 'name':
            return sorted.sort((a, b) => a.title.localeCompare(b.title));
        case 'random':
        default:
            return shuffleArray(sorted);
    }
}

function shuffleArray(array) {
    const shuffled = [...array];
    for (let i = shuffled.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
    }
    return shuffled;
}

function createGalleryItem(item, index) {
    const isLiked = likedImages.includes(item.id.toString());
    
    return `
        <div class="gallery-item" data-id="${item.id}" data-index="${index}">
            <img src="${item.thumbnail}" alt="${item.title}" loading="lazy">
            <div class="item-overlay">
                <h3 class="item-title">${item.title}</h3>
                <span class="item-category">${getCategoryName(item.category)}</span>
            </div>
            <div class="item-actions">
                <button class="item-btn like ${isLiked ? 'liked' : ''}" aria-label="${isLiked ? 'Quitar me gusta' : 'Me gusta'}">
                    <i class="${isLiked ? 'fas' : 'far'} fa-heart"></i>
                </button>
                <button class="item-btn eye" aria-label="Vista rápida">
                    <i class="fas fa-eye"></i>
                </button>
            </div>
            ${currentView === 'list' ? `
                <div class="item-info">
                    <h4>${item.title}</h4>
                    <p>${item.description.substring(0, 100)}...</p>
                    <div class="item-meta">
                        <span><i class="fas fa-user"></i> ${item.photographer}</span>
                        <span><i class="fas fa-map-marker-alt"></i> ${item.location}</span>
                    </div>
                </div>
            ` : ''}
        </div>
    `;
}

function getCategoryName(category) {
    const categories = {
        'nature': 'Naturaleza',
        'urban': 'Urbano',
        'water': 'Agua'
    };
    return categories[category] || category;
}

// ==========================================================================
// PAGINACIÓN
// ==========================================================================
function updatePagination(totalItems) {
    const totalPages = Math.ceil(totalItems / itemsPerPage);
    const pagination = document.getElementById('pagination');
    const pageNumbers = pagination.querySelector('.page-numbers');
    const prevBtn = pagination.querySelector('.prev');
    const nextBtn = pagination.querySelector('.next');
    
    // Actualizar estado de botones
    prevBtn.disabled = currentPage === 1;
    nextBtn.disabled = currentPage === totalPages || totalPages === 0;
    
    // Generar números de página
    pageNumbers.innerHTML = '';
    
    const maxVisiblePages = 5;
    let startPage = Math.max(1, currentPage - Math.floor(maxVisiblePages / 2));
    let endPage = Math.min(totalPages, startPage + maxVisiblePages - 1);
    
    if (endPage - startPage + 1 < maxVisiblePages) {
        startPage = Math.max(1, endPage - maxVisiblePages + 1);
    }
    
    // Botón primera página
    if (startPage > 1) {
        const btn = createPageButton(1);
        pageNumbers.appendChild(btn);
        if (startPage > 2) {
            pageNumbers.appendChild(createEllipsis());
        }
    }
    
    // Números de página
    for (let i = startPage; i <= endPage; i++) {
        const btn = createPageButton(i);
        pageNumbers.appendChild(btn);
    }
    
    // Botón última página
    if (endPage < totalPages) {
        if (endPage < totalPages - 1) {
            pageNumbers.appendChild(createEllipsis());
        }
        const btn = createPageButton(totalPages);
        pageNumbers.appendChild(btn);
    }
    
    // Agregar event listeners
    pageNumbers.querySelectorAll('.page-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            currentPage = parseInt(btn.dataset.page);
            renderGallery();
            window.scrollTo({ top: 0, behavior: 'smooth' });
        });
    });
}

function createPageButton(page) {
    const btn = document.createElement('button');
    btn.className = `page-btn ${page === currentPage ? 'active' : ''}`;
    btn.textContent = page;
    btn.dataset.page = page;
    return btn;
}

function createEllipsis() {
    const span = document.createElement('span');
    span.className = 'page-ellipsis';
    span.textContent = '...';
    return span;
}

function goToPrevPage() {
    if (currentPage > 1) {
        currentPage--;
        renderGallery();
        window.scrollTo({ top: 0, behavior: 'smooth' });
    }
}

function goToNextPage() {
    const totalItems = getFilteredData().length;
    const totalPages = Math.ceil(totalItems / itemsPerPage);
    
    if (currentPage < totalPages) {
        currentPage++;
        renderGallery();
        window.scrollTo({ top: 0, behavior: 'smooth' });
    }
}

// ==========================================================================
// LIGHTBOX
// ==========================================================================
let currentLightboxIndex = 0;
let currentLightboxData = [];

function openLightbox(item, index = 0) {
    const lightbox = document.getElementById('lightbox');
    const filteredData = getFilteredData();
    
    currentLightboxData = filteredData;
    currentLightboxIndex = filteredData.findIndex(data => data.id === item.id);
    
    if (currentLightboxIndex === -1) {
        currentLightboxIndex = index;
    }
    
    updateLightbox();
    lightbox.classList.add('active');
    document.body.style.overflow = 'hidden';
}

function closeLightbox() {
    const lightbox = document.getElementById('lightbox');
    lightbox.classList.remove('active');
    document.body.style.overflow = '';
}

function showPrevImage() {
    if (currentLightboxIndex > 0) {
        currentLightboxIndex--;
        updateLightbox();
    }
}

function showNextImage() {
    if (currentLightboxIndex < currentLightboxData.length - 1) {
        currentLightboxIndex++;
        updateLightbox();
    }
}

function updateLightbox() {
    const item = currentLightboxData[currentLightboxIndex];
    if (!item) return;
    
    const lightbox = document.getElementById('lightbox');
    const image = document.getElementById('lightboxImage');
    const loading = document.getElementById('imageLoading');
    const title = document.getElementById('lightboxTitle');
    const category = document.getElementById('lightboxCategory');
    const resolution = document.getElementById('lightboxResolution');
    const photographer = document.getElementById('lightboxPhotographer');
    const location = document.getElementById('lightboxLocation');
    const date = document.getElementById('lightboxDate');
    const description = document.getElementById('lightboxDescription');
    const likeBtn = document.getElementById('likeBtn');
    const likeCount = document.getElementById('likeCount');
    
    // Mostrar estado de carga
    image.style.opacity = '0';
    loading.style.display = 'flex';
    
    // Cargar imagen
    const img = new Image();
    img.onload = () => {
        image.src = img.src;
        image.alt = item.title;
        image.style.opacity = '1';
        loading.style.display = 'none';
    };
    img.src = item.src;
    
    // Actualizar información
    title.textContent = item.title;
    category.textContent = getCategoryName(item.category);
    resolution.textContent = item.resolution;
    photographer.textContent = item.photographer;
    location.textContent = item.location;
    date.textContent = new Date(item.date).toLocaleDateString('es-ES', {
        year: 'numeric',
        month: 'long',
        day: 'numeric'
    });
    description.textContent = item.description;
    likeCount.textContent = item.likes + (likedImages.includes(item.id.toString()) ? 1 : 0);
    
    // Actualizar botón de like
    const isLiked = likedImages.includes(item.id.toString());
    likeBtn.querySelector('i').className = isLiked ? 'fas fa-heart' : 'far fa-heart';
    likeBtn.classList.toggle('liked', isLiked);
    
    // Actualizar botones de navegación
    document.getElementById('lightboxPrev').disabled = currentLightboxIndex === 0;
    document.getElementById('lightboxNext').disabled = currentLightboxIndex === currentLightboxData.length - 1;
    
    // Actualizar botón de descarga
    document.getElementById('downloadBtn').onclick = () => downloadImage(item);
}

function toggleLike() {
    const item = currentLightboxData[currentLightboxIndex];
    if (!item) return;
    
    const likeBtn = document.getElementById('likeBtn');
    const likeCount = document.getElementById('likeCount');
    
    const itemId = item.id.toString();
    const isLiked = likedImages.includes(itemId);
    
    if (isLiked) {
        // Quitar like
        likedImages = likedImages.filter(id => id !== itemId);
        likeBtn.querySelector('i').className = 'far fa-heart';
        likeBtn.classList.remove('liked');
        item.likes--;
    } else {
        // Agregar like
        likedImages.push(itemId);
        likeBtn.querySelector('i').className = 'fas fa-heart';
        likeBtn.classList.add('liked');
        item.likes++;
    }
    
    likeCount.textContent = item.likes;
    localStorage.setItem('likedImages', JSON.stringify(likedImages));
    
    // Actualizar en la galería
    const galleryItem = document.querySelector(`.gallery-item[data-id="${item.id}"]`);
    if (galleryItem) {
        const galleryLikeBtn = galleryItem.querySelector('.item-btn.like');
        if (galleryLikeBtn) {
            galleryLikeBtn.querySelector('i').className = likedImages.includes(itemId) ? 'fas fa-heart' : 'far fa-heart';
            galleryLikeBtn.classList.toggle('liked', likedImages.includes(itemId));
        }
    }
}

function toggleImageLike(itemId) {
    const isLiked = likedImages.includes(itemId);
    
    if (isLiked) {
        likedImages = likedImages.filter(id => id !== itemId);
    } else {
        likedImages.push(itemId);
    }
    
    localStorage.setItem('likedImages', JSON.stringify(likedImages));
    
    // Actualizar en la galería
    const galleryItem = document.querySelector(`.gallery-item[data-id="${itemId}"]`);
    if (galleryItem) {
        const likeBtn = galleryItem.querySelector('.item-btn.like');
        if (likeBtn) {
            likeBtn.querySelector('i').className = likedImages.includes(itemId) ? 'fas fa-heart' : 'far fa-heart';
            likeBtn.classList.toggle('liked', likedImages.includes(itemId));
        }
    }
    
    // Si la imagen está abierta en el lightbox, actualizar
    if (currentLightboxData[currentLightboxIndex]?.id.toString() === itemId) {
        updateLightbox();
    }
}

function shareImage() {
    const item = currentLightboxData[currentLightboxIndex];
    if (!item) return;
    
    const shareData = {
        title: item.title,
        text: `Mira esta impresionante foto: ${item.title}`,
        url: window.location.href
    };
    
    if (navigator.share) {
        navigator.share(shareData).catch(console.error);
    } else {
        // Fallback: copiar al portapapeles
        navigator.clipboard.writeText(shareData.url).then(() => {
            alert('¡Enlace copiado al portapapeles!');
        });
    }
}

function downloadImage(item = null) {
    const downloadItem = item || currentLightboxData[currentLightboxIndex];
    if (!downloadItem) return;
    
    const link = document.createElement('a');
    link.href = downloadItem.src;
    link.download = `vistapro-${downloadItem.id}-${downloadItem.title.toLowerCase().replace(/\s+/g, '-')}.jpg`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
}

// ==========================================================================
// UTILIDADES
// ==========================================================================
function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

function updateStats() {
    const stats = document.querySelectorAll('.stat-number');
    stats.forEach(stat => {
        const target = parseInt(stat.dataset.count);
        animateValue(stat, 0, target, 2000);
    });
}

function animateValue(element, start, end, duration) {
    let startTimestamp = null;
    const step = (timestamp) => {
        if (!startTimestamp) startTimestamp = timestamp;
        const progress = Math.min((timestamp - startTimestamp) / duration, 1);
        const value = Math.floor(progress * (end - start) + start);
        element.textContent = value;
        if (progress < 1) {
            window.requestAnimationFrame(step);
        }
    };
    window.requestAnimationFrame(step);
}

function setCurrentYear() {
    document.getElementById('currentYear').textContent = new Date().getFullYear();
}

// ==========================================================================
// TEMA OSCURO/CLARO
// ==========================================================================
function initThemeToggle() {
    const themeToggle = document.getElementById('themeToggle');
    const htmlElement = document.documentElement;
    
    // Verificar si hay un tema guardado en localStorage
    const savedTheme = localStorage.getItem('theme') || 'light';
    
    // Aplicar el tema guardado
    if (savedTheme === 'dark') {
        htmlElement.classList.add('dark-mode');
        updateThemeToggleIcon(true);
    }
    
    // Event listener para el botón de tema
    themeToggle.addEventListener('click', () => {
        htmlElement.classList.toggle('dark-mode');
        const isDarkMode = htmlElement.classList.contains('dark-mode');
        
        // Guardar el tema en localStorage
        localStorage.setItem('theme', isDarkMode ? 'dark' : 'light');
        
        // Actualizar el icono
        updateThemeToggleIcon(isDarkMode);
    });
    
    // Inicializar tooltip del estudiante
    initStudentTooltip();
}

function updateThemeToggleIcon(isDarkMode) {
    const themeToggle = document.getElementById('themeToggle');
    if (isDarkMode) {
        themeToggle.innerHTML = '<i class="fas fa-sun"></i>';
        themeToggle.setAttribute('aria-label', 'Cambiar a tema claro');
    } else {
        themeToggle.innerHTML = '<i class="fas fa-moon"></i>';
        themeToggle.setAttribute('aria-label', 'Cambiar a tema oscuro');
    }
}

function initStudentTooltip() {
    const studentName = document.querySelector('.student-name');
    const studentTooltip = document.querySelector('.student-tooltip');
    
    if (!studentName || !studentTooltip) return;
    
    // Mostrar tooltip al pasar el mouse
    studentName.addEventListener('mouseenter', () => {
        studentTooltip.classList.add('active');
    });
    
    // Ocultar tooltip al salir el mouse
    studentName.addEventListener('mouseleave', () => {
        studentTooltip.classList.remove('active');
    });
    
    // También permitir que el tooltip se cierre al salir de él
    studentTooltip.addEventListener('mouseleave', () => {
        studentTooltip.classList.remove('active');
    });
    
    // Mantener el tooltip visible si el mouse está sobre él
    studentTooltip.addEventListener('mouseenter', () => {
        studentTooltip.classList.add('active');
    });
}