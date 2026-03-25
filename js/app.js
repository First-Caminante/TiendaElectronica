/* ============================================
   TIENDA ELECTRÓNICA - APP LOGIC
   ============================================ */

// ---- Product Data ----
const products = [
  // Microcontroladores
  {
    id: 1, name: 'Arduino UNO R3', category: 'Microcontroladores',
    price: 85, desc: 'Placa de desarrollo con ATmega328P, 14 pines digitales, 6 analógicos. Ideal para proyectos educativos.',
    image: 'img/arduino-uno.jpg', badge: 'Popular'
  },
  {
    id: 2, name: 'Arduino Nano V3', category: 'Microcontroladores',
    price: 45, desc: 'Versión compacta del Arduino, perfecta para proyectos donde el espacio es limitado.',
    image: 'img/arduino-nano.jpg', badge: ''
  },
  {
    id: 3, name: 'ESP32 DevKit', category: 'Microcontroladores',
    price: 65, desc: 'Microcontrolador con WiFi y Bluetooth integrado. Dual core, ideal para IoT.',
    image: 'img/esp32.jpg', badge: 'IoT'
  },
  {
    id: 4, name: 'ESP8266 NodeMCU', category: 'Microcontroladores',
    price: 40, desc: 'Módulo WiFi programable, económico y versátil para proyectos conectados.',
    image: 'img/esp8266.jpg', badge: ''
  },
  {
    id: 5, name: 'Raspberry Pi Pico', category: 'Microcontroladores',
    price: 55, desc: 'Microcontrolador RP2040 de bajo costo con gran rendimiento y flexibilidad.',
    image: 'img/pico.jpg', badge: 'Nuevo'
  },

  // Sensores
  {
    id: 6, name: 'Sensor DHT11', category: 'Sensores',
    price: 15, desc: 'Sensor digital de temperatura y humedad. Rango 0-50°C, precisión ±2°C.',
    image: 'img/dht11.jpg', badge: ''
  },
  {
    id: 7, name: 'Sensor Ultrasónico HC-SR04', category: 'Sensores',
    price: 18, desc: 'Sensor de distancia ultrasónico. Rango de medición: 2cm - 400cm.',
    image: 'img/hcsr04.jpg', badge: ''
  },
  {
    id: 8, name: 'Sensor PIR HC-SR501', category: 'Sensores',
    price: 15, desc: 'Sensor de movimiento infrarrojo pasivo para detección de presencia.',
    image: 'img/pir.jpg', badge: ''
  },
  {
    id: 9, name: 'Sensor Humedad de Suelo', category: 'Sensores',
    price: 12, desc: 'Sensor resistivo para medir la humedad del suelo. Ideal para riego automático.',
    image: 'img/soil.jpg', badge: ''
  },
  {
    id: 10, name: 'Sensor de Luz LDR', category: 'Sensores',
    price: 5, desc: 'Fotoresistencia para detectar niveles de luz ambiental.',
    image: 'img/ldr.jpg', badge: ''
  },

  // Módulos
  {
    id: 11, name: 'Módulo Relay 4 Canales', category: 'Módulos',
    price: 35, desc: 'Módulo de 4 relés para controlar cargas de alto voltaje desde tu microcontrolador.',
    image: 'img/relay4.jpg', badge: ''
  },
  {
    id: 12, name: 'Módulo Bluetooth HC-05', category: 'Módulos',
    price: 30, desc: 'Módulo Bluetooth maestro/esclavo para comunicación inalámbrica serial.',
    image: 'img/hc05.jpg', badge: ''
  },
  {
    id: 13, name: 'Display LCD 16x2 I2C', category: 'Módulos',
    price: 28, desc: 'Pantalla LCD con adaptador I2C integrado. Solo usa 2 pines de datos.',
    image: 'img/lcd16x2.jpg', badge: ''
  },
  {
    id: 14, name: 'Display OLED 0.96" I2C', category: 'Módulos',
    price: 35, desc: 'Pantalla OLED de 128x64 píxeles con interfaz I2C. Alto contraste.',
    image: 'img/oled.jpg', badge: 'Popular'
  },
  {
    id: 15, name: 'Módulo MicroSD', category: 'Módulos',
    price: 15, desc: 'Módulo lector de tarjetas MicroSD con interfaz SPI para almacenamiento de datos.',
    image: 'img/microsd.jpg', badge: ''
  },

  // Componentes
  {
    id: 16, name: 'Pack Resistencias 600pcs', category: 'Componentes',
    price: 25, desc: 'Kit surtido de 600 resistencias de distintos valores. De 10Ω a 1MΩ.',
    image: 'img/resistencias.jpg', badge: 'Kit'
  },
  {
    id: 17, name: 'Pack LEDs 100pcs', category: 'Componentes',
    price: 15, desc: 'Kit surtido de LEDs de 5mm: rojo, verde, azul, amarillo y blanco.',
    image: 'img/leds.jpg', badge: 'Kit'
  },
  {
    id: 18, name: 'Protoboard 830 puntos', category: 'Componentes',
    price: 20, desc: 'Placa de pruebas de 830 puntos para prototipado rápido sin soldadura.',
    image: 'img/protoboard.jpg', badge: ''
  },
  {
    id: 19, name: 'Cables Dupont 120pcs', category: 'Componentes',
    price: 20, desc: 'Pack de cables dupont: 40 macho-macho, 40 macho-hembra, 40 hembra-hembra.',
    image: 'img/dupont.jpg', badge: 'Kit'
  },

  // Herramientas
  {
    id: 20, name: 'Cautín 60W Regulable', category: 'Herramientas',
    price: 45, desc: 'Soldador eléctrico de 60W con temperatura regulable de 200°C a 450°C.',
    image: 'img/cautin.jpg', badge: ''
  },
  {
    id: 21, name: 'Estaño 60/40 100g', category: 'Herramientas',
    price: 25, desc: 'Estaño para soldar con flux. Aleación 60/40, diámetro 0.8mm.',
    image: 'img/estano.jpg', badge: ''
  },
  {
    id: 22, name: 'Multímetro Digital', category: 'Herramientas',
    price: 55, desc: 'Multímetro digital con medición de voltaje, corriente, resistencia y continuidad.',
    image: 'img/multimetro.jpg', badge: ''
  },
  {
    id: 23, name: 'Pinzas de Precisión Set', category: 'Herramientas',
    price: 35, desc: 'Set de 6 pinzas antiestáticas de precisión para electrónica.',
    image: 'img/pinzas.jpg', badge: ''
  },
];

// ---- State ----
let cart = [];
let activeCategory = 'Todos';
let searchQuery = '';

// ---- DOM References ----
const $ = (sel) => document.querySelector(sel);
const $$ = (sel) => document.querySelectorAll(sel);

// ---- Initialize ----
document.addEventListener('DOMContentLoaded', () => {
  renderProducts();
  renderCart();
  initNavigation();
  initScrollAnimations();
  initCategoryFilters();
  initSearch();
});

// ---- Render Products ----
function renderProducts() {
  const grid = $('#productsGrid');
  if (!grid) return;

  let filtered = products;

  if (activeCategory !== 'Todos') {
    filtered = filtered.filter(p => p.category === activeCategory);
  }

  if (searchQuery) {
    const q = searchQuery.toLowerCase();
    filtered = filtered.filter(p =>
      p.name.toLowerCase().includes(q) ||
      p.desc.toLowerCase().includes(q) ||
      p.category.toLowerCase().includes(q)
    );
  }

  // Update count
  const countEl = $('#productsCount');
  if (countEl) countEl.textContent = filtered.length;

  if (filtered.length === 0) {
    grid.innerHTML = `
      <div style="grid-column: 1 / -1; text-align: center; padding: 60px 20px; color: var(--text-muted);">
        <div style="font-size: 3rem; margin-bottom: 16px;">🔍</div>
        <p>No se encontraron productos</p>
      </div>
    `;
    return;
  }

  grid.innerHTML = filtered.map(product => {
    const inCart = cart.find(c => c.id === product.id);
    return `
      <div class="product-card reveal${inCart ? '' : ''}" data-id="${product.id}">
        <div class="product-image">
          <img src="${product.image}" alt="${product.name}"
               onerror="this.style.display='none'; this.nextElementSibling.style.display='block';">
          <div class="placeholder-icon" style="display:none;">🔌</div>
          ${product.badge ? `<span class="product-badge">${product.badge}</span>` : ''}
        </div>
        <div class="product-info">
          <div class="product-category">${product.category}</div>
          <h3 class="product-name">${product.name}</h3>
          <p class="product-desc">${product.desc}</p>
          <div class="product-footer">
            <div class="product-price">
              <span class="currency">Bs</span> ${product.price.toFixed(2)}
            </div>
            <button class="btn-add-cart ${inCart ? 'added' : ''}"
                    onclick="toggleCart(${product.id})"
                    id="btn-product-${product.id}">
              ${inCart ? '✓ Agregado' : '+ Agregar'}
            </button>
          </div>
        </div>
      </div>
    `;
  }).join('');

  // Re-trigger animations for newly rendered cards
  setTimeout(() => {
    grid.querySelectorAll('.reveal').forEach(el => el.classList.add('visible'));
  }, 50);
}

// ---- Cart Logic ----
function toggleCart(productId) {
  const existing = cart.find(c => c.id === productId);
  if (existing) {
    cart = cart.filter(c => c.id !== productId);
    showToast('Producto eliminado de la cotización', '🗑️');
  } else {
    const product = products.find(p => p.id === productId);
    cart.push({ ...product, qty: 1 });
    showToast(`${product.name} agregado`, '✅');
  }
  renderProducts();
  renderCart();
  updateCartCounters();
}

function updateQty(productId, delta) {
  const item = cart.find(c => c.id === productId);
  if (!item) return;
  item.qty = Math.max(1, item.qty + delta);
  renderCart();
}

function removeFromCart(productId) {
  cart = cart.filter(c => c.id !== productId);
  renderProducts();
  renderCart();
  updateCartCounters();
  showToast('Producto eliminado', '🗑️');
}

function clearCart() {
  cart = [];
  renderProducts();
  renderCart();
  updateCartCounters();
  showToast('Cotización limpiada', '🧹');
}

function getTotal() {
  return cart.reduce((sum, item) => sum + item.price * item.qty, 0);
}

function updateCartCounters() {
  const count = cart.length;
  $$('.cart-count').forEach(el => el.textContent = count);
  $$('.floating-count').forEach(el => el.textContent = count);
  const itemCountEl = $('.item-count');
  if (itemCountEl) itemCountEl.textContent = count;
}

// ---- Render Cart / Quote Table ----
function renderCart() {
  const itemsContainer = $('#quoteItems');
  const emptyContainer = $('#quoteEmpty');
  const totalBar = $('#quoteTotalBar');
  const totalValue = $('#quoteTotalValue');
  const itemCount = $('.item-count');
  const clearBtn = $('#clearCartBtn');

  if (!itemsContainer) return;

  if (cart.length === 0) {
    itemsContainer.innerHTML = '';
    if (emptyContainer) emptyContainer.style.display = 'block';
    if (totalBar) totalBar.style.display = 'none';
    if (clearBtn) clearBtn.style.display = 'none';
    if (itemCount) itemCount.textContent = '0';
    return;
  }

  if (emptyContainer) emptyContainer.style.display = 'none';
  if (totalBar) totalBar.style.display = 'flex';
  if (clearBtn) clearBtn.style.display = 'inline-flex';
  if (itemCount) itemCount.textContent = cart.length;

  itemsContainer.innerHTML = cart.map(item => `
    <div class="quote-item">
      <div class="quote-item-name">
        ${item.name}
        <small>Bs ${item.price.toFixed(2)} c/u</small>
      </div>
      <div class="qty-control">
        <button onclick="updateQty(${item.id}, -1)" aria-label="Reducir cantidad">−</button>
        <span class="qty-value">${item.qty}</span>
        <button onclick="updateQty(${item.id}, 1)" aria-label="Aumentar cantidad">+</button>
      </div>
      <div class="quote-item-subtotal">Bs ${(item.price * item.qty).toFixed(2)}</div>
      <button class="quote-item-remove" onclick="removeFromCart(${item.id})" aria-label="Eliminar">✕</button>
    </div>
  `).join('');

  if (totalValue) totalValue.innerHTML = `<span class="currency">Bs</span> ${getTotal().toFixed(2)}`;
  updateCartCounters();
}

// ---- WhatsApp Send ----
function sendWhatsApp() {
  if (cart.length === 0) {
    showToast('Agrega productos a tu cotización primero', '⚠️');
    return;
  }

  const nombre = $('#clientName').value.trim();
  const telefono = $('#clientPhone').value.trim();
  const notas = $('#clientNotes').value.trim();

  if (!nombre) {
    showToast('Por favor ingresa tu nombre', '⚠️');
    $('#clientName').focus();
    return;
  }

  // Build message
  let msg = `🛒 *NUEVA COTIZACIÓN - Tienda Electrónica*\n`;
  msg += `━━━━━━━━━━━━━━━━━━━━━━━━\n\n`;
  msg += `👤 *Cliente:* ${nombre}\n`;
  if (telefono) msg += `📱 *Teléfono:* ${telefono}\n`;
  msg += `\n📦 *Productos:*\n`;

  cart.forEach((item, i) => {
    msg += `\n${i + 1}. *${item.name}*\n`;
    msg += `   Cantidad: ${item.qty}\n`;
    msg += `   Precio: Bs ${item.price.toFixed(2)} c/u\n`;
    msg += `   Subtotal: Bs ${(item.price * item.qty).toFixed(2)}\n`;
  });

  msg += `\n━━━━━━━━━━━━━━━━━━━━━━━━\n`;
  msg += `💰 *TOTAL: Bs ${getTotal().toFixed(2)}*\n`;

  if (notas) {
    msg += `\n📝 *Notas:* ${notas}\n`;
  }

  msg += `\n_Cotización generada desde la web_`;

  const encoded = encodeURIComponent(msg);
  const url = `https://wa.me/59175233556?text=${encoded}`;

  window.open(url, '_blank');
  showToast('Abriendo WhatsApp...', '📱');
}

// ---- Category Filters ----
function initCategoryFilters() {
  $$('.category-card').forEach(card => {
    card.addEventListener('click', () => {
      const cat = card.dataset.category;
      activeCategory = cat;

      // Update active state
      $$('.category-card').forEach(c => c.classList.remove('active'));
      card.classList.add('active');

      renderProducts();

      // Scroll to products
      const productsSection = $('#catalogo');
      if (productsSection) {
        productsSection.scrollIntoView({ behavior: 'smooth' });
      }
    });
  });
}

// ---- Search ----
function initSearch() {
  const searchInput = $('#searchInput');
  if (!searchInput) return;

  let debounceTimer;
  searchInput.addEventListener('input', (e) => {
    clearTimeout(debounceTimer);
    debounceTimer = setTimeout(() => {
      searchQuery = e.target.value;
      renderProducts();
    }, 250);
  });
}

// ---- Navigation ----
function initNavigation() {
  // Mobile toggle
  const toggle = $('.menu-toggle');
  const navLinks = $('.nav-links');

  if (toggle && navLinks) {
    toggle.addEventListener('click', () => {
      toggle.classList.toggle('active');
      navLinks.classList.toggle('open');
    });

    // Close on link click
    navLinks.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => {
        toggle.classList.remove('active');
        navLinks.classList.remove('open');
      });
    });
  }

  // Scroll header
  const header = $('.header');
  window.addEventListener('scroll', () => {
    if (header) {
      header.classList.toggle('scrolled', window.scrollY > 50);
    }
  });

  // Cart button scroll
  const cartBtn = $('.nav-cart-btn');
  if (cartBtn) {
    cartBtn.addEventListener('click', () => {
      const quoteSection = $('#cotizacion');
      if (quoteSection) quoteSection.scrollIntoView({ behavior: 'smooth' });
    });
  }

  // Floating cart
  const floatingCart = $('.floating-cart');
  if (floatingCart) {
    floatingCart.addEventListener('click', () => {
      const quoteSection = $('#cotizacion');
      if (quoteSection) quoteSection.scrollIntoView({ behavior: 'smooth' });
    });
  }
}

// ---- Scroll Animations ----
function initScrollAnimations() {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
      }
    });
  }, { threshold: 0.1, rootMargin: '0px 0px -40px 0px' });

  $$('.reveal').forEach(el => observer.observe(el));
}

// ---- Toast Notifications ----
function showToast(message, icon = '✅') {
  const container = $('.toast-container');
  if (!container) return;

  const toast = document.createElement('div');
  toast.className = 'toast success';
  toast.innerHTML = `<span class="toast-icon">${icon}</span> ${message}`;
  container.appendChild(toast);

  setTimeout(() => {
    toast.style.opacity = '0';
    toast.style.transform = 'translateX(100%)';
    toast.style.transition = '0.3s ease';
    setTimeout(() => toast.remove(), 300);
  }, 2500);
}
