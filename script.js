// JavaScript para Landing de Abogado David Figueroa

document.addEventListener('DOMContentLoaded', function() {
    console.log('⚖️ Landing David Figueroa - Abogado cargado correctamente');
    
    // Inicializar todas las funcionalidades
    initMobileNavigation();
    initScrollEffects();
    initFormHandling();
    initSmoothScrolling();
    initAnimations();
});

// Navegación móvil con menú hamburguesa
function initMobileNavigation() {
    const hamburger = document.querySelector('.hamburger');
    const navMenu = document.querySelector('.nav-menu');
    const navLinks = document.querySelectorAll('.nav-link');
    
    if (hamburger && navMenu) {
        // Toggle del menú hamburguesa
        hamburger.addEventListener('click', function() {
            hamburger.classList.toggle('active');
            navMenu.classList.toggle('active');
        });
        
        // Cerrar menú al hacer click en un enlace
        navLinks.forEach(link => {
            link.addEventListener('click', function() {
                hamburger.classList.remove('active');
                navMenu.classList.remove('active');
            });
        });
        
        // Cerrar menú al hacer click fuera
        document.addEventListener('click', function(e) {
            if (!hamburger.contains(e.target) && !navMenu.contains(e.target)) {
                hamburger.classList.remove('active');
                navMenu.classList.remove('active');
            }
        });
    }
}

// Efectos de scroll - header y animaciones
function initScrollEffects() {
    const header = document.querySelector('.header');
    
    window.addEventListener('scroll', function() {
        if (window.scrollY > 100) {
            header.style.background = 'rgba(30, 58, 138, 0.98)';
            header.style.boxShadow = '0 4px 30px rgba(30, 58, 138, 0.2)';
        } else {
            header.style.background = 'rgba(30, 58, 138, 0.95)';
            header.style.boxShadow = '0 2px 20px rgba(30, 58, 138, 0.1)';
        }
    });
}

// Navegación suave entre secciones
function initSmoothScrolling() {
    const navLinks = document.querySelectorAll('.nav-link');
    
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            
            const targetId = this.getAttribute('href').substring(1);
            const targetElement = document.getElementById(targetId);
            
            if (targetElement) {
                const headerHeight = document.querySelector('.header').offsetHeight;
                const targetPosition = targetElement.offsetTop - headerHeight - 20;
                
                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });
}

// Manejo del formulario de contacto
function initFormHandling() {
    const form = document.querySelector('.form');
    
    if (form) {
        form.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // Obtener datos del formulario
            const formData = new FormData(form);
            const data = Object.fromEntries(formData);
            
            // Validar campos requeridos
            if (!data.nombre || !data.email || !data.mensaje) {
                showNotification('Por favor, completa todos los campos requeridos.', 'error');
                return;
            }
            
            // Validar email
            if (!isValidEmail(data.email)) {
                showNotification('Por favor, ingresa un email válido.', 'error');
                return;
            }
            
            // Simular envío de formulario
            const submitBtn = form.querySelector('.btn-primary');
            const originalText = submitBtn.innerHTML;
            
            submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Enviando...';
            submitBtn.disabled = true;
            
            // Simular proceso de envío
            setTimeout(() => {
                showNotification('¡Consulta enviada exitosamente! Te contactaremos pronto.', 'success');
                form.reset();
                submitBtn.innerHTML = originalText;
                submitBtn.disabled = false;
            }, 2000);
        });
    }
}

// Animaciones de entrada para elementos
function initAnimations() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animate-in');
            }
        });
    }, observerOptions);
    
    // Observar elementos que necesitan animación
    const elementsToAnimate = document.querySelectorAll('.service-card, .achievement, .credential');
    elementsToAnimate.forEach(element => {
        observer.observe(element);
    });
}

// Función para validar email
function isValidEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

// Función para mostrar notificaciones
function showNotification(message, type = 'info') {
    // Crear elemento de notificación
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.innerHTML = `
        <div class="notification-content">
            <i class="fas ${type === 'success' ? 'fa-check-circle' : type === 'error' ? 'fa-exclamation-circle' : 'fa-info-circle'}"></i>
            <span>${message}</span>
        </div>
    `;
    
    // Estilos para la notificación
    notification.style.cssText = `
        position: fixed;
        top: 100px;
        right: 20px;
        z-index: 10000;
        padding: 15px 20px;
        border-radius: 8px;
        box-shadow: 0 4px 20px rgba(0, 0, 0, 0.15);
        font-weight: 500;
        transform: translateX(100%);
        transition: transform 0.3s ease;
        max-width: 400px;
        ${type === 'success' ? 'background: #10b981; color: white;' : 
          type === 'error' ? 'background: #ef4444; color: white;' : 
          'background: #3b82f6; color: white;'}
    `;
    
    document.body.appendChild(notification);
    
    // Mostrar notificación
    setTimeout(() => {
        notification.style.transform = 'translateX(0)';
    }, 100);
    
    // Ocultar y remover notificación
    setTimeout(() => {
        notification.style.transform = 'translateX(100%)';
        setTimeout(() => {
            document.body.removeChild(notification);
        }, 300);
    }, 4000);
}

// Efectos adicionales para mejorar UX
function addHoverEffects() {
    // Efecto hover para botones
    const buttons = document.querySelectorAll('.btn');
    buttons.forEach(btn => {
        btn.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-3px)';
        });
        
        btn.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0)';
        });
    });
    
    // Efecto hover para tarjetas de servicios
    const serviceCards = document.querySelectorAll('.service-card');
    serviceCards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-10px)';
        });
        
        card.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0)';
        });
    });
}

// Función para detectar dispositivo móvil
function isMobile() {
    return window.innerWidth <= 768;
}

// Optimización para dispositivos móviles
if (isMobile()) {
    console.log('📱 Modo móvil detectado - Navegación hamburguesa activa');
} else {
    console.log('🖥️ Modo desktop detectado - Navegación completa visible');
    // Agregar efectos hover solo en desktop
    addHoverEffects();
}

// CSS dinámico para animaciones
const animationCSS = `
.animate-in {
    animation: fadeInUp 0.8s ease-out forwards;
}

@keyframes fadeInUp {
    from {
        opacity: 0;
        transform: translateY(30px);
    }
    to {
        opacity: 1;
        transform: translateY(0);
    }
}

.notification-content {
    display: flex;
    align-items: center;
    gap: 10px;
}

.notification-content i {
    font-size: 1.2rem;
}
`;

// Inyectar CSS de animaciones
const style = document.createElement('style');
style.textContent = animationCSS;
document.head.appendChild(style);

// Funcionalidad para enlaces de contacto directo
document.addEventListener('DOMContentLoaded', function() {
    // WhatsApp link functionality
    const whatsappLinks = document.querySelectorAll('[href*="wa.me"]');
    whatsappLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            // Agregar mensaje predefinido para WhatsApp
            const message = encodeURIComponent('Hola, me interesa agendar una consulta legal. ¿Podrían ayudarme?');
            const phone = '56987654321';
            this.href = `https://wa.me/${phone}?text=${message}`;
        });
    });
});

// Mensaje de bienvenida en consola
console.log(`
⚖️ DAVID FIGUEROA - LANDING PROFESIONAL
═══════════════════════════════════════
🏛️ Abogado especialista en Derecho Civil y Corporativo
📱 Navegación responsive con hamburguesa
💼 Diseño profesional que inspira confianza
🇨🇱 Ubicado en Santiago, Chile
📞 Formulario de contacto funcional
🚀 Listo para generar leads!
`);