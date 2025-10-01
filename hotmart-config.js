// ==================== CONFIGURACIÓN ESPECÍFICA PARA HOTMART ====================

// Configuración del producto
const HOTMART_CONFIG = {
    // Reemplaza con tu información real de Hotmart
    productId: 'TU-PRODUCTO-ID',
    checkoutUrl: 'https://hotmart.com/es/marketplace/productos/TU-PRODUCTO-ID',
    affiliateProgram: true,
    upsellEnabled: true,
    
    // Precios y ofertas
    pricing: {
        regularPrice: 97,
        salePrice: 27,
        currency: 'USD',
        discountPercentage: 72
    },
    
    // Configuración de tracking
    tracking: {
        hotmartPixel: 'TU-HOTMART-PIXEL-ID',
        googleAnalytics: 'TU-GA-ID',
        facebookPixel: 'TU-FB-PIXEL-ID'
    }
};

// ==================== INTEGRACIÓN CON HOTMART ====================

// Función para procesar compra en Hotmart
function processHotmartPurchase() {
    // Tracking de intención de compra
    trackPurchaseIntent();
    
    // Preparar datos del producto
    const productData = {
        product_id: HOTMART_CONFIG.productId,
        price: HOTMART_CONFIG.pricing.salePrice,
        currency: HOTMART_CONFIG.pricing.currency,
        timestamp: new Date().toISOString()
    };
    
    // Guardar datos localmente para seguimiento
    localStorage.setItem('purchase_intent', JSON.stringify(productData));
    
    // Redirigir a Hotmart
    window.location.href = HOTMART_CONFIG.checkoutUrl;
}

// Tracking específico para Hotmart
function trackPurchaseIntent() {
    // Google Analytics Enhanced Ecommerce
    if (typeof gtag !== 'undefined') {
        gtag('event', 'begin_checkout', {
            currency: HOTMART_CONFIG.pricing.currency,
            value: HOTMART_CONFIG.pricing.salePrice,
            items: [{
                item_id: HOTMART_CONFIG.productId,
                item_name: 'Pack Recetas Mascotas',
                category: 'Digital Products',
                quantity: 1,
                price: HOTMART_CONFIG.pricing.salePrice
            }]
        });
    }
    
    // Facebook Pixel
    if (typeof fbq !== 'undefined') {
        fbq('track', 'InitiateCheckout', {
            value: HOTMART_CONFIG.pricing.salePrice,
            currency: HOTMART_CONFIG.pricing.currency,
            content_name: 'Pack Recetas Mascotas',
            content_category: 'Digital Products'
        });
    }
    
    // Hotmart Pixel (si tienes uno personalizado)
    if (window.hotmartTrack && HOTMART_CONFIG.tracking.hotmartPixel) {
        window.hotmartTrack('checkout_initiated', {
            product_id: HOTMART_CONFIG.productId,
            value: HOTMART_CONFIG.pricing.salePrice
        });
    }
}

// ==================== CONFIGURACIÓN DE AFILIADOS ====================

// Detectar si viene de un afiliado
function detectAffiliate() {
    const urlParams = new URLSearchParams(window.location.search);
    const affiliateId = urlParams.get('aff') || urlParams.get('affiliate');
    
    if (affiliateId) {
        // Guardar ID del afiliado
        localStorage.setItem('affiliate_id', affiliateId);
        
        // Tracking del afiliado
        if (typeof gtag !== 'undefined') {
            gtag('event', 'affiliate_visit', {
                affiliate_id: affiliateId,
                event_category: 'Affiliate'
            });
        }
        
        // Actualizar link de checkout con afiliado
        HOTMART_CONFIG.checkoutUrl += `?aff=${affiliateId}`;
    }
}

// ==================== UPSELLS Y DOWNSELLS ====================

// Configuración de upsells
const UPSELL_CONFIG = {
    enabled: true,
    products: [
        {
            id: 'upsell-1',
            name: 'Consulta Veterinaria Personal',
            price: 47,
            description: 'Sesión 1-a-1 con veterinario especialista'
        },
        {
            id: 'upsell-2',
            name: 'Pack Premium + Videos',
            price: 67,
            description: 'Recetas + videos explicativos paso a paso'
        }
    ]
};

// Función para mostrar upsell después de compra
function showUpsellOffer(upsellId) {
    const upsell = UPSELL_CONFIG.products.find(p => p.id === upsellId);
    
    if (!upsell) return;
    
    // Crear popup de upsell
    const upsellPopup = document.createElement('div');
    upsellPopup.innerHTML = `
        <div style="
            position: fixed;
            top: 0; left: 0; right: 0; bottom: 0;
            background: rgba(0,0,0,0.8);
            z-index: 10000;
            display: flex;
            align-items: center;
            justify-content: center;
        ">
            <div style="
                background: white;
                padding: 40px;
                border-radius: 20px;
                max-width: 500px;
                text-align: center;
                box-shadow: 0 20px 60px rgba(0,0,0,0.3);
            ">
                <h2 style="color: #FF6B35; margin-bottom: 20px;">
                    ¡ESPERA! Una Oferta Especial Para Ti 🎁
                </h2>
                
                <h3 style="margin-bottom: 15px;">${upsell.name}</h3>
                <p style="margin-bottom: 20px; color: #666;">${upsell.description}</p>
                
                <div style="margin-bottom: 30px;">
                    <span style="font-size: 2rem; color: #4CAF50; font-weight: bold;">
                        Solo $${upsell.price}
                    </span>
                    <p style="font-size: 14px; color: #999;">
                        (Oferta válida solo por 10 minutos)
                    </p>
                </div>
                
                <button onclick="acceptUpsell('${upsell.id}')" style="
                    background: #4CAF50; color: white; border: none;
                    padding: 15px 30px; border-radius: 25px;
                    font-size: 1.1rem; font-weight: bold;
                    cursor: pointer; margin-right: 15px;
                ">
                    ¡SÍ, LO QUIERO!
                </button>
                
                <button onclick="declineUpsell()" style="
                    background: #999; color: white; border: none;
                    padding: 15px 30px; border-radius: 25px;
                    cursor: pointer;
                ">
                    No, gracias
                </button>
            </div>
        </div>
    `;
    
    document.body.appendChild(upsellPopup);
    
    // Auto-cerrar después de 10 minutos
    setTimeout(() => {
        if (document.body.contains(upsellPopup)) {
            document.body.removeChild(upsellPopup);
        }
    }, 600000); // 10 minutos
}

function acceptUpsell(upsellId) {
    // Tracking del upsell
    if (typeof gtag !== 'undefined') {
        gtag('event', 'upsell_accepted', {
            upsell_id: upsellId,
            event_category: 'Upsell'
        });
    }
    
    // Redirigir al checkout del upsell
    window.location.href = `https://hotmart.com/es/marketplace/productos/${upsellId}`;
}

function declineUpsell() {
    // Cerrar popup
    const popup = document.querySelector('[style*="position: fixed"]');
    if (popup) {
        document.body.removeChild(popup.parentElement);
    }
    
    // Tracking
    if (typeof gtag !== 'undefined') {
        gtag('event', 'upsell_declined', {
            event_category: 'Upsell'
        });
    }
}

// ==================== RECUPERACIÓN DE CARRITOS ABANDONADOS ====================

// Detectar abandono del checkout
function trackCheckoutAbandonment() {
    let checkoutStarted = false;
    
    // Marcar cuando inicia checkout
    document.addEventListener('click', function(e) {
        if (e.target.matches('.cta-buy, [onclick*="processPurchase"]')) {
            checkoutStarted = true;
            localStorage.setItem('checkout_started', Date.now());
        }
    });
    
    // Detectar si sale sin completar
    window.addEventListener('beforeunload', function() {
        if (checkoutStarted) {
            // Marcar como carrito abandonado
            localStorage.setItem('cart_abandoned', Date.now());
            
            // Tracking
            if (typeof gtag !== 'undefined') {
                gtag('event', 'checkout_abandoned', {
                    event_category: 'Ecommerce'
                });
            }
        }
    });
}

// Mostrar oferta de recuperación
function showRecoveryOffer() {
    const abandoned = localStorage.getItem('cart_abandoned');
    const lastVisit = localStorage.getItem('last_visit');
    
    if (abandoned && !lastVisit) {
        // Primera visita después de abandono
        setTimeout(() => {
            showSpecialRecoveryPopup();
        }, 5000);
    }
    
    localStorage.setItem('last_visit', Date.now());
}

function showSpecialRecoveryPopup() {
    const popup = document.createElement('div');
    popup.innerHTML = `
        <div style="
            position: fixed; top: 0; left: 0; right: 0; bottom: 0;
            background: rgba(0,0,0,0.8); z-index: 10000;
            display: flex; align-items: center; justify-content: center;
        ">
            <div style="
                background: white; padding: 40px; border-radius: 20px;
                max-width: 500px; text-align: center;
                box-shadow: 0 20px 60px rgba(0,0,0,0.3);
            ">
                <h2 style="color: #e74c3c; margin-bottom: 20px;">
                    ¡Te Extrañamos! 💔
                </h2>
                
                <p style="margin-bottom: 20px;">
                    Vemos que estuviste interesado en nuestro pack de recetas...
                </p>
                
                <p style="font-size: 1.2rem; color: #4CAF50; font-weight: bold; margin-bottom: 20px;">
                    ¡Te damos 10% de descuento adicional!
                </p>
                
                <div style="margin-bottom: 30px;">
                    <span style="text-decoration: line-through; color: #999;">$27</span>
                    <span style="font-size: 2rem; color: #e74c3c; font-weight: bold; margin-left: 10px;">
                        $24
                    </span>
                </div>
                
                <button onclick="acceptRecoveryOffer()" style="
                    background: #e74c3c; color: white; border: none;
                    padding: 15px 30px; border-radius: 25px;
                    font-size: 1.1rem; font-weight: bold; cursor: pointer;
                    width: 100%; margin-bottom: 15px;
                ">
                    ¡ACEPTO LA OFERTA!
                </button>
                
                <button onclick="closeRecoveryPopup()" style="
                    background: none; border: none; color: #999;
                    cursor: pointer; text-decoration: underline;
                ">
                    No, gracias
                </button>
            </div>
        </div>
    `;
    
    document.body.appendChild(popup);
}

function acceptRecoveryOffer() {
    // Limpiar flags de abandono
    localStorage.removeItem('cart_abandoned');
    
    // Tracking
    if (typeof gtag !== 'undefined') {
        gtag('event', 'recovery_offer_accepted', {
            event_category: 'Recovery'
        });
    }
    
    // Redirigir con descuento especial
    window.location.href = HOTMART_CONFIG.checkoutUrl + '?discount=RECOVERY10';
}

function closeRecoveryPopup() {
    const popup = document.querySelector('[style*="position: fixed"]');
    if (popup) {
        document.body.removeChild(popup);
    }
}

// ==================== INICIALIZACIÓN ====================

// Inicializar configuraciones de Hotmart cuando cargue la página
document.addEventListener('DOMContentLoaded', function() {
    // Detectar afiliados
    detectAffiliate();
    
    // Configurar tracking de abandono
    trackCheckoutAbandonment();
    
    // Verificar ofertas de recuperación
    showRecoveryOffer();
    
    // Reemplazar función de compra original
    window.processPurchase = processHotmartPurchase;
    
    console.log('Configuración de Hotmart cargada correctamente');
});

// ==================== UTILIDADES PARA HOTMART ====================

// Función para generar URLs de afiliado
function generateAffiliateUrl(affiliateId) {
    return `${HOTMART_CONFIG.checkoutUrl}?aff=${affiliateId}`;
}

// Función para trackear conversiones post-compra
function trackConversion(transactionId, value) {
    if (typeof gtag !== 'undefined') {
        gtag('event', 'purchase', {
            transaction_id: transactionId,
            value: value,
            currency: HOTMART_CONFIG.pricing.currency,
            items: [{
                item_id: HOTMART_CONFIG.productId,
                item_name: 'Pack Recetas Mascotas',
                category: 'Digital Products',
                quantity: 1,
                price: value
            }]
        });
    }
    
    if (typeof fbq !== 'undefined') {
        fbq('track', 'Purchase', {
            value: value,
            currency: HOTMART_CONFIG.pricing.currency
        });
    }
}

// Exportar configuración para uso global
window.HOTMART_CONFIG = HOTMART_CONFIG;

