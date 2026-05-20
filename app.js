/* ══════════════════════════════════════════
   BHUVANESWARI JEWELRY — Fine Jewelry · app.js
   Fixed: routing, loader, DOM-safe init
══════════════════════════════════════════ */

// ══════════════════════ CONFIG ══════════════════════
const CONFIG = {
  supabase: {
    url: 'https://ifijcociswegmkxsfdyt.supabase.co',
    anonKey: 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImlmaWpjb2Npc3dlZ21reHNmZHl0Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzkyMTk5MjAsImV4cCI6MjA5NDc5NTkyMH0.z-pMGKnOAKHX9qNv7SLBwBxvO7h26mgfVrc7RgBYNQ4',
  },
  razorpay: {
    keyId: 'YOUR_RAZORPAY_KEY_ID',
    currency: 'INR',
    companyName: 'BHUVANESWARI JEWELRY   Fine Jewelry',
    companyLogo: '',
  }
};

// ══════════════════════ SUPABASE INIT ══════════════════════
let supabaseClient = null;
try {
  if (CONFIG.supabase.url !== 'YOUR_SUPABASE_URL' && window.supabase) {
    supabaseClient = window.supabase.createClient(CONFIG.supabase.url, CONFIG.supabase.anonKey);
  }
} catch (e) {
  console.warn('Supabase init failed:', e);
}

// ══════════════════════ DEMO PRODUCTS ══════════════════════
const DEMO_PRODUCTS = [
  {
    id: 1, category: 'rings', badge: 'Bestseller',
    emoji: '💍', name: 'Eternal Solitaire Ring',
    material: '18K Gold · 1.2ct Diamond', price: 125000,
    description: 'A timeless solitaire diamond ring crafted in 18K gold. The brilliant-cut diamond is hand-selected for exceptional clarity and fire, set in a classic four-prong mount that lets light dance freely through the stone.',
    specs: { Metal: '18K Yellow Gold', Stone: '1.2ct Diamond', Clarity: 'VS1', Cut: 'Excellent', Weight: '4.2g' }
  },
  {
    id: 2, category: 'necklaces', badge: 'New',
    emoji: '📿', name: 'Celestial Pendant',
    material: '18K White Gold · Sapphire', price: 85000,
    description: 'A celestial-inspired pendant featuring a deep blue sapphire surrounded by a halo of pavé diamonds.',
    specs: { Metal: '18K White Gold', Stone: '0.8ct Blue Sapphire', Chain: '45cm', Clasp: 'Lobster Claw', Weight: '3.1g' }
  },
  {
    id: 3, category: 'bracelets',
    emoji: '✨', name: 'Infinity Tennis Bracelet',
    material: '18K Gold · Diamond Pavé', price: 195000,
    description: 'An exquisite tennis bracelet set with a continuous row of brilliant-cut diamonds in 18K gold.',
    specs: { Metal: '18K Yellow Gold', Stones: '4.0ct Total', Setting: 'Bezel', Length: '18cm', Weight: '8.5g' }
  },
  {
    id: 4, category: 'earrings', badge: 'Limited',
    emoji: '🌙', name: 'Luna Drop Earrings',
    material: '18K Rose Gold · Moonstone', price: 62000,
    description: 'Inspired by the mystical glow of the moon, these drop earrings feature ethically sourced moonstones.',
    specs: { Metal: '18K Rose Gold', Stone: 'Moonstone + Diamond', Length: '3.5cm', Closure: 'Push Back', Weight: '2.8g pair' }
  },
  {
    id: 5, category: 'rings',
    emoji: '💎', name: 'Emerald Cut Ring',
    material: '18K Platinum · Emerald', price: 145000,
    description: 'A bold emerald-cut gemstone ring that exudes modern luxury with dramatic flashes of deep green.',
    specs: { Metal: 'Platinum 950', Stone: '2.0ct Emerald', 'Side Stones': '0.4ct Diamonds', Size: 'Customizable', Weight: '5.8g' }
  },
  {
    id: 6, category: 'necklaces',
    emoji: '⭐', name: 'Star Cluster Necklace',
    material: '18K Gold · Diamond Cluster', price: 110000,
    description: 'A constellation of diamonds arranged in a starburst cluster pendant.',
    specs: { Metal: '18K Yellow Gold', Stones: '0.75ct Total', Chain: '42cm', Pendant: '12mm diameter', Weight: '4.0g' }
  },
  {
    id: 7, category: 'bracelets', badge: 'New',
    emoji: '🔮', name: 'Amethyst Bangle',
    material: '18K Gold · Amethyst', price: 48000,
    description: 'A sleek modern bangle featuring a stunning faceted amethyst cabochon set flush in 18K gold.',
    specs: { Metal: '18K Yellow Gold', Stone: '3.5ct Amethyst', Diameter: '65mm', Opening: 'Hinge Clasp', Weight: '12g' }
  },
  {
    id: 8, category: 'earrings',
    emoji: '✨', name: 'Diamond Stud Pair',
    material: '18K White Gold · Diamond', price: 75000,
    description: 'Classic diamond studs reimagined with a modern petal-shaped halo setting.',
    specs: { Metal: '18K White Gold', Stones: '1.0ct Total', Cut: 'Round Brilliant', Setting: 'Halo', Weight: '2.2g pair' }
  },
];

// ══════════════════════ STATE ══════════════════════
const state = {
  products: [...DEMO_PRODUCTS],
  cart: [],
  currentProduct: null,
  currentUser: null,
  currentPage: 'home',
  prevPage: 'home',
  qty: 1,
};

// Load cart from localStorage safely
try {
  const saved = localStorage.getItem('aurum_cart');
  if (saved) state.cart = JSON.parse(saved);
} catch(e) { state.cart = []; }

// ══════════════════════ DOM READY ══════════════════════
document.addEventListener('DOMContentLoaded', async () => {

  // ── Hide loader after 1.4s ──
  setTimeout(() => {
    const loader = document.getElementById('loader');
    if (loader) loader.classList.add('hidden');
  }, 1400);

  // ── Header scroll shadow ──
  window.addEventListener('scroll', () => {
    const h = document.getElementById('header');
    if (h) h.classList.toggle('scrolled', window.scrollY > 10);
  });

  // ── Mobile nav ──
  const menuBtn = document.getElementById('menuToggle');
  const navClose = document.getElementById('navClose');
  const navOverlay = document.getElementById('navOverlay');
  if (menuBtn)    menuBtn.addEventListener('click', openMobileNav);
  if (navClose)   navClose.addEventListener('click', closeMobileNav);
  if (navOverlay) navOverlay.addEventListener('click', closeMobileNav);

  // ── Search ──
  const searchBtn = document.getElementById('searchBtn');
  if (searchBtn) searchBtn.addEventListener('click', toggleSearch);

  // ── Auth state (Supabase) ──
  if (supabaseClient) {
    try {
      const { data: { session } } = await supabaseClient.auth.getSession();
      if (session?.user) setCurrentUser(session.user);
      supabaseClient.auth.onAuthStateChange((_e, session) => {
        setCurrentUser(session?.user || null);
      });
    } catch(e) { console.warn('Auth check failed:', e); }
  }

  // ── Load products from Supabase (or use demo) ──
  await loadProducts();

  // ── Render initial cart count ──
  updateCartCount();

  // ── Show home page ──
  _showPage('home');
});

// ══════════════════════ PRODUCTS ══════════════════════
async function loadProducts() {
  if (supabaseClient) {
    try {
      const { data, error } = await supabaseClient
        .from('products')
        .select('*')
        .order('created_at', { ascending: false });
      if (!error && data && data.length > 0) {
        state.products = data;
      }
    } catch(e) {
      console.warn('Supabase products fetch failed, using demo data');
    }
  }
  renderProducts(state.products);
}

function renderProducts(products) {
  const grid = document.getElementById('productsGrid');
  if (!grid) return;

  if (!products || products.length === 0) {
    grid.innerHTML = `
      <div style="grid-column:1/-1;text-align:center;padding:60px 20px;color:var(--text-dim)">
        <div style="font-size:3rem;margin-bottom:16px">🔍</div>
        <p>No products found.</p>
      </div>`;
    return;
  }

  grid.innerHTML = products.map((p, i) => `
    <div class="product-card" style="animation-delay:${i * 0.06}s"
         onclick="showProductDetail(${p.id})">
      <div class="product-img-wrap">
        <div class="product-img-emoji">${p.emoji || '💍'}</div>
        ${p.badge ? `<span class="product-badge">${p.badge}</span>` : ''}
        <button class="product-wishlist"
                onclick="event.stopPropagation();handleWishlist(${p.id})"
                title="Save to Wishlist">♡</button>
      </div>
      <div class="product-info">
        <p class="product-category">${capitalize(p.category)}</p>
        <h3 class="product-name">${p.name}</h3>
        <p class="product-material">${p.material}</p>
        <div class="product-footer">
          <span class="product-price">${formatPrice(p.price)}</span>
          <button class="add-cart-btn"
                  onclick="event.stopPropagation();quickAddToCart(${p.id})"
                  title="Add to Cart">+</button>
        </div>
      </div>
    </div>
  `).join('');
}

// Called from filter buttons and nav links
function filterCategory(cat, btn) {
  // Update active filter button if provided
  if (btn) {
    document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
  } else {
    // Match button by text
    document.querySelectorAll('.filter-btn').forEach(b => {
      const match = cat === 'all'
        ? b.textContent.trim().toLowerCase() === 'all'
        : b.textContent.trim().toLowerCase() === cat.toLowerCase();
      b.classList.toggle('active', match);
    });
  }

  const filtered = cat === 'all'
    ? state.products
    : state.products.filter(p => p.category === cat);

  // Make sure home page is visible first, then render
  _showPage('home');
  renderProducts(filtered);

  // Smooth-scroll to the grid section
  setTimeout(() => {
    const section = document.getElementById('featuredSection');
    if (section) section.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }, 80);
}

// ══════════════════════ SEARCH ══════════════════════
function toggleSearch() {
  const bar = document.getElementById('searchBar');
  if (!bar) return;
  const isOpen = bar.classList.toggle('open');
  if (isOpen) {
    const input = document.getElementById('searchInput');
    if (input) input.focus();
  }
}

function closeSearch() {
  const bar = document.getElementById('searchBar');
  if (bar) bar.classList.remove('open');
  const input = document.getElementById('searchInput');
  if (input) input.value = '';
  renderProducts(state.products);
}

function handleSearch(query) {
  if (!query.trim()) { renderProducts(state.products); return; }
  const q = query.toLowerCase();
  const filtered = state.products.filter(p =>
    p.name.toLowerCase().includes(q) ||
    p.category.toLowerCase().includes(q) ||
    (p.material && p.material.toLowerCase().includes(q))
  );
  _showPage('home');
  renderProducts(filtered);
}

// ══════════════════════ PRODUCT DETAIL ══════════════════════
function showProductDetail(id) {
  const product = state.products.find(p => String(p.id) === String(id));
  if (!product) { console.warn('Product not found:', id); return; }

  state.currentProduct = product;
  state.qty = 1;

  const specs = product.specs || {};
  const specsHTML = Object.entries(specs).map(([k, v]) =>
    `<div class="spec-row"><span>${k}</span><span>${v}</span></div>`
  ).join('');

  const detail = document.getElementById('productDetail');
  if (!detail) return;

  detail.innerHTML = `
    <div class="detail-gallery">
      <div class="detail-main-img">${product.emoji || '💍'}</div>
      <div class="detail-thumbnails">
        <div class="detail-thumb active">${product.emoji || '💍'}</div>
        <div class="detail-thumb" style="opacity:.45">✨</div>
        <div class="detail-thumb" style="opacity:.35">🌟</div>
      </div>
    </div>
    <div class="detail-info">
      <p class="detail-category">${capitalize(product.category)}</p>
      <h1 class="detail-name">${product.name}</h1>
      <p class="detail-price">${formatPrice(product.price)}</p>
      <div class="detail-divider"></div>
      <p class="detail-desc">${product.description || ''}</p>
      <div class="detail-specs">
        <h4>Details &amp; Specifications</h4>
        ${specsHTML}
      </div>
      <div class="detail-qty">
        <label>Qty</label>
        <div class="qty-control">
          <button class="qty-btn" onclick="changeQty(-1)">−</button>
          <input class="qty-num" id="qtyInput" type="number" value="1" min="1" max="10"
                 onchange="setQtyFromInput(this.value)"/>
          <button class="qty-btn" onclick="changeQty(1)">+</button>
        </div>
      </div>
      <div class="detail-actions">
        <button class="btn-primary" onclick="addToCartFromDetail()">Add to Cart</button>
        <button class="btn-outline" onclick="handleWishlist(${product.id})" title="Wishlist">♡</button>
      </div>
    </div>
  `;

  _showPage('product');
}

function changeQty(delta) {
  state.qty = Math.max(1, Math.min(10, state.qty + delta));
  const inp = document.getElementById('qtyInput');
  if (inp) inp.value = state.qty;
}
function setQtyFromInput(val) {
  state.qty = Math.max(1, Math.min(10, parseInt(val) || 1));
}

// ══════════════════════ CART ══════════════════════
function quickAddToCart(id) {
  const product = state.products.find(p => String(p.id) === String(id));
  if (product) addToCart(product, 1);
}

function addToCartFromDetail() {
  if (state.currentProduct) addToCart(state.currentProduct, state.qty);
}

function addToCart(product, qty) {
  const existing = state.cart.find(i => String(i.id) === String(product.id));
  if (existing) {
    existing.qty = Math.min(existing.qty + qty, 10);
  } else {
    state.cart.push({ ...product, qty });
  }
  saveCart();
  updateCartCount();
  showToast(`${product.name} added to cart ✓`, 'gold');
}

function saveCart() {
  try { localStorage.setItem('aurum_cart', JSON.stringify(state.cart)); } catch(e) {}
}

function updateCartCount() {
  const count = state.cart.reduce((s, i) => s + i.qty, 0);
  const el = document.getElementById('cartCount');
  if (!el) return;
  el.textContent = count;
  el.classList.toggle('hidden', count === 0);
}

function renderCart() {
  const itemsEl   = document.getElementById('cartItems');
  const summaryEl = document.getElementById('cartSummary');
  if (!itemsEl || !summaryEl) return;

  if (state.cart.length === 0) {
    itemsEl.innerHTML = `
      <div class="cart-empty">
        <div class="cart-empty-icon">🛍️</div>
        <h3>Your cart is empty</h3>
        <p>Discover our exquisite collection and find something beautiful.</p>
        <button class="btn-primary" onclick="showPage('home')">Explore Collection</button>
      </div>`;
    summaryEl.innerHTML = '';
    return;
  }

  itemsEl.innerHTML = state.cart.map(item => `
    <div class="cart-item">
      <div class="cart-item-img">${item.emoji || '💍'}</div>
      <div class="cart-item-info">
        <p class="cart-item-name">${item.name}</p>
        <p class="cart-item-material">${item.material}</p>
        <div class="cart-item-qty-row">
          <button class="cart-qty-btn" onclick="updateCartQty(${item.id}, -1)">−</button>
          <span class="cart-item-qty-count">${item.qty}</span>
          <button class="cart-qty-btn" onclick="updateCartQty(${item.id}, 1)">+</button>
        </div>
      </div>
      <span class="cart-item-price">${formatPrice(item.price * item.qty)}</span>
      <button class="cart-remove-btn" onclick="removeFromCart(${item.id})" title="Remove">✕</button>
    </div>
  `).join('');

  const subtotal = state.cart.reduce((s, i) => s + i.price * i.qty, 0);
  const shipping  = subtotal > 100000 ? 0 : 299;
  const gst       = Math.round(subtotal * 0.03);
  const total     = subtotal + shipping + gst;

  summaryEl.innerHTML = `
    <h3>Order Summary</h3>
    <div class="summary-row">
      <span>Subtotal (${state.cart.reduce((s,i)=>s+i.qty,0)} items)</span>
      <span>${formatPrice(subtotal)}</span>
    </div>
    <div class="summary-row">
      <span>Shipping</span>
      <span>${shipping === 0
        ? '<span style="color:var(--success)">Free</span>'
        : formatPrice(shipping)}</span>
    </div>
    <div class="summary-row">
      <span>GST (3%)</span><span>${formatPrice(gst)}</span>
    </div>
    <div class="summary-row total">
      <span>Total</span><span>${formatPrice(total)}</span>
    </div>
    <button class="checkout-btn" onclick="initiateCheckout()">Proceed to Payment →</button>
    <p style="text-align:center;font-size:11px;color:var(--text-faint);margin-top:14px;letter-spacing:.05em">
      🔒 Secured by Razorpay · 100% Safe Checkout
    </p>
  `;
}

function updateCartQty(id, delta) {
  const item = state.cart.find(i => String(i.id) === String(id));
  if (!item) return;
  item.qty = Math.max(1, Math.min(10, item.qty + delta));
  saveCart();
  updateCartCount();
  renderCart();
}

function removeFromCart(id) {
  state.cart = state.cart.filter(i => String(i.id) !== String(id));
  saveCart();
  updateCartCount();
  renderCart();
  showToast('Item removed from cart');
}

function handleWishlist(id) {
  const p = state.products.find(pr => String(pr.id) === String(id));
  if (p) showToast(`${p.name} saved to wishlist ♡`, 'gold');
}

// ══════════════════════ RAZORPAY CHECKOUT ══════════════════════
async function initiateCheckout() {
  if (state.cart.length === 0) return;

  if (!state.currentUser) {
    showToast('Please sign in to continue', 'error');
    setTimeout(() => openAuthModal(), 700);
    return;
  }

  if (CONFIG.razorpay.keyId === 'YOUR_RAZORPAY_KEY_ID') {
    showToast('⚙️ Add your Razorpay key in app.js CONFIG', 'error');
    return;
  }

  const subtotal  = state.cart.reduce((s, i) => s + i.price * i.qty, 0);
  const shipping  = subtotal > 100000 ? 0 : 299;
  const gst       = Math.round(subtotal * 0.03);
  const totalPaise = (subtotal + shipping + gst) * 100;

  const options = {
    key: CONFIG.razorpay.keyId,
    amount: totalPaise,
    currency: CONFIG.razorpay.currency,
    name: CONFIG.razorpay.companyName,
    description: `Order · ${state.cart.length} item(s)`,
    image: CONFIG.razorpay.companyLogo || undefined,
    prefill: {
      name:    state.currentUser.user_metadata?.full_name || '',
      email:   state.currentUser.email || '',
      contact: state.currentUser.user_metadata?.phone || '',
    },
    theme: { color: '#c9a84c' },
    modal: { ondismiss: () => showToast('Payment cancelled') },
    handler: (response) => handlePaymentSuccess(response, (subtotal + shipping + gst)),
  };

  try {
    const rzp = new window.Razorpay(options);
    rzp.on('payment.failed', (resp) => {
      showToast('Payment failed: ' + resp.error.description, 'error');
    });
    rzp.open();
  } catch(e) {
    showToast('Could not open payment gateway', 'error');
    console.error(e);
  }
}

async function handlePaymentSuccess(response, amount) {
  showToast('🎉 Payment successful! Order placed.', 'success');

  if (supabaseClient && state.currentUser) {
    try {
      await supabaseClient.from('orders').insert({
        user_id:    state.currentUser.id,
        items:      JSON.stringify(state.cart),
        total:      amount,
        payment_id: response.razorpay_payment_id,
        order_id:   response.razorpay_order_id || null,
        signature:  response.razorpay_signature || null,
        status:     'paid',
        created_at: new Date().toISOString(),
      });
    } catch(e) { console.warn('Order save error:', e); }
  }

  state.cart = [];
  saveCart();
  updateCartCount();
  setTimeout(() => showPage('orders'), 1200);
}

// ══════════════════════ ORDERS ══════════════════════
async function loadOrders() {
  const container = document.getElementById('ordersList');
  if (!container) return;

  if (!state.currentUser) {
    container.innerHTML = `
      <div class="orders-empty">
        <div style="font-size:3rem;margin-bottom:16px">🔐</div>
        <p>Please <a href="#" onclick="openAuthModal()" style="color:var(--gold)">sign in</a> to view your orders.</p>
      </div>`;
    return;
  }

  if (!supabaseClient) {
    container.innerHTML = `
      <div class="orders-empty">
        <div style="font-size:3rem;margin-bottom:16px">⚙️</div>
        <p style="color:var(--text-dim)">Connect Supabase to view order history.</p>
      </div>`;
    return;
  }

  container.innerHTML = `<div style="text-align:center;padding:40px;color:var(--text-dim)">Loading orders…</div>`;

  try {
    const { data, error } = await supabaseClient
      .from('orders')
      .select('*')
      .eq('user_id', state.currentUser.id)
      .order('created_at', { ascending: false });

    if (error) throw error;

    if (!data || data.length === 0) {
      container.innerHTML = `
        <div class="orders-empty">
          <div style="font-size:3rem;margin-bottom:16px">📦</div>
          <p>No orders yet. Start shopping!</p><br/>
          <button class="btn-primary" onclick="showPage('home')">Explore Collection</button>
        </div>`;
      return;
    }

    container.innerHTML = data.map(order => {
      let items = [];
      try { items = JSON.parse(order.items); } catch(e) {}
      const names = items.map(i => i.name).join(', ') || '—';
      const date  = new Date(order.created_at).toLocaleDateString('en-IN', {
        day: 'numeric', month: 'short', year: 'numeric'
      });
      return `
        <div class="order-card">
          <div class="order-header">
            <div>
              <p class="order-id">ORDER · ${(order.payment_id || String(order.id)).toUpperCase().slice(-12)}</p>
              <p class="order-date">${date}</p>
            </div>
            <span class="order-status ${order.status}">${order.status}</span>
          </div>
          <p class="order-items">${names}</p>
          <p class="order-total">${formatPrice(order.total)}</p>
        </div>`;
    }).join('');

  } catch(e) {
    container.innerHTML = `<div class="orders-empty"><p style="color:var(--error)">Error loading orders.</p></div>`;
    console.error(e);
  }
}

// ══════════════════════ AUTH MODAL ══════════════════════
function toggleAuthModal() { openAuthModal(); }   // alias used in HTML

function openAuthModal() {
  const modal = document.getElementById('authModal');
  if (modal) { modal.classList.add('open'); refreshAuthUI(); }
}
function closeModalIfOutside(e) {
  if (e.target === document.getElementById('authModal')) closeAuthModal();
}
function closeAuthModal() {
  const modal = document.getElementById('authModal');
  if (modal) modal.classList.remove('open');
}

function refreshAuthUI() {
  const loginForm  = document.getElementById('loginForm');
  const signupForm = document.getElementById('signupForm');
  const userPanel  = document.getElementById('userPanel');
  const tabs       = document.querySelector('#authModal .modal-tabs');
  if (!loginForm) return;

  if (state.currentUser) {
    loginForm.style.display  = 'none';
    signupForm.style.display = 'none';
    userPanel.style.display  = 'block';
    if (tabs) tabs.style.display = 'none';
    const av = document.getElementById('userAvatar');
    const em = document.getElementById('userEmailDisplay');
    if (av) av.textContent = (state.currentUser.user_metadata?.full_name || state.currentUser.email || 'U')[0].toUpperCase();
    if (em) em.textContent = state.currentUser.email;
  } else {
    loginForm.style.display  = 'block';
    signupForm.style.display = 'none';
    userPanel.style.display  = 'none';
    if (tabs) tabs.style.display = 'flex';
    switchTab('login');
  }
}

function switchTab(tab) {
  const lt = document.getElementById('loginTab');
  const st = document.getElementById('signupTab');
  const lf = document.getElementById('loginForm');
  const sf = document.getElementById('signupForm');
  if (!lt) return;
  lt.classList.toggle('active', tab === 'login');
  st.classList.toggle('active', tab === 'signup');
  lf.style.display = tab === 'login'  ? 'block' : 'none';
  sf.style.display = tab === 'signup' ? 'block' : 'none';
  const lm = document.getElementById('loginMsg');
  const sm = document.getElementById('signupMsg');
  if (lm) lm.textContent = '';
  if (sm) sm.textContent = '';
}

async function handleLogin() {
  const email    = (document.getElementById('loginEmail')?.value || '').trim();
  const password = document.getElementById('loginPassword')?.value || '';
  const msg      = document.getElementById('loginMsg');
  if (!email || !password) { setMsg(msg, 'Please fill in all fields', 'error'); return; }
  if (!supabaseClient)     { setMsg(msg, '⚙️ Connect Supabase in CONFIG', 'error'); return; }

  setMsg(msg, 'Signing in…', '');
  const { data, error } = await supabaseClient.auth.signInWithPassword({ email, password });
  if (error) { setMsg(msg, error.message, 'error'); return; }
  setCurrentUser(data.user);
  setMsg(msg, 'Welcome back! ✓', 'success');
  setTimeout(() => closeAuthModal(), 900);
}

async function handleSignup() {
  const name     = (document.getElementById('signupName')?.value || '').trim();
  const email    = (document.getElementById('signupEmail')?.value || '').trim();
  const password = document.getElementById('signupPassword')?.value || '';
  const msg      = document.getElementById('signupMsg');
  if (!name || !email || !password) { setMsg(msg, 'Please fill in all fields', 'error'); return; }
  if (password.length < 6)          { setMsg(msg, 'Password must be at least 6 characters', 'error'); return; }
  if (!supabaseClient)              { setMsg(msg, '⚙️ Connect Supabase in CONFIG', 'error'); return; }

  setMsg(msg, 'Creating account…', '');
  const { data, error } = await supabaseClient.auth.signUp({
    email, password, options: { data: { full_name: name } }
  });
  if (error) { setMsg(msg, error.message, 'error'); return; }
  if (data.user && !data.session) {
    setMsg(msg, 'Check your email to confirm your account ✓', 'success');
  } else {
    setCurrentUser(data.user);
    setMsg(msg, 'Account created! Welcome ✓', 'success');
    setTimeout(() => closeAuthModal(), 900);
  }
}

async function handleLogout() {
  if (supabaseClient) await supabaseClient.auth.signOut();
  setCurrentUser(null);
  closeAuthModal();
  showToast('Signed out successfully');
  showPage('home');
}

function setCurrentUser(user) {
  state.currentUser = user;
  refreshAuthUI();
}
function setMsg(el, text, type) {
  if (!el) return;
  el.textContent = text;
  el.className   = 'form-msg' + (type ? ` ${type}` : '');
}

// ══════════════════════ PAGE ROUTING ══════════════════════
// Internal: switches the visible page div
function _showPage(name) {
  document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
  const page = document.getElementById('page-' + name);
  if (page) {
    page.classList.add('active');
  } else {
    console.warn('Page not found:', name);
    document.getElementById('page-home')?.classList.add('active');
    name = 'home';
  }
  state.prevPage    = state.currentPage;
  state.currentPage = name;
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

// Public: called from HTML onclick attributes
function showPage(name) {
  _showPage(name);
  // Trigger page-specific logic after DOM update
  if (name === 'cart')   setTimeout(renderCart,   0);
  if (name === 'orders') setTimeout(loadOrders,   0);
  if (name === 'home')   setTimeout(() => renderProducts(state.products), 0);
}

function goBack() {
  showPage(state.prevPage || 'home');
}

// ══════════════════════ MOBILE NAV ══════════════════════
function openMobileNav() {
  document.getElementById('mobileNav')?.classList.add('open');
  document.getElementById('navOverlay')?.classList.add('show');
  document.body.style.overflow = 'hidden';
}
function closeMobileNav() {
  document.getElementById('mobileNav')?.classList.remove('open');
  document.getElementById('navOverlay')?.classList.remove('show');
  document.body.style.overflow = '';
}

// ══════════════════════ TOAST ══════════════════════
let _toastTimer = null;
function showToast(msg, type = '') {
  const el = document.getElementById('toast');
  if (!el) return;
  el.textContent = msg;
  el.className   = `toast show ${type}`;
  clearTimeout(_toastTimer);
  _toastTimer = setTimeout(() => el.classList.remove('show'), 3000);
}

// ══════════════════════ UTILS ══════════════════════
function formatPrice(amount) {
  return '₹' + Number(amount).toLocaleString('en-IN');
}
function capitalize(str) {
  return str ? str.charAt(0).toUpperCase() + str.slice(1) : '';
}
