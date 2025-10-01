// ==================== CARGADOR DE CONFIGURACIÓN .ENV ====================
// Este archivo lee la configuración del archivo .env y la aplica a la página

class EnvConfig {
    constructor() {
        this.config = {};
        this.loadEnvConfig();
    }

    // Cargar configuración desde .env
    async loadEnvConfig() {
        try {
            // En un entorno real, esto se haría en el servidor
            // Para demo, usamos valores por defecto que pueden sobrescribirse
            this.setDefaultConfig();

            // Si hay un archivo .env accesible, intentar cargarlo
            await this.tryLoadEnvFile();

            // Aplicar configuración a la página
            this.applyConfigToPage();
        } catch (error) {
            console.warn('No se pudo cargar .env, usando configuración por defecto:', error);
            this.applyConfigToPage();
        }
    }

    setDefaultConfig() {
        this.config = {
            // Información básica
            BUSINESS_NAME: 'RecetasPeludos',
            BUSINESS_PHONE: '+57 300 123 4567',
            BUSINESS_WHATSAPP: '573001234567',
            BUSINESS_EMAIL: 'hola@recetaspeludos.com',

            // Redes sociales
            INSTAGRAM_URL: 'https://www.instagram.com/recetaspeludos',
            INSTAGRAM_FOLLOWERS: '10K',
            FACEBOOK_URL: 'https://www.facebook.com/recetaspeludos',
            FACEBOOK_FOLLOWERS: '5.2K',
            TIKTOK_URL: 'https://www.tiktok.com/@recetaspeludos',
            TIKTOK_FOLLOWERS: '25K',
            YOUTUBE_URL: 'https://www.youtube.com/@recetaspeludos',
            YOUTUBE_FOLLOWERS: '8K',

            // Producto
            CURRENT_PRICE: '27',
            REGULAR_PRICE: '97',
            CURRENCY_SYMBOL: '$',

            // Hotmart
            HOTMART_CHECKOUT_URL: 'https://hotmart.com/es/marketplace/productos/TU-PRODUCTO-ID'
        };
    }

    // Intentar cargar desde archivo .env (solo funciona en servidor)
    async tryLoadEnvFile() {
        // En producción, esto se manejaría del lado del servidor
        // Por ahora, permitimos sobrescribir via localStorage o variables globales

        if (typeof window !== 'undefined' && window.ENV_OVERRIDE) {
            Object.assign(this.config, window.ENV_OVERRIDE);
        }

        // También revisar localStorage para configuración personalizada
        const savedConfig = localStorage.getItem('env_config');
        if (savedConfig) {
            try {
                const parsedConfig = JSON.parse(savedConfig);
                Object.assign(this.config, parsedConfig);
            } catch (e) {
                console.warn('Error parsing saved config:', e);
            }
        }
    }

    // Aplicar configuración a elementos de la página
    applyConfigToPage() {
        // Actualizar información de contacto
        this.updateContactInfo();

        // Actualizar redes sociales
        this.updateSocialLinks();

        // Actualizar precios
        this.updatePricing();

        // Actualizar enlaces de compra
        this.updatePurchaseLinks();

        console.log('✅ Configuración aplicada correctamente');
    }

    updateContactInfo() {
        // Teléfono
        const phoneElements = document.querySelectorAll('[data-phone], .phone-number');
        phoneElements.forEach(el => {
            el.textContent = this.config.BUSINESS_PHONE;
            if (el.tagName === 'A') {
                el.href = `tel:${this.config.BUSINESS_PHONE}`;
            }
        });

        // Email
        const emailElements = document.querySelectorAll('[data-email], .email-address');
        emailElements.forEach(el => {
            el.textContent = this.config.BUSINESS_EMAIL;
            if (el.tagName === 'A') {
                el.href = `mailto:${this.config.BUSINESS_EMAIL}`;
            }
        });

        // WhatsApp
        const whatsappLinks = document.querySelectorAll('a[href*="wa.me"], .whatsapp-float');
        const whatsappMessage = encodeURIComponent('Hola! Vi las recetas para mascotas y quiero más información');
        whatsappLinks.forEach(link => {
            link.href = `https://wa.me/${this.config.BUSINESS_WHATSAPP}?text=${whatsappMessage}`;
        });
    }

    updateSocialLinks() {
        const socialPlatforms = {
            'instagram': this.config.INSTAGRAM_URL,
            'facebook': this.config.FACEBOOK_URL,
            'tiktok': this.config.TIKTOK_URL,
            'youtube': this.config.YOUTUBE_URL
        };

        Object.entries(socialPlatforms).forEach(([platform, url]) => {
            // Actualizar enlaces
            const links = document.querySelectorAll(`a[href*="${platform}"], .${platform}-link, [data-social="${platform}"]`);
            links.forEach(link => {
                if (url && url !== '') {
                    link.href = url;
                    link.style.display = 'inline-block';
                } else {
                    link.style.display = 'none';
                }
            });

            // Actualizar contadores de seguidores
            const followerKey = `${platform.toUpperCase()}_FOLLOWERS`;
            if (this.config[followerKey]) {
                const followerElements = document.querySelectorAll(`[data-followers="${platform}"], .${platform}-followers`);
                followerElements.forEach(el => {
                    el.textContent = this.config[followerKey];
                });
            }
        });
    }

    updatePricing() {
        // Precio actual
        const currentPriceElements = document.querySelectorAll('[data-price="current"], .current-price, .price-amount');
        currentPriceElements.forEach(el => {
            el.textContent = `${this.config.CURRENCY_SYMBOL}${this.config.CURRENT_PRICE}`;
        });

        // Precio regular
        const regularPriceElements = document.querySelectorAll('[data-price="regular"], .regular-price, .old-price .price-amount');
        regularPriceElements.forEach(el => {
            el.textContent = `${this.config.CURRENCY_SYMBOL}${this.config.REGULAR_PRICE}`;
        });
    }

    updatePurchaseLinks() {
        // Botones de compra
        const purchaseButtons = document.querySelectorAll('.cta-buy, [data-action="purchase"], .buy-button');
        purchaseButtons.forEach(button => {
            button.onclick = () => {
                // Tracking
                if (typeof gtag !== 'undefined') {
                    gtag('event', 'begin_checkout', {
                        currency: 'USD',
                        value: this.config.CURRENT_PRICE
                    });
                }

                if (typeof fbq !== 'undefined') {
                    fbq('track', 'InitiateCheckout', {
                        value: this.config.CURRENT_PRICE,
                        currency: 'USD'
                    });
                }

                // Redirigir a Hotmart
                window.open(this.config.HOTMART_CHECKOUT_URL, '_blank');
            };
        });
    }

    // Método para actualizar configuración dinámicamente
    updateConfig(newConfig) {
        Object.assign(this.config, newConfig);
        localStorage.setItem('env_config', JSON.stringify(this.config));
        this.applyConfigToPage();
    }

    // Obtener valor de configuración
    get(key) {
        return this.config[key];
    }

    // Establecer valor de configuración
    set(key, value) {
        this.config[key] = value;
        localStorage.setItem('env_config', JSON.stringify(this.config));
        this.applyConfigToPage();
    }
}

// Inicializar configuración cuando cargue la página
document.addEventListener('DOMContentLoaded', function() {
    window.envConfig = new EnvConfig();
});

// Para desarrollo - permitir sobrescribir configuración desde consola
if (typeof window !== 'undefined') {
    window.updateEnvConfig = function(config) {
        if (window.envConfig) {
            window.envConfig.updateConfig(config);
        } else {
            window.ENV_OVERRIDE = config;
        }
    };
}

// Exportar para uso en otros scripts
if (typeof module !== 'undefined' && module.exports) {
    module.exports = EnvConfig;
}