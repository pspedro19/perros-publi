# 🐾 Landing Page - Recetas Caseras para Mascotas

Una landing page profesional y optimizada para vender productos digitales relacionados con alimentación de mascotas, diseñada específicamente para plataformas como Hotmart.

## 📋 Características Principales

### ✅ Elementos de Conversión Incluidos
- **WhatsApp flotante** con badge de notificación
- **Contador de tiempo regresivo** con persistencia
- **Notificaciones de compra en tiempo real**
- **Pop-up de exit intent** con lead magnet
- **Barra lateral de redes sociales**
- **Formularios de captura de emails**
- **FAQ interactivo**
- **Testimonios con avatares**
- **Galería de resultados**
- **Garantía de 30 días**

### 🎨 Diseño y UX
- **Responsive design** para móviles y desktop
- **Animaciones suaves** y efectos visuales
- **Colores psicológicos** optimizados para conversión
- **Tipografía moderna** (Google Fonts - Poppins)
- **Imágenes optimizadas** de la carpeta local
- **Carga rápida** y optimización SEO

### 📊 Analytics y Tracking
- **Google Analytics** integrado
- **Facebook Pixel** configurado
- **Tracking de eventos** (clics, scroll, tiempo en página)
- **Métricas de conversión** detalladas

## 🚀 Instalación y Configuración

### 1. Archivos Incluidos
```
├── index.html          # Página principal
├── styles.css          # Estilos CSS
├── script.js           # Funcionalidades JavaScript
├── img/               # Imágenes optimizadas
│   ├── perros-gatos-collage-fondo-azul.jpg
│   ├── mosaico-perros-gatos-fondos-colores.jpg
│   ├── alimentacion-natural-perros-gatos-portada.jpg
│   └── ... (9 imágenes totales)
└── README.md          # Este archivo
```

### 2. Personalización Rápida

#### 📱 WhatsApp Business
Busca y reemplaza en `index.html` y `script.js`:
```
573001234567  →  TU_NUMERO_WHATSAPP
```

#### 🎯 Datos de Contacto
En `index.html`, sección footer:
```html
<p><i class="fas fa-envelope"></i> hola@recetaspeludos.com</p>
<p><i class="fas fa-phone"></i> +57 300 123 4567</p>
```

#### 🔗 Redes Sociales
Actualiza los enlaces en la sección `.social-sidebar` y footer:
```html
<a href="https://www.instagram.com/TU_CUENTA" target="_blank">
<a href="https://www.facebook.com/TU_PAGINA" target="_blank">
```

#### 💳 Procesador de Pagos
En `script.js`, función `processPurchase()`:
```javascript
// Opción 1: Redirigir a Hotmart
window.location.href = 'https://hotmart.com/es/marketplace/productos/TU-PRODUCTO';

// Opción 2: Redirigir a tu checkout personalizado
window.location.href = 'https://tu-sitio.com/checkout';

// Opción 3: Mantener WhatsApp (actual)
```

### 3. Configuración de Analytics

#### Google Analytics
En `index.html`, reemplaza:
```html
gtag('config', 'TU-GA-ID');
```

#### Facebook Pixel
En `index.html`, reemplaza:
```javascript
fbq('init', 'TU_PIXEL_ID');
```

### 4. Hosting y Dominio

#### Opciones Gratuitas
- **Netlify**: Arrastra los archivos y obtén URL gratis
- **GitHub Pages**: Sube a repositorio y activa Pages
- **Vercel**: Conecta con GitHub para deploy automático

#### Dominio Personalizado
- Compra dominio en Namecheap, GoDaddy, etc.
- Configura DNS en tu hosting
- Activa SSL (HTTPS) - importante para conversiones

## 🛠️ Personalización Avanzada

### Colores de Marca
En `styles.css`, cambia las variables CSS:
```css
:root {
    --primary-color: #4CAF50;      /* Verde principal */
    --secondary-color: #FF6B35;    /* Naranja de acento */
    --accent-color: #FFD700;       /* Amarillo dorado */
    --dark-color: #2C3E50;         /* Azul oscuro */
}
```

### Precios
En `index.html`, sección `.pricing-container`:
```html
<span class="price-amount">$27</span>  <!-- Precio actual -->
```

### Contenido
- **Título principal**: Sección `.hero h1`
- **Testimonios**: Sección `.testimonials-grid`
- **FAQ**: Sección `.faq-grid`
- **Beneficios**: Sección `.includes-grid`

### Imágenes Adicionales
Si quieres agregar más imágenes:
1. Súbelas a la carpeta `img/`
2. Actualiza las referencias en `index.html`
3. Optimiza el peso (recomendado: < 500KB por imagen)

## 📈 Optimización para Conversiones

### A/B Testing
Elementos clave para probar:
- **Títulos principales**
- **Precios y ofertas**
- **Colores de botones CTA**
- **Textos de testimonios**
- **Tiempo del countdown**

### Métricas a Monitorear
- **Tasa de conversión** (visitantes → compradores)
- **Tiempo en página** (objetivo: >2 minutos)
- **Scroll depth** (objetivo: >75%)
- **Clics en CTAs** principales
- **Capturas de email** (lead magnets)

### Mejores Prácticas
1. **Carga rápida** (< 3 segundos)
2. **Móvil first** (60% del tráfico)
3. **Testimonios reales** con fotos
4. **Urgencia genuina** (stock limitado)
5. **Garantía clara** (reduce riesgo)

## 🔧 Mantenimiento

### Actualizaciones Regulares
- **Stock counter**: Ajustar manualmente en `script.js`
- **Testimonios**: Rotar cada 2-3 meses
- **Precios**: Actualizar ofertas estacionales
- **Imágenes**: Renovar contenido visual

### Monitoreo
- **Google Analytics**: Revisar semanalmente
- **Search Console**: Errores y rendimiento
- **PageSpeed Insights**: Velocidad de carga
- **Mobile-Friendly Test**: Compatibilidad móvil

## 🎯 Integración con Hotmart

### Configuración Recomendada
1. **Crear producto** en Hotmart
2. **Obtener link de checkout** directo
3. **Configurar pixel** de Hotmart en la página
4. **Activar afiliados** para más ventas
5. **Configurar upsells** y downsells

### Código para Hotmart
```javascript
// Reemplazar en script.js - función processPurchase()
function processPurchase() {
    // Tracking
    gtag('event', 'purchase', {
        transaction_id: Date.now(),
        value: 27,
        currency: 'USD'
    });
    
    // Redirigir a Hotmart
    window.location.href = 'https://hotmart.com/es/marketplace/productos/TU-PRODUCTO-ID';
}
```

## 📞 Soporte

Para dudas sobre implementación o personalización:
- **Email**: Configura el formulario de contacto
- **WhatsApp**: Usa el botón flotante
- **FAQ**: Actualiza con preguntas reales de clientes

## 📝 Licencia

Este código está optimizado para uso comercial. Puedes modificarlo libremente para tus productos.

---

**¡Éxito en tus ventas! 🚀**

*Recuerda: El mejor diseño es el que convierte. Prueba, mide y optimiza constantemente.*

