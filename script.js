// Variables globales
let countdownInterval;
let purchaseNotificationInterval;
let stockCount = 23;

// Inicializar cuando cargue la página
document.addEventListener('DOMContentLoaded', function() {
    initializeCountdown();
    initializePurchaseNotifications();
    initializeFAQ();
    initializeScrollEffects();
    initializeFormSubmissions();
    trackUserBehavior();
});

// ==================== COUNTDOWN TIMER ====================
function initializeCountdown() {
    // Establecer tiempo inicial (48 horas desde ahora)
    let endTime = new Date().getTime() + (48 * 60 * 60 * 1000);
    
    // Si ya existe en localStorage, usar ese tiempo
    if (localStorage.getItem('countdownEndTime')) {
        endTime = parseInt(localStorage.getItem('countdownEndTime'));
    } else {
        localStorage.setItem('countdownEndTime', endTime);
    }
    
    updateCountdown(endTime);
    
    countdownInterval = setInterval(() => {
        updateCountdown(endTime);
    }, 1000);
}

function updateCountdown(endTime) {
    const now = new Date().getTime();
    const timeLeft = endTime - now;
    
    if (timeLeft > 0) {
        const hours = Math.floor(timeLeft / (1000 * 60 * 60));
        const minutes = Math.floor((timeLeft % (1000 * 60 * 60)) / (1000 * 60));
        const seconds = Math.floor((timeLeft % (1000 * 60)) / 1000);
        
        const display = `${hours.toString().padStart(2, '0')}:${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;
        
        // Actualizar todos los contadores
        const countdownElements = document.querySelectorAll('#countdown-top, #countdown-main');
        countdownElements.forEach(element => {
            if (element) element.textContent = display;
        });
        
        // Reducir stock ocasionalmente
        if (Math.random() < 0.001) { // 0.1% probabilidad cada segundo
            reduceStock();
        }
    } else {
        // Tiempo agotado - reiniciar por 24 horas más
        const newEndTime = new Date().getTime() + (24 * 60 * 60 * 1000);
        localStorage.setItem('countdownEndTime', newEndTime);
        updateCountdown(newEndTime);
    }
}

function reduceStock() {
    if (stockCount > 5) {
        stockCount--;
        const stockElement = document.getElementById('stock');
        if (stockElement) {
            stockElement.textContent = stockCount;
            
            // Efecto visual de reducción
            stockElement.style.color = '#e74c3c';
            stockElement.style.transform = 'scale(1.2)';
            
            setTimeout(() => {
                stockElement.style.color = '#FFD700';
                stockElement.style.transform = 'scale(1)';
            }, 500);
        }
    }
}

// ==================== NOTIFICACIONES DE COMPRA ====================
function initializePurchaseNotifications() {
    const notifications = [
        { name: "María González", city: "Bogotá", time: "3 minutos", avatar: 1 },
        { name: "Carlos Rodríguez", city: "Medellín", time: "7 minutos", avatar: 2 },
        { name: "Ana Martínez", city: "Cali", time: "12 minutos", avatar: 3 },
        { name: "Luis Hernández", city: "Barranquilla", time: "18 minutos", avatar: 4 },
        { name: "Laura Torres", city: "Bucaramanga", time: "25 minutos", avatar: 5 },
        { name: "Diego Silva", city: "Pereira", time: "31 minutos", avatar: 6 },
        { name: "Camila López", city: "Manizales", time: "38 minutos", avatar: 7 },
        { name: "Andrés Vargas", city: "Ibagué", time: "45 minutos", avatar: 8 }
    ];
    
    let currentIndex = 0;
    
    function showNotification() {
        const notification = document.getElementById('purchase-notification');
        if (!notification) return;
        
        const data = notifications[currentIndex];
        
        // Actualizar contenido
        const img = notification.querySelector('img');
        const strong = notification.querySelector('strong');
        const span = notification.querySelector('span');
        
        if (img) img.src = `https://i.pravatar.cc/50?img=${data.avatar}`;
        if (strong) strong.textContent = `${data.name} de ${data.city}`;
        if (span) span.textContent = `compró el pack hace ${data.time}`;
        
        // Mostrar notificación
        notification.classList.add('show');
        
        // Ocultar después de 4 segundos
        setTimeout(() => {
            notification.classList.remove('show');
        }, 4000);
        
        // Siguiente notificación
        currentIndex = (currentIndex + 1) % notifications.length;
    }
    
    // Primera notificación después de 10 segundos
    setTimeout(showNotification, 10000);
    
    // Notificaciones cada 30-60 segundos
    purchaseNotificationInterval = setInterval(() => {
        const randomDelay = Math.random() * 30000 + 30000; // 30-60 segundos
        setTimeout(showNotification, randomDelay);
    }, 60000);
}

function closeNotification() {
    const notification = document.getElementById('purchase-notification');
    if (notification) {
        notification.classList.remove('show');
    }
}

// ==================== FAQ ACCORDION ====================
function initializeFAQ() {
    const faqItems = document.querySelectorAll('.faq-item');
    
    faqItems.forEach(item => {
        const question = item.querySelector('.faq-question');
        
        question.addEventListener('click', () => {
            // Cerrar otros items
            faqItems.forEach(otherItem => {
                if (otherItem !== item) {
                    otherItem.classList.remove('active');
                }
            });
            
            // Toggle el item actual
            item.classList.toggle('active');
            
            // Analytics
            if (typeof gtag !== 'undefined') {
                gtag('event', 'FAQ', {
                    'event_category': 'Engagement',
                    'event_label': question.textContent.trim()
                });
            }
        });
    });
}

// ==================== EFECTOS DE SCROLL ====================
function initializeScrollEffects() {
    // Intersection Observer para animaciones
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animate-in');
            }
        });
    }, observerOptions);
    
    // Observar elementos que se deben animar
    const animateElements = document.querySelectorAll('.solution-card, .include-item, .testimonial-card, .gallery-item');
    animateElements.forEach(el => observer.observe(el));
    
    // Efecto parallax suave en hero
    window.addEventListener('scroll', () => {
        const scrolled = window.pageYOffset;
        const heroImage = document.querySelector('.main-hero-img');
        
        if (heroImage && scrolled < window.innerHeight) {
            heroImage.style.transform = `perspective(1000px) rotateY(-5deg) translateY(${scrolled * 0.1}px)`;
        }
    });
}

// ==================== NAVEGACIÓN SUAVE ====================
function scrollToOffer() {
    const offerSection = document.getElementById('offer');
    if (offerSection) {
        offerSection.scrollIntoView({ 
            behavior: 'smooth',
            block: 'start'
        });
        
        // Analytics
        if (typeof gtag !== 'undefined') {
            gtag('event', 'CTA_Click', {
                'event_category': 'Conversion',
                'event_label': 'Scroll_to_Offer'
            });
        }
        
        // Facebook Pixel
        if (typeof fbq !== 'undefined') {
            fbq('track', 'InitiateCheckout');
        }
    }
}

function scrollToSolution() {
    const solutionSection = document.getElementById('solution');
    if (solutionSection) {
        solutionSection.scrollIntoView({ 
            behavior: 'smooth',
            block: 'start'
        });
    }
}

// ==================== PROCESAMIENTO DE COMPRA ====================
function processPurchase() {
    // Obtener configuración del precio
    const currentPrice = window.envConfig ? window.envConfig.get('CURRENT_PRICE') : '27';
    const currencySymbol = window.envConfig ? window.envConfig.get('CURRENCY_SYMBOL') : '$';
    const whatsappNumber = window.envConfig ? window.envConfig.get('BUSINESS_WHATSAPP') : '573001234567';
    const hotmartUrl = window.envConfig ? window.envConfig.get('HOTMART_CHECKOUT_URL') : null;

    // Analytics antes de redireccionar
    if (typeof gtag !== 'undefined') {
        gtag('event', 'Purchase_Intent', {
            'event_category': 'Conversion',
            'event_label': 'Buy_Button_Click',
            'value': parseInt(currentPrice)
        });
    }

    // Facebook Pixel
    if (typeof fbq !== 'undefined') {
        fbq('track', 'InitiateCheckout', {
            value: parseInt(currentPrice),
            currency: 'USD'
        });
    }

    // Si hay URL de Hotmart configurada, usarla
    if (hotmartUrl && hotmartUrl !== 'https://hotmart.com/es/marketplace/productos/TU-PRODUCTO-ID') {
        // Redirigir a Hotmart
        window.open(hotmartUrl, '_blank');

        // Analytics para Hotmart
        if (typeof gtag !== 'undefined') {
            gtag('event', 'begin_checkout', {
                'event_category': 'ecommerce',
                'currency': 'USD',
                'value': parseInt(currentPrice)
            });
        }
    } else {
        // Fallback: redirigir a WhatsApp
        const whatsappMessage = encodeURIComponent(
            `¡Hola! Quiero comprar el pack completo de 450+ recetas para mascotas por ${currencySymbol}${currentPrice}. ¿Cómo puedo proceder con el pago?`
        );

        window.open(`https://wa.me/${whatsappNumber}?text=${whatsappMessage}`, '_blank');

        // Analytics para WhatsApp fallback
        if (typeof gtag !== 'undefined') {
            gtag('event', 'whatsapp_purchase_intent', {
                'event_category': 'alternative_checkout',
                'value': parseInt(currentPrice)
            });
        }
    }
}

// ==================== FORMULARIOS ====================
function initializeFormSubmissions() {
    // Captura de emails (si tienes formularios de lead magnet)
    const emailForms = document.querySelectorAll('form[id*="email"]');
    
    emailForms.forEach(form => {
        form.addEventListener('submit', function(e) {
            e.preventDefault();
            
            const emailInput = form.querySelector('input[type="email"]');
            const email = emailInput ? emailInput.value : '';
            
            if (email) {
                captureEmail(email);
                
                // Mostrar mensaje de éxito
                showSuccessMessage('¡Gracias! Te enviaremos las recetas gratis a tu email.');
                
                // Limpiar formulario
                emailInput.value = '';
            }
        });
    });
}

function captureEmail(email) {
    // Analytics
    if (typeof gtag !== 'undefined') {
        gtag('event', 'Lead', {
            'event_category': 'Conversion',
            'event_label': 'Email_Capture'
        });
    }
    
    // Facebook Pixel
    if (typeof fbq !== 'undefined') {
        fbq('track', 'Lead');
    }
    
    // Aquí enviarías el email a tu sistema
    // Ejemplo con Google Sheets (necesitas configurar un webhook)
    /*
    fetch('TU_WEBHOOK_URL', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
        },
        body: JSON.stringify({
            email: email,
            timestamp: new Date().toISOString(),
            source: 'landing_page'
        })
    }).catch(error => console.log('Error:', error));
    */
    
    console.log('Email capturado:', email);
}

function showSuccessMessage(message) {
    // Crear elemento de mensaje
    const messageDiv = document.createElement('div');
    messageDiv.className = 'success-message';
    messageDiv.innerHTML = `
        <div style="
            position: fixed;
            top: 50%;
            left: 50%;
            transform: translate(-50%, -50%);
            background: #4CAF50;
            color: white;
            padding: 20px 30px;
            border-radius: 12px;
            box-shadow: 0 10px 30px rgba(0,0,0,0.2);
            z-index: 10001;
            font-weight: 600;
            text-align: center;
        ">
            <i class="fas fa-check-circle" style="margin-right: 10px;"></i>
            ${message}
        </div>
        <div style="
            position: fixed;
            top: 0;
            left: 0;
            right: 0;
            bottom: 0;
            background: rgba(0,0,0,0.5);
            z-index: 10000;
        "></div>
    `;
    
    document.body.appendChild(messageDiv);
    
    // Remover después de 3 segundos
    setTimeout(() => {
        document.body.removeChild(messageDiv);
    }, 3000);
}

// ==================== TRACKING Y ANALYTICS ====================
function trackUserBehavior() {
    // Tiempo en página
    const startTime = Date.now();
    
    window.addEventListener('beforeunload', () => {
        const timeSpent = Math.round((Date.now() - startTime) / 1000);
        
        if (typeof gtag !== 'undefined') {
            gtag('event', 'Time_on_Page', {
                'event_category': 'Engagement',
                'value': timeSpent
            });
        }
    });
    
    // Scroll depth tracking
    let maxScroll = 0;
    
    window.addEventListener('scroll', () => {
        const scrollPercent = Math.round((window.scrollY / (document.body.scrollHeight - window.innerHeight)) * 100);
        
        if (scrollPercent > maxScroll) {
            maxScroll = scrollPercent;
            
            // Trackear hitos de scroll
            if (scrollPercent >= 25 && maxScroll < 25) {
                trackScrollMilestone(25);
            } else if (scrollPercent >= 50 && maxScroll < 50) {
                trackScrollMilestone(50);
            } else if (scrollPercent >= 75 && maxScroll < 75) {
                trackScrollMilestone(75);
            } else if (scrollPercent >= 90 && maxScroll < 90) {
                trackScrollMilestone(90);
            }
        }
    });
    
    // Click tracking en CTAs
    document.querySelectorAll('button[class*="cta"], a[class*="cta"]').forEach(cta => {
        cta.addEventListener('click', function() {
            if (typeof gtag !== 'undefined') {
                gtag('event', 'CTA_Click', {
                    'event_category': 'Conversion',
                    'event_label': this.textContent.trim()
                });
            }
        });
    });
    
    // WhatsApp clicks
    document.querySelectorAll('a[href*="wa.me"]').forEach(link => {
        link.addEventListener('click', () => {
            if (typeof gtag !== 'undefined') {
                gtag('event', 'WhatsApp', {
                    'event_category': 'Contact',
                    'event_label': 'Click'
                });
            }
            
            if (typeof fbq !== 'undefined') {
                fbq('track', 'Contact');
            }
        });
    });
}

function trackScrollMilestone(percent) {
    if (typeof gtag !== 'undefined') {
        gtag('event', 'Scroll', {
            'event_category': 'Engagement',
            'event_label': `${percent}%`
        });
    }
}

// ==================== POP-UP DE SALIDA ====================
let exitIntentShown = false;

document.addEventListener('mouseleave', (e) => {
    if (e.clientY <= 0 && !exitIntentShown && window.scrollY > 1000) {
        exitIntentShown = true;
        showExitPopup();
    }
});

function showExitPopup() {
    const popup = document.createElement('div');
    popup.className = 'exit-popup-overlay';
    popup.innerHTML = `
        <div class="exit-popup" style="
            position: fixed;
            top: 50%;
            left: 50%;
            transform: translate(-50%, -50%);
            background: white;
            padding: 40px;
            border-radius: 20px;
            box-shadow: 0 20px 60px rgba(0,0,0,0.3);
            z-index: 10001;
            text-align: center;
            max-width: 500px;
            width: 90%;
        ">
            <button class="close-popup" onclick="closeExitPopup()" style="
                position: absolute;
                top: 15px;
                right: 20px;
                background: none;
                border: none;
                font-size: 24px;
                cursor: pointer;
                color: #999;
            ">×</button>
            
            <h2 style="color: #FF6B35; margin-bottom: 15px; font-size: 2rem;">
                ¡ESPERA! 🐾
            </h2>
            
            <p style="font-size: 1.2rem; margin-bottom: 10px; color: #333;">
                ¿Te vas sin tu <strong>REGALO</strong>?
            </p>
            
            <p style="font-size: 1.4rem; color: #4CAF50; font-weight: bold; margin-bottom: 20px;">
                5 Recetas GRATIS + Guía de Transición
            </p>
            
            <input type="email" placeholder="Tu mejor email aquí" id="exit-email" style="
                width: 100%;
                padding: 15px;
                border: 2px solid #ddd;
                border-radius: 10px;
                font-size: 16px;
                margin-bottom: 20px;
            ">
            
            <button onclick="claimGift()" style="
                background: linear-gradient(135deg, #FF6B35 0%, #F7931E 100%);
                color: white;
                border: none;
                padding: 15px 30px;
                border-radius: 25px;
                font-size: 1.1rem;
                font-weight: bold;
                cursor: pointer;
                width: 100%;
                margin-bottom: 15px;
            ">
                QUIERO MI REGALO →
            </button>
            
            <p style="font-size: 12px; color: #999;">
                🔒 Cero spam, solo amor perruno
            </p>
        </div>
        
        <div style="
            position: fixed;
            top: 0;
            left: 0;
            right: 0;
            bottom: 0;
            background: rgba(0,0,0,0.7);
            z-index: 10000;
        " onclick="closeExitPopup()"></div>
    `;
    
    document.body.appendChild(popup);
    
    // Analytics
    if (typeof gtag !== 'undefined') {
        gtag('event', 'Exit_Intent', {
            'event_category': 'Engagement',
            'event_label': 'Popup_Shown'
        });
    }
}

function closeExitPopup() {
    const popup = document.querySelector('.exit-popup-overlay');
    if (popup) {
        document.body.removeChild(popup);
    }
}

function claimGift() {
    const email = document.getElementById('exit-email').value;
    
    if (email && email.includes('@')) {
        captureEmail(email);
        
        // Cerrar popup
        closeExitPopup();
        
        // Mostrar mensaje de éxito
        showSuccessMessage('¡Perfecto! Te enviaremos las 5 recetas gratis en unos minutos.');
        
        // Analytics
        if (typeof gtag !== 'undefined') {
            gtag('event', 'Lead_Magnet', {
                'event_category': 'Conversion',
                'event_label': 'Exit_Intent_Gift'
            });
        }
    } else {
        alert('Por favor, ingresa un email válido');
    }
}

// ==================== UTILIDADES ====================
// Función para detectar dispositivo móvil
function isMobile() {
    return window.innerWidth <= 768;
}

// Función para formatear números
function formatNumber(num) {
    return new Intl.NumberFormat('es-CO').format(num);
}

// Función para generar timestamp
function getTimestamp() {
    return new Date().toISOString();
}

// Limpiar intervalos cuando se cierre la página
window.addEventListener('beforeunload', () => {
    if (countdownInterval) clearInterval(countdownInterval);
    if (purchaseNotificationInterval) clearInterval(purchaseNotificationInterval);
});

// Agregar estilos CSS para animaciones dinámicas
const dynamicStyles = document.createElement('style');
dynamicStyles.textContent = `
    .animate-in {
        animation: slideInUp 0.6s ease-out forwards;
    }
    
    @keyframes slideInUp {
        from {
            opacity: 0;
            transform: translateY(30px);
        }
        to {
            opacity: 1;
            transform: translateY(0);
        }
    }
    
    .success-message {
        animation: popIn 0.3s ease-out;
    }
    
    @keyframes popIn {
        from {
            opacity: 0;
            transform: translate(-50%, -50%) scale(0.8);
        }
        to {
            opacity: 1;
            transform: translate(-50%, -50%) scale(1);
        }
    }
`;

document.head.appendChild(dynamicStyles);

