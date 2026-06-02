/* ==========================================================================
   LÓGICA INTERACTIVA - SITIO WEB "VOCES DE LA COSTA" (app.js)
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
    
    // --- 1. EFECTO SCROLL EN NAV (GLASSMORPHISM DESTAQUE) ---
    const navbar = document.getElementById('navbar');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });

    // --- 2. MENÚ MÓVIL INTERACTIVO ---
    const menuToggle = document.getElementById('menu-toggle');
    const navLinks = document.getElementById('nav-links');
    
    if (menuToggle && navLinks) {
        menuToggle.addEventListener('click', () => {
            navLinks.classList.toggle('open');
            // Cambiar icono de hamburguesa a cerrar
            const icon = menuToggle.querySelector('i');
            if (navLinks.classList.contains('open')) {
                icon.className = 'fa-solid fa-xmark';
            } else {
                icon.className = 'fa-solid fa-bars';
            }
        });

        // Cerrar menú al hacer clic en un enlace (móvil)
        const navItems = document.querySelectorAll('.nav-item');
        navItems.forEach(item => {
            item.addEventListener('click', () => {
                navLinks.classList.remove('open');
                menuToggle.querySelector('i').className = 'fa-solid fa-bars';
            });
        });
    }

    // --- 3. INTERSECTION OBSERVER PARA SCROLL REVEAL (MICRO-ANIMACIONES) ---
    const revealElements = document.querySelectorAll('.scroll-reveal');
    
    const revealCallback = (entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('revealed');
                // Una vez revelado, dejamos de observarlo para rendimiento
                observer.unobserve(entry.target);
            }
        });
    };

    const revealObserver = new IntersectionObserver(revealCallback, {
        root: null, // viewport
        threshold: 0.1, // trigger cuando 10% del elemento sea visible
        rootMargin: '0px 0px -50px 0px' // se activa un poco antes de entrar
    });

    revealElements.forEach(element => {
        revealObserver.observe(element);
    });

    // --- 4. HIGHLIGHT ACTIVO EN MENÚ SEGÚN SECCIÓN ACTUAL ---
    const sections = document.querySelectorAll('section');
    const navItems = document.querySelectorAll('.nav-item');

    window.addEventListener('scroll', () => {
        let currentSectionId = '';
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;
            if (window.scrollY >= (sectionTop - 120)) {
                currentSectionId = section.getAttribute('id');
            }
        });

        navItems.forEach(item => {
            item.classList.remove('active');
            if (item.getAttribute('href') === `#${currentSectionId}`) {
                item.classList.add('active');
            }
        });
    });
});

// --- 5. LÓGICA DE VENTANAS MODALES PARA HISTORIAS DE VIDEOS/TESTIMONIOS ---
const modal = document.getElementById('testimonial-modal');
const modalContent = document.getElementById('modal-dynamic-content');

// Datos enriquecidos de los testimonios basados en la investigación
const testimonialsData = {
    artesano: {
        title: "Don Manuel - Artesano de las Conchas",
        role: "Guardián de la Identidad en Playa La Libertad",
        quote: "\"Cada concha que el mar nos regala tiene una forma, una textura y un susurro del océano. Nuestro trabajo no es solo tallar, es escuchar lo que la costa quiere contar.\"",
        paragraphs: [
            "Don Manuel lleva más de 30 años recolectando conchas, caracoles y restos marinos en las orillas de La Libertad. Lo que para muchos es simple residuo del oleaje, para él es un lienzo en blanco para plasmar el alma de su pueblo.",
            "En la entrevista realizada por Jackelin Rivas, Don Manuel nos relató los desafíos de su arte: 'Antes, la gente no valoraba las artesanías de conchas, pensaban que eran baratijas. Hoy, con el turismo y un enfoque más ecológico, la gente entiende que esto es arte biodegradable y sostenible. No contaminamos, usamos lo que la naturaleza nos provee de forma limpia'.",
            "Su taller en el Mercado del Mar es un santuario de creatividad donde elabora desde delicados collares hasta réplicas de barcos a escala. A través del documental, hace un llamado a las nuevas generaciones a no dejar morir este oficio ancestral que conecta directamente con la historia marítima de El Salvador."
        ]
    },
    surfista: {
        title: "Alejandro - Surfista de El Tunco",
        role: "Atleta y Defensor Ecológico de las Olas",
        quote: "\"Correr una ola en El Tunco es una experiencia espiritual. El mar te enseña humildad, paciencia y respeto absoluto por la fuerza de la naturaleza.\"",
        paragraphs: [
            "Para Alejandro, nacido y criado en las costas de La Libertad, el surf no es solo un deporte olímpico o una atracción para turistas, sino un estilo de vida que define su día a día. Deslizarse sobre la mítica rompiente derecha de El Tunco requiere disciplina y una sintonía fina con el oleaje.",
            "En su entrevista con Magdalena Mejía, Alejandro comparte cómo el surf ha transformado la economía local: 'El Tunco antes era un caserío olvidado. El surf nos puso en el mapa mundial. Pero esto trae una gran responsabilidad: debemos proteger el océano. Si permitimos que el plástico y las aguas negras destruyan nuestras playas, destruiremos el motor de nuestra vida'.",
            "Alejandro trabaja activamente con fundaciones de jóvenes locales enseñándoles a surfear de forma gratuita a cambio de su participación en jornadas periódicas de limpieza de playas y conservación de manglares, uniendo el deporte con la regeneración ecológica costera."
        ]
    }
};

function openModal(type) {
    const data = testimonialsData[type];
    if (!data) return;

    // Crear e inyectar el HTML dinámico
    modalContent.innerHTML = `
        <div class="modal-narrative-header">
            <h3>${data.title}</h3>
            <p>${data.role}</p>
        </div>
        <div class="modal-body-text">
            <p class="modal-quote">${data.quote}</p>
            ${data.paragraphs.map(p => `<p>${p}</p>`).join('')}
        </div>
        <div style="text-align: center; margin-top: 30px;">
            <button class="btn-primary" onclick="closeModal()">Entendido</button>
        </div>
    `;

    // Abrir modal con clases CSS
    modal.classList.add('open');
    document.body.style.overflow = 'hidden'; // Prevenir scroll de fondo
}

function closeModal() {
    modal.classList.remove('open');
    document.body.style.overflow = ''; // Restaurar scroll
}

// Cerrar con tecla Escape
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modal.classList.contains('open')) {
        closeModal();
    }
});
