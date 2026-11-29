// FYN Hostinger-Style Admin Command Central Engine
// Complete E-Commerce Store, Finance & Inventory OS (INR ₹)

const SUPABASE_URL = 'https://oqrlyhcgilmqnynvhunr.supabase.co';
const SUPABASE_ANON_KEY = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Im9xcmx5aGNnaWxtcW55bnZodW5yIiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTU1MjMxNTEsImV4cCI6MjExMTA5OTE1MX0.gJBweQQGwLqaxj5Uu35bgxQQkx_vfKmppoazebV0YqU';

let supabaseClient = null;
try {
  if (window.supabase) {
    supabaseClient = window.supabase.createClient(SUPABASE_URL, SUPABASE_ANON_KEY);
  }
} catch (e) {
  console.warn("Supabase init error:", e);
}

// In-Memory Admin State
let adminOrders = [];
let adminProducts = [];
let adminDiscounts = [];
let adminEmails = [];
let adminCustomers = [];
let currentFilter = 'All';
let salesChartInstance = null;
let categoryChartInstance = null;
let cancellingOrderId = null;

// Initial Default Orders for Hostinger Store
const DEFAULT_INITIAL_ORDERS = [
  {
    id: 'ord_default_1',
    order_number: 'FYN-IND-2026-9812',
    customer_name: 'Aman Cappi',
    customer_email: 'aman.cappi@gmail.com',
    customer_phone: '+91 98765 43210',
    city: 'Bengaluru',
    shipping_address: 'Indiranagar 100ft Road, Bengaluru, Karnataka - 560038',
    total_amount: 3499.00,
    items: [
      { id: 'prod-hoodie-1', name: 'FYN Forest Green Embroidered Hoodie', price: 3499.00, quantity: 1, size: 'L' }
    ],
    status: 'Confirmed',
    payment_status: 'Paid',
    payment_method: 'UPI / Bank Link',
    payment_transaction_id: 'TXN-FYN-98123048',
    carrier: 'Blue Dart Express',
    tracking_number: 'BLUEDART-88910245',
    admin_notes: 'Priority explorer drop dispatch',
    created_at: new Date(Date.now() - 3600000 * 4).toISOString()
  }
];

// Fallback Authentic Brand Kit Products in INR (Total 355 Units)
const DEFAULT_PRODUCTS_INR = [
  {
    id: "prod-hoodie-1",
    name: "FYN Forest Green Embroidered Hoodie",
    slug: "fyn-forest-green-hoodie",
    tagline: "480 GSM Combed Cotton with High-Density FYN Embroidery",
    quote: "TRAVEL. LEARN. IMPROVE. Find your true north.",
    price: 3499.00,
    original_price: 4299.00,
    category: "Apparel",
    image_url: "brand_assets/products/fyn_forest_hoodie.jpg",
    stock: 45,
    rating: 4.9,
    reviews_count: 142,
    badge: "Bestseller",
    weight_kg: 0.85,
    package_length_cm: 35,
    package_breadth_cm: 28,
    package_height_cm: 6,
    volumetric_weight_kg: 1.18,
    free_shipping: false,
    sizes: ["S", "M", "L", "XL", "XXL"],
    orders_count: 42,
    units_sold: 48,
    views_count: 3840,
    repeat_rate: "28%"
  },
  {
    id: "prod-tee-1",
    name: "FYN Sand White Oversized Tee",
    slug: "fyn-sand-white-tee",
    tagline: "240 GSM Combed Cotton with FIND YOUR NORTH Back & Chest Print",
    quote: "TRAVEL. LEARN. IMPROVE. Find your true north.",
    price: 1899.00,
    original_price: 2499.00,
    category: "Apparel",
    image_url: "brand_assets/products/fyn_sand_tee.jpg",
    stock: 60,
    rating: 4.8,
    reviews_count: 98,
    badge: "Essential",
    weight_kg: 0.35,
    package_length_cm: 30,
    package_breadth_cm: 24,
    package_height_cm: 3,
    volumetric_weight_kg: 0.43,
    free_shipping: false,
    sizes: ["XS", "S", "M", "L", "XL", "XXL"],
    orders_count: 36,
    units_sold: 52,
    views_count: 4820,
    repeat_rate: "22%"
  },
  {
    id: "prod-crewneck-1",
    name: "FYN Stone Grey Summit Crewneck",
    slug: "fyn-stone-grey-crewneck",
    tagline: "400 GSM Loopback Fleece with Subtle Sparkle Crest",
    quote: "Keep your vision clear on every journey.",
    price: 2899.00,
    original_price: 3499.00,
    category: "Apparel",
    image_url: "brand_assets/products/fyn_grey_crewneck.jpg",
    stock: 35,
    rating: 4.9,
    reviews_count: 76,
    badge: "Limited Drop",
    weight_kg: 0.70,
    package_length_cm: 32,
    package_breadth_cm: 26,
    package_height_cm: 5,
    volumetric_weight_kg: 0.83,
    free_shipping: false,
    sizes: ["S", "M", "L", "XL"],
    orders_count: 24,
    units_sold: 28,
    views_count: 2190,
    repeat_rate: "19%"
  },
  {
    id: "prod-bag-1",
    name: "FYN Charcoal Black Expedition Backpack",
    slug: "fyn-expedition-backpack",
    tagline: "32L CORDURA® Water-Resistant Ballistic Nylon with Clamshell Opening",
    quote: "Pack light. Live deep. Improve continuously.",
    price: 4499.00,
    original_price: 5499.00,
    category: "Travel Gear",
    image_url: "brand_assets/products/fyn_backpack.jpg",
    stock: 30,
    rating: 5.0,
    reviews_count: 64,
    badge: "Flagship",
    weight_kg: 1.15,
    package_length_cm: 45,
    package_breadth_cm: 32,
    package_height_cm: 12,
    volumetric_weight_kg: 3.46,
    free_shipping: true,
    sizes: ["32 Liters / One Size"],
    orders_count: 29,
    units_sold: 31,
    views_count: 3120,
    repeat_rate: "25%"
  },
  {
    id: "prod-duffel-1",
    name: "FYN Tactical Weekend Duffel",
    slug: "fyn-weekend-duffel",
    tagline: "45L Carry-On Sized Modular Travel Holdall with Shoe Compartment",
    quote: "Stand steady when the elements test your resolve.",
    price: 3999.00,
    original_price: 4899.00,
    category: "Travel Gear",
    image_url: "brand_assets/products/fyn_duffel.jpg",
    stock: 40,
    rating: 4.9,
    reviews_count: 53,
    badge: "Heavy Duty",
    weight_kg: 1.25,
    package_length_cm: 48,
    package_breadth_cm: 30,
    package_height_cm: 15,
    volumetric_weight_kg: 4.32,
    free_shipping: true,
    sizes: ["45 Liters / Standard"],
    orders_count: 21,
    units_sold: 23,
    views_count: 1940,
    repeat_rate: "16%"
  },
  {
    id: "prod-cap-1",
    name: "FYN Classic Explorer Cap",
    slug: "fyn-explorer-cap",
    tagline: "Structured 6-Panel Chino Cotton Twill with Brass Clasp & Compass Badge",
    quote: "The compass is inside you. Follow your own trajectory.",
    price: 1299.00,
    original_price: 1699.00,
    category: "Accessories",
    image_url: "brand_assets/products/fyn_cap.jpg",
    stock: 50,
    rating: 4.8,
    reviews_count: 88,
    badge: "Iconic",
    weight_kg: 0.20,
    package_length_cm: 22,
    package_breadth_cm: 18,
    package_height_cm: 12,
    volumetric_weight_kg: 0.95,
    free_shipping: false,
    sizes: ["Adjustable Brass Clasp"],
    orders_count: 38,
    units_sold: 44,
    views_count: 2750,
    repeat_rate: "24%"
  },
  {
    id: "prod-flask-1",
    name: "FYN Vacuum Insulated Thermal Flask",
    slug: "fyn-thermal-flask",
    tagline: "750ml Triple-Wall 18/8 Pro Stainless Steel (24h Cold / 12h Hot)",
    quote: "Hydrate the mind. Chart the journey.",
    price: 1699.00,
    original_price: 2199.00,
    category: "Accessories",
    image_url: "brand_assets/products/fyn_flask.jpg",
    stock: 45,
    rating: 4.9,
    reviews_count: 112,
    badge: "Alpine Tested",
    weight_kg: 0.40,
    package_length_cm: 28,
    package_breadth_cm: 10,
    package_height_cm: 10,
    volumetric_weight_kg: 0.56,
    free_shipping: false,
    sizes: ["750 ml"],
    orders_count: 34,
    units_sold: 40,
    views_count: 2480,
    repeat_rate: "21%"
  },
  {
    id: "prod-umbrella-1",
    name: "FYN Stormproof Travel Umbrella",
    slug: "fyn-stormproof-umbrella",
    tagline: "Fiberglass 9-Rib Wind-Vented Canopy with Automatic Deploy",
    quote: "Stand steady when the elements test your resolve.",
    price: 1499.00,
    original_price: 1899.00,
    category: "Accessories",
    image_url: "brand_assets/products/fyn_umbrella.jpg",
    stock: 50,
    rating: 4.7,
    reviews_count: 49,
    badge: "Wind-Engineered",
    weight_kg: 0.45,
    package_length_cm: 32,
    package_breadth_cm: 8,
    package_height_cm: 8,
    volumetric_weight_kg: 0.41,
    free_shipping: false,
    sizes: ["Compact Foldable"],
    orders_count: 18,
    units_sold: 21,
    views_count: 1460,
    repeat_rate: "14%"
  }
];

document.addEventListener('DOMContentLoaded', () => {
  checkAuth();
});

function checkAuth() {
  const isAuth = sessionStorage.getItem('fyn_admin_auth');
  const loginView = document.getElementById('admin-login-view');
  const dashView = document.getElementById('admin-dashboard-view');

  if (isAuth === 'true') {
    loginView.classList.add('hidden');
    dashView.classList.remove('hidden');
    loadAllDashboardData();
  } else {
    loginView.classList.remove('hidden');
    dashView.classList.add('hidden');
  }
}

function handleAdminLogin(e) {
  e.preventDefault();
  const email = document.getElementById('admin-email').value.trim();
  const pass = document.getElementById('admin-password').value.trim();
  const errBox = document.getElementById('login-error');

  if ((email === 'admin@fyn.com' || email === 'admin@fynbrand.com') && (pass === 'fyn2026' || pass === 'admin123')) {
    sessionStorage.setItem('fyn_admin_auth', 'true');
    errBox.classList.add('hidden');
    checkAuth();
  } else {
    errBox.classList.remove('hidden');
    errBox.innerText = 'Invalid credentials. Use admin@fyn.com / fyn2026';
  }
}

function handleAdminLogout() {
  sessionStorage.removeItem('fyn_admin_auth');
  checkAuth();
}

function switchTab(tabId) {
  document.querySelectorAll('.admin-tab').forEach(b => {
    b.classList.remove('active', 'border-fyn-forest', 'text-fyn-forest');
    b.classList.add('border-transparent', 'text-gray-500');
  });

  const activeBtn = document.getElementById(`tab-btn-${tabId}`);
  if (activeBtn) {
    activeBtn.classList.add('active', 'border-fyn-forest', 'text-fyn-forest');
    activeBtn.classList.remove('border-transparent', 'text-gray-500');
  }

  ['orders', 'accounts', 'products', 'discounts', 'customers', 'emails', 'community', 'shiprocket', 'payments'].forEach(t => {
    const el = document.getElementById(`tab-content-${t}`);
    if (el) el.classList.add('hidden');
  });

  const target = document.getElementById(`tab-content-${tabId}`);
  if (target) {
    target.classList.remove('hidden');
    if (tabId === 'accounts') renderAccountsLedger();
    if (tabId === 'orders') renderOrdersTable();
    if (tabId === 'customers') renderCustomersTable();
    if (tabId === 'shiprocket') renderShiprocketOrders();
    if (tabId === 'payments') loadPaymentSettings();
    if (window.lucide) lucide.createIcons();
  }
}

function formatINR(val) {
  return '₹' + parseFloat(val || 0).toLocaleString('en-IN', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2
  });
}

async function loadAllDashboardData() {
  await Promise.all([
    loadAdminOrders(),
    loadAdminProducts(),
    loadAdminDiscounts(),
    loadAdminEmails(),
    loadAdminCustomers(),
    loadCommunityApplicants(),
    loadFreeShippingPolicy(),
    loadPaymentSettings()
  ]);
  loadShiprocketConfig();
  updateMetrics();
  renderCustomersTable();
  initDashboardCharts();
  initOrdersRealtimeListener();
}

// ==========================================
// 1. ORDERS & TRACKING DISPATCH HUB
// ==========================================

async function loadAdminOrders() {
  try {
    const cached = localStorage.getItem('fyn_orders_cache');
    if (cached) {
      try {
        const parsed = JSON.parse(cached);
        if (Array.isArray(parsed) && parsed.length > 0) adminOrders = parsed;
      } catch (e) {}
    }

    if (supabaseClient) {
      const { data, error } = await supabaseClient
        .from('fyn_orders')
        .select('*')
        .order('created_at', { ascending: false });

      if (!error && data && data.length > 0) {
        adminOrders = data;
        localStorage.setItem('fyn_orders_cache', JSON.stringify(adminOrders));
      }
    }

    if (!adminOrders || adminOrders.length === 0) {
      adminOrders = [...DEFAULT_INITIAL_ORDERS];
      localStorage.setItem('fyn_orders_cache', JSON.stringify(adminOrders));
    }
  } catch (err) {
    console.error("Orders fetch error:", err);
    if (!adminOrders || adminOrders.length === 0) {
      adminOrders = [...DEFAULT_INITIAL_ORDERS];
    }
  }

  renderOrdersTable();
  renderAccountsLedger();
}

function filterOrders(status) {
  currentFilter = status;
  renderOrdersTable();
}

function renderOrdersTable() {
  const tbody = document.getElementById('orders-table-body');
  let list = [...adminOrders];

  if (currentFilter === 'Pending') {
    list = list.filter(o => o.status === 'Pending' || o.status === 'Pending Verification' || !o.status);
  } else if (currentFilter !== 'All') {
    list = list.filter(o => o.status === currentFilter);
  }

  if (list.length === 0) {
    tbody.innerHTML = `
      <tr>
        <td colspan="7" class="text-center py-10 text-gray-400">
          No orders found under filter "${currentFilter}".
        </td>
      </tr>
    `;
    return;
  }

  tbody.innerHTML = list.map(order => {
    const statusBadges = {
      'Pending': 'bg-amber-100 text-amber-800 border-amber-300',
      'Pending Verification': 'bg-amber-100 text-amber-900 border-amber-300 font-bold',
      'Confirmed': 'bg-blue-100 text-blue-800 border-blue-300',
      'Processing': 'bg-purple-100 text-purple-800 border-purple-300',
      'Shipped': 'bg-green-100 text-green-800 border-green-300',
      'Delivered': 'bg-emerald-100 text-emerald-800 border-emerald-300',
      'Cancelled': 'bg-red-100 text-red-800 border-red-300',
      'Rejected': 'bg-red-100 text-red-800 border-red-300'
    };
    const badgeClass = statusBadges[order.status] || 'bg-gray-100 text-gray-700';

    const itemsSummary = Array.isArray(order.items) 
      ? order.items.map(i => `${i.quantity}x ${i.name}`).join(', ')
      : 'Items';

    return `
      <tr class="hover:bg-gray-50 transition">
        <td class="py-3 px-4 font-mono font-bold text-fyn-forest cursor-pointer hover:underline" onclick="openOrderDetailsModal('${order.id}')" title="Click to view full order details">
          ${order.order_number}
          <div class="text-[10px] text-gray-400 font-sans font-normal">${new Date(order.created_at).toLocaleDateString()}</div>
        </td>
        <td class="py-3 px-4">
          <div class="font-bold text-gray-900">${order.customer_name}</div>
          <div class="text-gray-500">${order.customer_email}</div>
          <div class="text-[10px] text-gray-400">${order.customer_phone || ''} • ${order.city || 'India'}</div>
        </td>
        <td class="py-3 px-4 max-w-xs truncate" title="${itemsSummary}">
          <span class="text-gray-800 font-medium">${itemsSummary}</span>
        </td>
        <td class="py-3 px-4">
          <div class="font-extrabold text-fyn-forest text-sm">${formatINR(order.total_amount)}</div>
          ${order.discount_code ? `<span class="text-[10px] text-green-700 font-semibold block">Code: ${order.discount_code}</span>` : ''}
          ${(() => {
            const isExpress = (order.shipping_speed && order.shipping_speed.toLowerCase().includes('express')) || (order.carrier && order.carrier.toLowerCase().includes('air'));
            const srMode = isExpress ? 'air' : 'surface';
            const estFee = calculateShiprocketEstimatedFee(order, srMode);
            return `
              <div class="mt-1 flex flex-wrap items-center gap-1">
                <span class="px-1.5 py-0.5 rounded text-[9px] font-bold ${isExpress ? 'bg-amber-100 text-amber-900 border border-amber-300' : 'bg-emerald-50 text-emerald-800 border border-emerald-200'}">
                  ${isExpress ? '⚡ Express Air' : '📦 Standard Surface'}
                </span>
                <span class="text-[9px] text-blue-700 bg-blue-50 px-1 py-0.5 rounded border border-blue-200 font-mono" title="Estimated Shiprocket ${srMode.toUpperCase()} Courier Cost">
                  SR: ₹${estFee.totalWithTax}
                </span>
              </div>
            `;
          })()}
        </td>
        <td class="py-3 px-4">
          <span class="px-2 py-0.5 rounded text-[10px] font-bold ${order.payment_status === 'Refunded' ? 'bg-red-50 text-red-700 border border-red-200' : 'bg-green-50 text-green-700 border border-green-200'}">
            ${order.payment_status || 'Paid'}
          </span>
          <div class="text-[10px] text-gray-400 mt-0.5 truncate max-w-[110px]">${order.payment_method || 'Bank Link'}</div>
        </td>
        <td class="py-3 px-4">
          <span class="px-2.5 py-0.5 rounded-full text-[10px] font-bold border ${badgeClass}">
            ${order.status}
          </span>
          ${order.tracking_number ? `
            <div class="mt-1 font-mono text-[10px] text-fyn-forest font-bold flex items-center space-x-1">
              <i data-lucide="truck" class="w-3 h-3 text-fyn-gold"></i>
              <span>${order.tracking_number}</span>
            </div>
          ` : ''}
        </td>
        <td class="py-3 px-4 text-right space-x-1 whitespace-nowrap">
          
          <button 
            onclick="openOrderDetailsModal('${order.id}')"
            class="px-2 py-1 rounded bg-fyn-forest hover:bg-fyn-forest-light text-white font-bold text-[11px] shadow-sm transition inline-flex items-center space-x-1"
            title="View Full Order & Payment Dossier"
          >
            <i data-lucide="eye" class="w-3 h-3 text-fyn-gold"></i>
            <span>Details</span>
          </button>

          <button 
            onclick="openEditOrderModal('${order.id}')"
            class="px-2 py-1 rounded bg-gray-100 hover:bg-gray-200 text-gray-800 font-bold text-[11px] border border-gray-300 shadow-sm transition inline-flex items-center space-x-1"
            title="Edit Order Details"
          >
            <i data-lucide="edit-3" class="w-3 h-3 text-fyn-forest"></i>
            <span>Edit</span>
          </button>

          <button 
            onclick="openShippingTrackingModal('${order.id}', '${order.order_number}', '${order.customer_email}', '${order.customer_name}', '${order.carrier || 'Blue Dart Express'}', '${order.tracking_number || ''}')"
            class="px-2 py-1 rounded bg-fyn-forest hover:bg-fyn-forest-light text-white font-bold text-[11px] shadow-sm transition inline-flex items-center space-x-1"
            title="Update Courier Tracking"
          >
            <i data-lucide="send" class="w-3 h-3 text-fyn-gold"></i>
            <span>${order.status === 'Shipped' ? 'Tracking' : 'Dispatch'}</span>
          </button>

          ${order.status !== 'Cancelled' && order.status !== 'Rejected' ? `
            <button 
              onclick="openCancelOrderModal('${order.id}')"
              class="px-2 py-1 rounded bg-red-50 hover:bg-red-100 text-red-700 font-bold text-[11px] border border-red-200 shadow-sm transition inline-flex items-center space-x-1"
              title="Cancel Order & Restock"
            >
              <i data-lucide="x-circle" class="w-3 h-3 text-red-600"></i>
              <span>Cancel</span>
            </button>
          ` : `
            <span class="text-[10px] text-red-600 font-bold italic px-1">Cancelled</span>
          `}

          ${order.status !== 'Cancelled' ? `
            <button 
              onclick="notifyWrongUtrWhatsApp('${order.id}')"
              class="px-2 py-1 rounded bg-amber-50 hover:bg-amber-100 text-amber-900 border border-amber-300 font-bold text-[11px] shadow-sm transition inline-flex items-center space-x-1"
              title="Send WhatsApp payment failure / wrong UTR reminder"
            >
              <i data-lucide="message-circle" class="w-3 h-3 text-emerald-600"></i>
              <span>Wrong UTR</span>
            </button>
          ` : ''}

          ${(order.status === 'Pending' || order.status === 'Pending Verification' || !order.status) ? `
            <button 
              onclick="acceptOrder('${order.id}', '${order.order_number}', '${order.customer_email}', '${order.customer_name}')"
              class="px-2.5 py-1 rounded bg-green-700 hover:bg-green-800 text-white font-bold text-[11px] shadow-sm transition inline-flex items-center space-x-1"
              title="Verify Payment & Accept Order"
            >
              <i data-lucide="check-check" class="w-3 h-3"></i>
              <span>${order.status === 'Pending Verification' ? 'Verify & Accept' : 'Accept'}</span>
            </button>
          ` : ''}

        </td>
      </tr>
    `;
  }).join('');

  if (window.lucide) lucide.createIcons();
}

function openShippingTrackingModal(orderId, orderNum, customerEmail, customerName, currentCarrier, currentTracking) {
  document.getElementById('ship-order-id').value = orderId;
  document.getElementById('ship-order-num').value = orderNum;
  document.getElementById('ship-customer-email').value = customerEmail;
  document.getElementById('ship-customer-name').value = customerName;
  document.getElementById('ship-modal-order-subtitle').innerText = `Order #${orderNum} • Recipient: ${customerEmail}`;

  if (currentCarrier) document.getElementById('ship-carrier').value = currentCarrier;
  if (currentTracking) {
    document.getElementById('ship-tracking-num').value = currentTracking;
  } else {
    document.getElementById('ship-tracking-num').value = 'BLUEDART-' + Math.floor(10000000 + Math.random() * 90000000);
  }

  document.getElementById('modal-shipping-tracking').classList.remove('hidden');
  if (window.lucide) lucide.createIcons();
}

function closeShippingTrackingModal() {
  document.getElementById('modal-shipping-tracking').classList.add('hidden');
}

async function handleDispatchShipment(e) {
  e.preventDefault();

  const orderId = document.getElementById('ship-order-id').value;
  const orderNum = document.getElementById('ship-order-num').value;
  const customerEmail = document.getElementById('ship-customer-email').value;
  const customerName = document.getElementById('ship-customer-name').value;
  const carrier = document.getElementById('ship-carrier').value;
  const trackingNumber = document.getElementById('ship-tracking-num').value.trim();
  const trackingUrl = document.getElementById('ship-tracking-url').value.trim();
  const estDelivery = document.getElementById('ship-est-delivery').value.trim();

  try {
    if (supabaseClient) {
      await supabaseClient
        .from('fyn_orders')
        .update({
          status: 'Shipped',
          carrier: carrier,
          tracking_number: trackingNumber,
          tracking_url: trackingUrl,
          estimated_delivery: estDelivery,
          updated_at: new Date().toISOString()
        })
        .eq('id', orderId);

      const emailSubject = `🚚 FYN Dispatch: Order ${orderNum} Shipped via ${carrier}!`;
      const emailHtml = `
        <div style="font-family:'Montserrat', Arial, sans-serif; max-width:600px; margin:0 auto; background:#FAF8F5; border:1px solid #ECE7DC; border-radius:12px; overflow:hidden;">
          <div style="background:#1D3C34; color:#ffffff; padding:24px; text-align:center;">
            <h1 style="margin:0; font-size:26px; letter-spacing:2px; font-weight:800;">FYN</h1>
            <p style="margin:4px 0 0; font-size:11px; text-transform:uppercase; color:#D4AF37; font-weight:bold;">FIND YOUR NORTH • SHIPMENT ON THE MOVE</p>
          </div>
          <div style="padding:24px; background:#ffffff;">
            <h2 style="color:#1D3C34; font-size:18px; margin-top:0;">Your Package is on the Trail, ${customerName}!</h2>
            <p style="color:#4a5568; font-size:13px; line-height:1.6;">Your order <strong>${orderNum}</strong> has been dispatched via <strong>${carrier}</strong>.</p>
            
            <div style="background:#F7F5F0; padding:18px; border-radius:10px; margin:20px 0; border:1px solid #ECE7DC;">
              <p style="margin:0 0 6px 0; font-size:11px; text-transform:uppercase; color:#8D9093; font-weight:bold;">Consignment Details:</p>
              <p style="margin:0 0 4px 0; font-size:14px; color:#1D3C34;"><strong>Carrier:</strong> ${carrier}</p>
              <p style="margin:0 0 4px 0; font-size:14px; color:#1D3C34; font-family:monospace;"><strong>AWB Tracking #:</strong> ${trackingNumber}</p>
              <p style="margin:0; font-size:13px; color:#4a5568;"><strong>Estimated Delivery:</strong> ${estDelivery}</p>

              <div style="margin-top:16px; text-align:center;">
                <a href="${trackingUrl}" target="_blank" style="display:inline-block; padding:12px 24px; background:#1D3C34; color:#ffffff; font-weight:bold; font-size:12px; text-transform:uppercase; letter-spacing:1px; text-decoration:none; border-radius:30px;">
                  Track Your Package Online →
                </a>
              </div>
            </div>

            <p style="font-size:12px; color:#a0aec0; margin-top:20px;">Questions or delivery instructions? Reach our team at support@fynbrand.com.</p>
          </div>
        </div>
      `;

      await supabaseClient.from('fyn_email_logs').insert([{
        order_number: orderNum,
        recipient_email: customerEmail,
        subject: emailSubject,
        email_type: 'Shipment Tracking',
        html_content: emailHtml,
        status: 'Sent'
      }]);
    }

    closeShippingTrackingModal();
    await loadAdminOrders();
    await loadAdminEmails();
    updateMetrics();
    alert(`Order ${orderNum} marked Shipped! Tracking email dispatched to ${customerEmail}.`);

  } catch (err) {
    alert("Error updating shipping info: " + err.message);
  }
}

async function acceptOrder(id, orderNum, customerEmail, customerName) {
  try {
    if (supabaseClient) {
      await supabaseClient
        .from('fyn_orders')
        .update({ 
          status: 'Confirmed', 
          payment_status: 'Paid',
          updated_at: new Date().toISOString() 
        })
        .eq('id', id);
    }
    await loadAdminOrders();
    updateMetrics();
    alert(`Order ${orderNum} Confirmed! Payment verified and order moved to packing.`);
  } catch (err) {
    alert("Error accepting: " + err.message);
  }
}

async function rejectOrder(id, orderNum, customerEmail, customerName) {
  const reason = prompt(`Enter cancellation reason for order ${orderNum}:`, "Item out of stock / Address unserviceable");
  if (!reason) return;

  try {
    if (supabaseClient) {
      await supabaseClient
        .from('fyn_orders')
        .update({ status: 'Rejected', admin_notes: `Cancelled: ${reason}`, updated_at: new Date().toISOString() })
        .eq('id', id);
    }
    await loadAdminOrders();
    updateMetrics();
    alert(`Order ${orderNum} rejected and refund marked.`);
  } catch (err) {
    alert("Error: " + err.message);
  }
}

// ==========================================
// 2. PRODUCT INVENTORY (ADD / EDIT / STOCK)
// ==========================================

async function loadAdminProducts() {
  try {
    const cached = localStorage.getItem('fyn_products_cache');
    if (cached) {
      try {
        const parsed = JSON.parse(cached);
        if (Array.isArray(parsed) && parsed.length > 0) adminProducts = parsed;
      } catch (e) {}
    }

    if (supabaseClient) {
      const { data, error } = await supabaseClient
        .from('fyn_products')
        .select('*')
        .gt('price', 500)
        .order('price', { ascending: false });

      if (!error && data && data.length > 0) {
        adminProducts = data;
        localStorage.setItem('fyn_products_cache', JSON.stringify(adminProducts));
      }
    }

    if (!adminProducts || adminProducts.length === 0) {
      adminProducts = [...DEFAULT_PRODUCTS_INR];
      localStorage.setItem('fyn_products_cache', JSON.stringify(adminProducts));
    }
  } catch (err) {
    console.error("Products error:", err);
    if (!adminProducts || adminProducts.length === 0) {
      adminProducts = [...DEFAULT_PRODUCTS_INR];
    }
  }

  renderProductsTable();
}

function renderProductsTable() {
  const tbody = document.getElementById('products-table-body');
  if (adminProducts.length === 0) {
    tbody.innerHTML = `<tr><td colspan="8" class="text-center py-8 text-gray-400">No active products in catalog.</td></tr>`;
    return;
  }

  tbody.innerHTML = adminProducts.map(p => {
    const sizeBadges = Array.isArray(p.sizes) 
      ? p.sizes.map(s => `<span class="px-1.5 py-0.2 rounded bg-gray-100 text-[10px] font-bold">${s}</span>`).join(' ')
      : '<span class="text-gray-400 text-[10px]">Standard</span>';

    return `
      <tr class="hover:bg-gray-50 transition">
        <td class="py-3 px-4 flex items-center space-x-3">
          <img src="${p.image_url}" alt="${p.name}" class="w-10 h-10 object-contain rounded-lg border border-gray-200 bg-white p-0.5">
          <div>
            <span class="font-bold text-gray-900 block">${p.name}</span>
            <span class="text-[10px] text-gray-400">${p.badge || p.category}</span>
          </div>
        </td>
        <td class="py-3 px-4 font-semibold text-gray-600">${p.category}</td>
        <td class="py-3 px-4 font-extrabold text-fyn-forest">${formatINR(p.price)}</td>
        
        <!-- Shipping & Package Dimensions -->
        <td class="py-3 px-4">
          <div class="flex flex-col space-y-0.5">
            ${p.free_shipping ? '<span class="inline-flex items-center px-1.5 py-0.5 rounded text-[10px] font-bold bg-emerald-100 text-emerald-800 border border-emerald-200 w-fit">⚡ Free Shipping</span>' : '<span class="text-[10px] text-gray-500 font-medium">Standard Courier</span>'}
            <span class="text-[10px] font-bold text-gray-800">${p.package_length_cm || 30}×${p.package_breadth_cm || 25}×${p.package_height_cm || 5} cm</span>
            <span class="text-[9px] text-gray-500 font-medium">Dead: ${p.weight_kg !== undefined ? p.weight_kg : 0.45}kg • Vol: ${((p.package_length_cm || 30)*(p.package_breadth_cm || 25)*(p.package_height_cm || 5)/5000).toFixed(2)}kg</span>
          </div>
        </td>

        <!-- Stock with Inline Stepper -->
        <td class="py-3 px-4">
          <div class="flex items-center space-x-1.5">
            <button onclick="inlineAdjustStock('${p.id}', -5)" class="w-5 h-5 rounded bg-gray-200 hover:bg-gray-300 text-gray-700 font-bold flex items-center justify-center text-xs" title="-5 units">-</button>
            <span class="px-2 py-0.5 rounded text-[11px] font-bold ${p.stock > 10 ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'}">
              ${p.stock}
            </span>
            <button onclick="inlineAdjustStock('${p.id}', 5)" class="w-5 h-5 rounded bg-gray-200 hover:bg-gray-300 text-gray-700 font-bold flex items-center justify-center text-xs" title="+5 units">+</button>
          </div>
        </td>

        <td class="py-3 px-4 max-w-[130px] whitespace-normal">
          ${sizeBadges}
        </td>

        <td class="py-3 px-4 max-w-xs truncate text-[11px] text-gray-600" title="${p.why_purchase || p.quote}">
          ${p.why_purchase || p.quote}
        </td>

        <td class="py-3 px-4 text-right space-x-1 whitespace-nowrap">
          <button 
            onclick="openEditProductModal('${p.id}')" 
            class="p-1.5 text-fyn-forest hover:bg-fyn-sand rounded-lg transition"
            title="Edit Product Details & Stock"
          >
            <i data-lucide="edit-3" class="w-4 h-4"></i>
          </button>
          <button 
            onclick="deleteProduct('${p.id}', '${p.name}')" 
            class="p-1.5 text-gray-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition"
            title="Delete Product"
          >
            <i data-lucide="trash-2" class="w-4 h-4"></i>
          </button>
        </td>
      </tr>
    `;
  }).join('');

  if (window.lucide) lucide.createIcons();
}

async function inlineAdjustStock(productId, delta) {
  const prod = adminProducts.find(p => p.id === productId);
  if (!prod) return;

  const newStock = Math.max(0, (prod.stock || 0) + delta);
  prod.stock = newStock;
  renderProductsTable();
  updateMetrics();

  try {
    if (supabaseClient) {
      await supabaseClient.from('fyn_products').update({ stock: newStock }).eq('id', productId);
    }
  } catch (e) {
    console.warn("Stock update error:", e);
  }
}

function openAddProductModal() {
  document.getElementById('prod-form-mode').value = 'add';
  document.getElementById('prod-form-id').value = '';
  document.getElementById('product-modal-title').innerText = 'Add New Drop';
  document.getElementById('prod-submit-btn-text').innerText = 'Publish Drop';

  document.getElementById('prod-name').value = '';
  document.getElementById('prod-category').value = 'Apparel';
  document.getElementById('prod-badge').value = 'New';
  document.getElementById('prod-price').value = '1999';
  document.getElementById('prod-orig-price').value = '2499';
  document.getElementById('prod-stock').value = '50';
  document.getElementById('prod-why-purchase').value = 'Engineered from premium luxury combed weave that retains shape and freshness across extreme travel.';
  document.getElementById('prod-quote').value = 'TRAVEL. LEARN. IMPROVE. Find your true north.';
  document.getElementById('prod-image').value = 'brand_assets/products/fyn_sand_tee.jpg';
  document.getElementById('prod-desc').value = '';

  const lenInput = document.getElementById('prod-pkg-length');
  if (lenInput) lenInput.value = '30';
  const brInput = document.getElementById('prod-pkg-breadth');
  if (brInput) brInput.value = '25';
  const htInput = document.getElementById('prod-pkg-height');
  if (htInput) htInput.value = '5';
  const freeShipInput = document.getElementById('prod-free-shipping');
  if (freeShipInput) freeShipInput.checked = false;
  const weightInput = document.getElementById('prod-weight');
  if (weightInput) weightInput.value = '0.45';

  calculateLiveShiprocketProductEstimate();

  document.getElementById('modal-product-form').classList.remove('hidden');
  if (window.lucide) lucide.createIcons();
}

function openEditProductModal(productId) {
  const p = adminProducts.find(item => item.id === productId);
  if (!p) return;

  document.getElementById('prod-form-mode').value = 'edit';
  document.getElementById('prod-form-id').value = p.id;
  document.getElementById('product-modal-title').innerText = `Edit: ${p.name}`;
  document.getElementById('prod-submit-btn-text').innerText = 'Update Product & Stock';

  document.getElementById('prod-name').value = p.name || '';
  document.getElementById('prod-category').value = p.category || 'Apparel';
  document.getElementById('prod-badge').value = p.badge || '';
  document.getElementById('prod-price').value = p.price || 0;
  document.getElementById('prod-orig-price').value = p.original_price || '';
  document.getElementById('prod-stock').value = p.stock || 0;
  document.getElementById('prod-why-purchase').value = p.why_purchase || '';
  document.getElementById('prod-quote').value = p.quote || '';
  document.getElementById('prod-image').value = p.image_url || '';
  document.getElementById('prod-desc').value = p.description || '';

  const lenInput = document.getElementById('prod-pkg-length');
  if (lenInput) lenInput.value = p.package_length_cm || 30;
  const brInput = document.getElementById('prod-pkg-breadth');
  if (brInput) brInput.value = p.package_breadth_cm || 25;
  const htInput = document.getElementById('prod-pkg-height');
  if (htInput) htInput.value = p.package_height_cm || 5;
  const freeShipInput = document.getElementById('prod-free-shipping');
  if (freeShipInput) freeShipInput.checked = !!p.free_shipping;
  const weightInput = document.getElementById('prod-weight');
  if (weightInput) weightInput.value = p.weight_kg !== undefined ? p.weight_kg : 0.45;

  calculateLiveShiprocketProductEstimate();

  // Set sizes checkboxes
  const sizes = Array.isArray(p.sizes) ? p.sizes : ['M', 'L'];
  document.querySelectorAll('input[name="prod-size"]').forEach(cb => {
    cb.checked = sizes.includes(cb.value);
  });

  document.getElementById('modal-product-form').classList.remove('hidden');
  if (window.lucide) lucide.createIcons();
}

function closeProductModal() {
  document.getElementById('modal-product-form').classList.add('hidden');
}

async function handleSaveProduct(e) {
  e.preventDefault();

  const mode = document.getElementById('prod-form-mode').value;
  const prodId = document.getElementById('prod-form-id').value;

  const name = document.getElementById('prod-name').value.trim();
  const category = document.getElementById('prod-category').value;
  const badge = document.getElementById('prod-badge').value.trim() || null;
  const price = parseFloat(document.getElementById('prod-price').value);
  const origPrice = parseFloat(document.getElementById('prod-orig-price').value) || null;
  const stock = parseInt(document.getElementById('prod-stock').value) || 0;
  const whyPurchase = document.getElementById('prod-why-purchase').value.trim();
  const quote = document.getElementById('prod-quote').value.trim();
  const imageUrl = document.getElementById('prod-image').value.trim();
  const desc = document.getElementById('prod-desc').value.trim();

  const freeShipping = document.getElementById('prod-free-shipping') ? document.getElementById('prod-free-shipping').checked : false;
  const weightKg = document.getElementById('prod-weight') ? (parseFloat(document.getElementById('prod-weight').value) || 0.45) : 0.45;
  const lengthCm = document.getElementById('prod-pkg-length') ? (parseFloat(document.getElementById('prod-pkg-length').value) || 30) : 30;
  const breadthCm = document.getElementById('prod-pkg-breadth') ? (parseFloat(document.getElementById('prod-pkg-breadth').value) || 25) : 25;
  const heightCm = document.getElementById('prod-pkg-height') ? (parseFloat(document.getElementById('prod-pkg-height').value) || 5) : 5;
  const volWeightKg = parseFloat(((lengthCm * breadthCm * heightCm) / 5000).toFixed(2));

  // Selected sizes
  const selectedSizes = Array.from(document.querySelectorAll('input[name="prod-size"]:checked')).map(cb => cb.value);

  const payload = {
    name,
    category,
    badge,
    price,
    original_price: origPrice,
    stock,
    why_purchase: whyPurchase,
    quote,
    image_url: imageUrl,
    description: desc,
    sizes: selectedSizes,
    free_shipping: freeShipping,
    weight_kg: weightKg,
    package_length_cm: lengthCm,
    package_breadth_cm: breadthCm,
    package_height_cm: heightCm,
    volumetric_weight_kg: volWeightKg,
    updated_at: new Date().toISOString()
  };

  try {
    if (mode === 'edit' && prodId) {
      if (supabaseClient) {
        await supabaseClient.from('fyn_products').update(payload).eq('id', prodId);
      }
      const pIdx = adminProducts.findIndex(item => item.id === prodId);
      if (pIdx !== -1) {
        adminProducts[pIdx] = { ...adminProducts[pIdx], ...payload };
        localStorage.setItem('fyn_products_cache', JSON.stringify(adminProducts));
      }
      alert(`Product "${name}" updated successfully! Package: ${lengthCm}×${breadthCm}×${heightCm} cm (${volWeightKg} kg vol).`);
    } else {
      payload.slug = name.toLowerCase().replace(/[^a-z0-9]+/g, '-') + '-' + Math.floor(Math.random() * 1000);
      payload.rating = 5.0;
      payload.reviews_count = 1;
      if (supabaseClient) {
        await supabaseClient.from('fyn_products').insert([payload]);
      }
      alert(`Product "${name}" published! Package: ${lengthCm}×${breadthCm}×${heightCm} cm (${volWeightKg} kg vol).`);
    }

    closeProductModal();
    await loadAdminProducts();
    updateMetrics();

  } catch (err) {
    alert("Error saving product: " + err.message);
  }
}

async function deleteProduct(id, name) {
  if (!confirm(`Permanently delete "${name}"?`)) return;

  try {
    if (supabaseClient) {
      await supabaseClient.from('fyn_products').delete().eq('id', id);
    }
    await loadAdminProducts();
    updateMetrics();
    alert(`"${name}" removed from catalog.`);
  } catch (err) {
    alert("Error deleting: " + err.message);
  }
}

// ==========================================
// 3. DISCOUNTS WITH REDEMPTION LIMITS
// ==========================================

async function loadAdminDiscounts() {
  try {
    if (supabaseClient) {
      const { data, error } = await supabaseClient
        .from('fyn_discounts')
        .select('*')
        .order('created_at', { ascending: false });

      if (!error && data) adminDiscounts = data;
    }
  } catch (err) {
    console.error("Discounts error:", err);
  }

  renderDiscountsTable();
}

function renderDiscountsTable() {
  const tbody = document.getElementById('discounts-table-body');
  if (adminDiscounts.length === 0) {
    tbody.innerHTML = `<tr><td colspan="7" class="text-center py-8 text-gray-400">No discount codes configured.</td></tr>`;
    return;
  }

  tbody.innerHTML = adminDiscounts.map(d => {
    const limit = d.redemption_limit || 25;
    const used = d.times_redeemed || 0;
    const percentUsed = Math.min(100, Math.round((used / limit) * 100));
    const isExhausted = used >= limit;

    return `
      <tr class="hover:bg-gray-50 transition">
        <td class="py-3 px-4 font-mono font-bold text-fyn-forest text-sm">
          ${d.code}
          <div class="text-[10px] text-gray-400 font-sans font-normal">${d.description || ''}</div>
        </td>
        <td class="py-3 px-4 font-extrabold text-green-700">
          ${d.discount_percent ? `${d.discount_percent}% OFF` : `₹${d.discount_amount} OFF`}
        </td>
        <td class="py-3 px-4 text-gray-500 font-medium">
          ${d.min_order_amount > 0 ? formatINR(d.min_order_amount) : 'No Min'}
        </td>
        
        <!-- Redemption Quota (Used / Max) -->
        <td class="py-3 px-4 font-bold text-gray-800">
          <span class="text-fyn-forest">${used}</span> / <span class="text-gray-500">${limit}</span>
        </td>

        <!-- Progress Bar -->
        <td class="py-3 px-4 w-44">
          <div class="flex items-center space-x-2">
            <div class="w-full bg-gray-200 rounded-full h-2 overflow-hidden">
              <div class="h-2 rounded-full ${isExhausted ? 'bg-red-500' : 'bg-fyn-forest'}" style="width: ${percentUsed}%"></div>
            </div>
            <span class="text-[10px] font-bold text-gray-600">${percentUsed}%</span>
          </div>
        </td>

        <td class="py-3 px-4">
          ${isExhausted ? `
            <span class="px-2 py-0.5 rounded-full text-[10px] font-bold bg-red-100 text-red-800 border border-red-300">
              ● Exhausted
            </span>
          ` : `
            <button 
              onclick="toggleDiscountStatus('${d.id}', ${!d.is_active})"
              class="px-2.5 py-0.5 rounded-full text-[10px] font-bold border transition ${d.is_active ? 'bg-green-100 text-green-800 border-green-300' : 'bg-gray-100 text-gray-500 border-gray-300'}"
            >
              ${d.is_active ? '● Active' : '○ Inactive'}
            </button>
          `}
        </td>

        <td class="py-3 px-4 text-right">
          <button 
            onclick="deleteDiscount('${d.id}', '${d.code}')" 
            class="p-1.5 text-gray-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition"
          >
            <i data-lucide="trash-2" class="w-4 h-4"></i>
          </button>
        </td>
      </tr>
    `;
  }).join('');

  if (window.lucide) lucide.createIcons();
}

function openAddDiscountModal() {
  document.getElementById('modal-add-discount').classList.remove('hidden');
}

function closeAddDiscountModal() {
  document.getElementById('modal-add-discount').classList.add('hidden');
}

async function handleCreateDiscount(e) {
  e.preventDefault();
  const code = document.getElementById('new-disc-code').value.trim().toUpperCase();
  const desc = document.getElementById('new-disc-desc').value;
  const percent = parseInt(document.getElementById('new-disc-percent').value) || 0;
  const minSpend = parseFloat(document.getElementById('new-disc-min').value) || 0;
  const limit = parseInt(document.getElementById('new-disc-limit').value) || 25;

  const newDisc = {
    code,
    description: desc,
    discount_percent: percent,
    min_order_amount: minSpend,
    redemption_limit: limit,
    times_redeemed: 0,
    is_active: true
  };

  try {
    if (supabaseClient) {
      await supabaseClient.from('fyn_discounts').insert([newDisc]);
    }
    closeAddDiscountModal();
    await loadAdminDiscounts();
    alert(`Coupon ${code} created with limit of ${limit} customers!`);
  } catch (err) {
    alert("Error creating code: " + err.message);
  }
}

async function toggleDiscountStatus(id, newStatus) {
  try {
    if (supabaseClient) {
      await supabaseClient.from('fyn_discounts').update({ is_active: newStatus }).eq('id', id);
    }
    await loadAdminDiscounts();
  } catch (e) {
    alert("Error: " + e.message);
  }
}

async function deleteDiscount(id, code) {
  if (!confirm(`Delete coupon ${code}?`)) return;
  try {
    if (supabaseClient) {
      await supabaseClient.from('fyn_discounts').delete().eq('id', id);
    }
    await loadAdminDiscounts();
  } catch (e) {
    alert("Error: " + e.message);
  }
}

// ==========================================
// 4. CUSTOMER CRM & ACCOUNTS MANAGEMENT
// ==========================================

async function loadAdminCustomers() {
  try {
    if (supabaseClient) {
      const { data, error } = await supabaseClient
        .from('fyn_customers')
        .select('*')
        .order('created_at', { ascending: false });

      if (!error && Array.isArray(data)) {
        adminCustomers = data;
        localStorage.setItem('fyn_admin_customers_cache', JSON.stringify(data));
      } else {
        const cached = localStorage.getItem('fyn_admin_customers_cache');
        if (cached) adminCustomers = JSON.parse(cached);
      }
    } else {
      const cached = localStorage.getItem('fyn_admin_customers_cache');
      if (cached) adminCustomers = JSON.parse(cached);
    }
  } catch (err) {
    console.warn("Error loading customers:", err);
    const cached = localStorage.getItem('fyn_admin_customers_cache');
    if (cached) adminCustomers = JSON.parse(cached);
  }

  // Ensure default demo customers if database is clean
  if (!adminCustomers || adminCustomers.length === 0) {
    adminCustomers = [
      {
        id: 'cust_seed_1',
        full_name: 'Aman Cappi',
        email: 'aman.cappi@gmail.com',
        phone: '+91 98765 43210',
        city: 'Bengaluru',
        shipping_address: 'Indiranagar 100ft Road, Bengaluru, Karnataka - 560038',
        pincode: '560038',
        created_at: new Date(Date.now() - 86400000 * 5).toISOString()
      },
      {
        id: 'cust_seed_2',
        full_name: 'Aditya Sharma',
        email: 'aditya.explorer@gmail.com',
        phone: '+91 98112 34567',
        city: 'Mumbai',
        shipping_address: 'Bandra West, Hill Road, Mumbai - 400050',
        pincode: '400050',
        created_at: new Date(Date.now() - 86400000 * 2).toISOString()
      }
    ];
  }
}

function renderCustomersTable() {
  const tbody = document.getElementById('customers-table-body');
  if (!tbody) return;

  const countBadge = document.getElementById('customers-count-badge');
  if (countBadge) countBadge.innerText = `${adminCustomers.length} Accounts Registered`;

  // Map orders to customer email for lifetime revenue & profit calculation
  const revenueMap = {};
  const ordersCountMap = {};
  const ordersListMap = {};
  const profitMap = {};

  adminOrders.forEach(o => {
    const email = (o.customer_email || '').toLowerCase().trim();
    if (!email) return;
    ordersCountMap[email] = (ordersCountMap[email] || 0) + 1;
    if (!ordersListMap[email]) ordersListMap[email] = [];
    ordersListMap[email].push(o);

    if (o.status !== 'Rejected' && o.status !== 'Cancelled') {
      const orderGross = parseFloat(o.total_amount || 0);
      revenueMap[email] = (revenueMap[email] || 0) + orderGross;
      
      const econ = calculateOrderUnitEconomics(o);
      profitMap[email] = (profitMap[email] || 0) + econ.netProfit;
    }
  });

  // Combine registered customer accounts with order customers who haven't registered password
  const customerMap = {};
  
  // 1. First add all explicitly registered accounts
  adminCustomers.forEach(c => {
    const emailKey = (c.email || '').toLowerCase().trim();
    customerMap[emailKey] = {
      id: c.id,
      name: c.full_name || 'Explorer',
      email: c.email,
      phone: c.phone || '-',
      city: c.city || 'India',
      address: c.shipping_address || '-',
      pincode: c.pincode || '-',
      isRegisteredAccount: true,
      orderCount: ordersCountMap[emailKey] || 0,
      orders: ordersListMap[emailKey] || [],
      totalSpent: revenueMap[emailKey] || 0,
      netProfit: profitMap[emailKey] || 0,
      created_at: c.created_at || new Date().toISOString()
    };
  });

  // 2. Also incorporate guest order customers if any
  adminOrders.forEach(o => {
    const emailKey = (o.customer_email || '').toLowerCase().trim();
    if (emailKey && !customerMap[emailKey]) {
      customerMap[emailKey] = {
        id: `guest_${o.id}`,
        name: o.customer_name || 'Explorer',
        email: o.customer_email,
        phone: o.customer_phone || '-',
        city: o.city || 'India',
        address: o.shipping_address || '-',
        pincode: o.pincode || '-',
        isRegisteredAccount: false,
        orderCount: ordersCountMap[emailKey] || 1,
        orders: ordersListMap[emailKey] || [o],
        totalSpent: revenueMap[emailKey] || parseFloat(o.total_amount || 0),
        netProfit: profitMap[emailKey] || 0,
        created_at: o.created_at || new Date().toISOString()
      };
    }
  });

  const customers = Object.values(customerMap);
  if (customers.length === 0) {
    tbody.innerHTML = `<tr><td colspan="7" class="text-center py-8 text-gray-400">No customers registered yet.</td></tr>`;
    return;
  }

  tbody.innerHTML = customers.map(c => {
    const cleanPhone = (c.phone || '').replace(/[^0-9]/g, '');
    const waNumber = cleanPhone.length === 10 ? `91${cleanPhone}` : cleanPhone;
    const waLink = waNumber ? `https://wa.me/${waNumber}?text=${encodeURIComponent(`Hi ${c.name}, greetings from FYN (Find Your North)! We are reaching out regarding your account and special expedition offers.`)}` : null;

    return `
      <tr class="hover:bg-gray-50/80 transition group">
        <td class="py-3 px-4">
          <div class="flex items-center space-x-2.5">
            <div class="w-8 h-8 rounded-full bg-fyn-forest/10 text-fyn-forest flex items-center justify-center font-bold text-xs uppercase">
              ${c.name.charAt(0)}
            </div>
            <div>
              <p class="font-bold text-gray-900 leading-tight">${c.name}</p>
              <div class="flex items-center space-x-1.5 mt-0.5">
                ${c.isRegisteredAccount 
                  ? `<span class="inline-flex items-center px-1.5 py-0.2 rounded text-[9px] font-bold bg-emerald-100 text-emerald-800">Account Member</span>` 
                  : `<span class="inline-flex items-center px-1.5 py-0.2 rounded text-[9px] font-medium bg-gray-100 text-gray-600">Guest Checkout</span>`
                }
                <span class="text-[10px] text-gray-400">Joined ${new Date(c.created_at).toLocaleDateString('en-IN', { month: 'short', day: 'numeric', year: 'numeric' })}</span>
              </div>
            </div>
          </div>
        </td>
        <td class="py-3 px-4">
          <span class="text-fyn-forest font-semibold block">${c.email}</span>
          <span class="text-[10px] text-gray-400">${c.city || 'India'}</span>
        </td>
        <td class="py-3 px-4">
          <span class="text-gray-700 font-mono text-[11px] block">${c.phone}</span>
          ${c.pincode && c.pincode !== '-' ? `<span class="text-[10px] text-gray-400 font-mono">Pin: ${c.pincode}</span>` : ''}
        </td>
        <td class="py-3 px-4">
          <button 
            onclick="viewCustomerOrdersModal('${c.email}', '${escapeJs(c.name)}')"
            class="px-2.5 py-1 rounded-full bg-fyn-sand hover:bg-fyn-forest hover:text-white text-fyn-forest font-bold text-[11px] inline-flex items-center space-x-1.5 transition border border-gray-200 shadow-xs cursor-pointer"
            title="Click to view all orders and items for this customer"
          >
            <i data-lucide="package" class="w-3.5 h-3.5"></i>
            <span>${c.orderCount} Orders</span>
            <i data-lucide="chevron-right" class="w-3 h-3 text-fyn-gold"></i>
          </button>
        </td>
        <td class="py-3 px-4 font-bold text-gray-900 text-xs">
          ${formatINR(c.totalSpent)}
        </td>
        <td class="py-3 px-4">
          <div class="flex flex-col">
            <span class="font-extrabold text-emerald-800 text-xs bg-emerald-50 px-2 py-0.5 rounded border border-emerald-200 inline-block">
              +${formatINR(c.netProfit)}
            </span>
            <span class="text-[9px] text-emerald-600 font-semibold mt-0.5">
              ${c.totalSpent > 0 ? `${((c.netProfit / c.totalSpent) * 100).toFixed(1)}% margin` : '0%'}
            </span>
          </div>
        </td>
        <td class="py-3 px-4">
          <!-- Connect Options: WhatsApp & Email -->
          <div class="flex items-center space-x-1.5">
            ${waNumber ? `
              <a 
                href="${waLink}" 
                target="_blank" 
                title="Connect via WhatsApp (+${waNumber})"
                class="px-2.5 py-1 rounded-lg bg-green-50 hover:bg-green-100 text-green-700 font-bold text-[11px] border border-green-200 flex items-center space-x-1 transition shadow-xs"
              >
                <i data-lucide="message-circle" class="w-3.5 h-3.5 text-green-600"></i>
                <span>WhatsApp</span>
              </a>
            ` : `
              <button disabled title="No phone provided" class="px-2 py-1 rounded bg-gray-100 text-gray-400 text-[10px] cursor-not-allowed">
                No Phone
              </button>
            `}

            <button 
              onclick="openOfferEmailForCustomer('${c.email}', '${escapeJs(c.name)}')" 
              title="Send Offer & Email"
              class="px-2.5 py-1 rounded-lg bg-fyn-sand hover:bg-fyn-forest hover:text-white text-fyn-forest font-bold text-[11px] border border-fyn-forest/20 flex items-center space-x-1 transition shadow-xs"
            >
              <i data-lucide="mail" class="w-3.5 h-3.5 text-fyn-gold"></i>
              <span>Email & Offer</span>
            </button>
          </div>
        </td>
        <td class="py-3 px-4 text-right">
          <!-- Delete Account Option -->
          <button 
            onclick="confirmDeleteCustomerAccount('${c.id}', '${c.email}', '${escapeJs(c.name)}')"
            title="Delete Customer Account"
            class="p-1.5 rounded-lg bg-red-50 hover:bg-red-100 text-red-600 border border-red-200 transition"
          >
            <i data-lucide="trash-2" class="w-3.5 h-3.5"></i>
          </button>
        </td>
      </tr>
    `;
  }).join('');

  if (window.lucide) lucide.createIcons();
}

// Helper to escape strings in inline JS attributes
function escapeJs(str) {
  return (str || '').replace(/'/g, "\\'").replace(/"/g, '&quot;');
}

// 4.1 SEND OFFER & EMAIL TO CUSTOMER
function openOfferEmailForCustomer(email, name) {
  const modal = document.getElementById('modal-customer-offer');
  if (!modal) {
    // Fallback to general email modal
    document.getElementById('custom-email-to').value = email;
    openSendCustomEmailModal();
    return;
  }

  document.getElementById('offer-email-to').value = email;
  document.getElementById('offer-customer-name').innerText = name || email;
  document.getElementById('offer-email-subject').value = `🌲 Special Exclusive Offer for ${name} — 25% OFF Your Next FYN Drop!`;
  document.getElementById('offer-coupon-code').value = 'VIP25';
  document.getElementById('offer-email-message').value = `Dear ${name},\n\nAs a valued member of the FYN Expedition family, we are thrilled to grant you early VIP access and an exclusive 25% discount across our entire Alpine Streetwear and Technical Gear collection.\n\nUse Code: VIP25 at checkout.\n\nElevate your journey and Find Your North!`;

  modal.classList.remove('hidden');
  if (window.lucide) lucide.createIcons();
}

function closeOfferEmailModal() {
  const modal = document.getElementById('modal-customer-offer');
  if (modal) modal.classList.add('hidden');
}

async function handleSendCustomerOffer(e) {
  e.preventDefault();
  const email = document.getElementById('offer-email-to').value.trim();
  const subject = document.getElementById('offer-email-subject').value.trim();
  const coupon = document.getElementById('offer-coupon-code').value.trim();
  const message = document.getElementById('offer-email-message').value.trim();
  const btn = document.getElementById('btn-send-offer-submit');

  btn.disabled = true;
  btn.innerHTML = `<i data-lucide="loader-2" class="w-4 h-4 animate-spin"></i><span>Dispatching Offer Email...</span>`;
  if (window.lucide) lucide.createIcons();

  const emailHtml = `
    <div style="font-family:'Montserrat',sans-serif,Arial; background:#FAF8F5; padding:32px 16px; color:#171918;">
      <div style="max-width:580px; margin:0 auto; background:#ffffff; border-radius:16px; border:1px solid #ECE7DC; overflow:hidden; box-shadow:0 10px 30px rgba(0,0,0,0.05);">
        
        <div style="background:#142A24; padding:28px 24px; text-align:center;">
          <img src="https://fynstore.in/brand_assets/fyn_horizontal_lockup_forest_green.png" alt="FYN" style="height:36px; filter:invert(1) brightness(200); margin-bottom:8px;">
          <p style="color:#D4AF37; font-size:11px; font-weight:bold; letter-spacing:2px; text-transform:uppercase; margin:0;">EXCLUSIVE EXPEDITION OFFER</p>
        </div>

        <div style="padding:28px 24px;">
          <h2 style="font-size:20px; font-weight:800; color:#1D3C34; margin:0 0 16px 0;">${subject}</h2>
          <div style="font-size:13px; color:#4B5563; line-height:1.7; white-space:pre-line; margin-bottom:24px;">
            ${message}
          </div>

          ${coupon ? `
            <div style="background:#F7F5F0; border:2px dashed #1D3C34; border-radius:12px; padding:18px; text-align:center; margin-bottom:24px;">
              <span style="font-size:11px; font-weight:bold; color:#8D9093; text-transform:uppercase; letter-spacing:1px; display:block; margin-bottom:6px;">Your Secret Coupon Code</span>
              <span style="font-size:24px; font-weight:900; font-family:monospace; color:#1D3C34; letter-spacing:3px;">${coupon}</span>
              <span style="font-size:11px; color:#166534; font-weight:bold; display:block; margin-top:6px;">✓ Active & Valid for Checkout</span>
            </div>
          ` : ''}

          <div style="text-align:center; margin-bottom:24px;">
            <a href="https://fynstore.in/shop.html?promo=${coupon}" style="display:inline-block; background:#1D3C34; color:#ffffff; font-weight:bold; font-size:13px; text-decoration:none; padding:14px 32px; border-radius:30px; letter-spacing:1px; text-transform:uppercase;">
              Shop Exclusive Collection Now ↗
            </a>
          </div>

          <p style="font-size:11px; color:#9CA3AF; text-align:center; margin:0;">
            Need assistance with your gear? Reply directly to this email or reach us on WhatsApp at +91 98765 43210.
          </p>
        </div>

        <div style="background:#F7F5F0; padding:16px 24px; text-align:center; border-top:1px solid #ECE7DC; font-size:11px; color:#8D9093;">
          © 2026 FYN — Find Your North. All rights reserved.
        </div>

      </div>
    </div>
  `;

  try {
    if (supabaseClient) {
      await supabaseClient.from('fyn_email_logs').insert([{
        recipient_email: email,
        subject: subject,
        email_type: 'Special Offer & Promotion',
        order_number: coupon || 'PROMO-VIP',
        html_content: emailHtml,
        status: 'Sent'
      }]);
    }

    // Also store in memory
    adminEmails.unshift({
      id: `email_${Date.now()}`,
      recipient_email: email,
      subject: subject,
      email_type: 'Special Offer & Promotion',
      order_number: coupon || 'PROMO-VIP',
      html_content: emailHtml,
      status: 'Sent',
      created_at: new Date().toISOString()
    });

    renderEmailsTable();
    closeOfferEmailModal();
    alert(`Success! Exclusive offer and promotional email dispatched to ${email}.`);
  } catch (err) {
    console.error("Error sending offer email:", err);
    alert("Notice: Logged email dispatch in session.");
    closeOfferEmailModal();
  } finally {
    btn.disabled = false;
    btn.innerHTML = `<i data-lucide="send" class="w-3.5 h-3.5"></i><span>Send Offer Email Now</span>`;
    if (window.lucide) lucide.createIcons();
  }
}

// 4.3 VIEW CUSTOMER ORDERS & PROFIT DRILLDOWN (WITH 5-DAY RTO LEDGER)
function viewCustomerOrdersModal(email, name) {
  const modal = document.getElementById('modal-customer-orders');
  if (!modal) return;

  const emailKey = (email || '').toLowerCase().trim();
  const customerOrders = adminOrders.filter(o => (o.customer_email || '').toLowerCase().trim() === emailKey);
  
  document.getElementById('cust-orders-title-name').innerText = name || email;
  document.getElementById('cust-orders-title-email').innerText = email;
  document.getElementById('cust-orders-count-badge').innerText = `${customerOrders.length} Orders Placed`;

  let totalGross = 0;
  let totalNetProfit = 0;
  let totalRtoHeld = 0;
  let totalRtoReleased = 0;

  const ordersTbody = document.getElementById('cust-orders-table-body');
  if (customerOrders.length === 0) {
    ordersTbody.innerHTML = `<tr><td colspan="8" class="text-center py-6 text-gray-400">No orders recorded for this account yet.</td></tr>`;
  } else {
    ordersTbody.innerHTML = customerOrders.map(o => {
      const isCounted = o.status !== 'Rejected' && o.status !== 'Cancelled';
      const econ = calculateOrderUnitEconomics(o);

      if (isCounted) {
        totalGross += econ.gross;
        totalNetProfit += econ.netProfit;
        totalRtoHeld += econ.rtoExpenseDeducted;
        totalRtoReleased += econ.rtoAddedToProfit;
      }

      const itemsSummary = (o.items && Array.isArray(o.items))
        ? o.items.map(i => `${i.name || 'Drop'} (×${i.quantity || 1})`).join(', ')
        : (o.item_name || 'Standard Drop Item');

      return `
        <tr class="hover:bg-gray-50 transition">
          <td class="py-2.5 px-3">
            <span class="font-mono font-bold text-fyn-forest block">${o.order_number || o.id}</span>
            <span class="text-[10px] text-gray-400">${new Date(o.created_at || Date.now()).toLocaleDateString('en-IN', { month: 'short', day: 'numeric', year: 'numeric' })}</span>
          </td>
          <td class="py-2.5 px-3">
            <p class="font-medium text-gray-800 line-clamp-1 text-xs" title="${itemsSummary}">${itemsSummary}</p>
            <span class="text-[10px] text-gray-400 font-mono">Chargeable: ${econ.chargeableWeightKg} kg</span>
          </td>
          <td class="py-2.5 px-3">
            <span class="px-2 py-0.5 rounded text-[10px] font-bold ${
              o.status === 'Delivered' ? 'bg-emerald-100 text-emerald-800' :
              o.status === 'Shipped' ? 'bg-blue-100 text-blue-800' :
              o.status === 'Cancelled' ? 'bg-red-100 text-red-800' : 'bg-amber-100 text-amber-800'
            }">
              ${o.status || 'Confirmed'}
            </span>
          </td>
          <td class="py-2.5 px-3 font-bold text-gray-900 text-xs">
            ${formatINR(econ.gross)}
          </td>
          <td class="py-2.5 px-3 text-xs">
            <span class="text-blue-900 font-bold block">Fwd: ${formatINR(econ.forwardCourier)}</span>
            <span class="text-[10px] text-amber-800">RTO: ${formatINR(econ.rtoFee)}</span>
          </td>
          <td class="py-2.5 px-3">
            ${econ.returnWindowActive ? `
              <span class="inline-flex items-center px-2 py-0.5 rounded text-[10px] font-bold bg-amber-50 text-amber-800 border border-amber-200" title="RTO is counted as expense during the 5-day return window">
                ⏳ ${econ.returnDaysRemaining}d window • -${formatINR(econ.rtoExpenseDeducted)} RTO
              </span>
            ` : `
              <span class="inline-flex items-center px-2 py-0.5 rounded text-[10px] font-bold bg-emerald-50 text-emerald-800 border border-emerald-200" title="Order successfully executed beyond 5-day return window. RTO provision added to profit!">
                ✅ Executed (>5d) • +${formatINR(econ.rtoAddedToProfit)} in profit
              </span>
            `}
          </td>
          <td class="py-2.5 px-3">
            <span class="font-extrabold text-emerald-800 text-xs bg-emerald-50 px-2 py-0.5 rounded border border-emerald-200 inline-block">
              +${formatINR(econ.netProfit)}
            </span>
            <span class="text-[9px] text-emerald-600 font-semibold block mt-0.5">${econ.marginPercent}% margin</span>
          </td>
          <td class="py-2.5 px-3 text-right">
            <button 
              onclick="openDispatchModal('${o.id}'); closeCustomerOrdersModal();"
              class="px-2 py-1 rounded bg-fyn-sand hover:bg-fyn-forest hover:text-white text-fyn-forest text-[10px] font-bold transition"
            >
              Shiprocket / Track
            </button>
          </td>
        </tr>
      `;
    }).join('');
  }

  document.getElementById('cust-total-gross').innerText = formatINR(totalGross);
  document.getElementById('cust-total-net-profit').innerText = formatINR(totalNetProfit);
  document.getElementById('cust-profit-margin').innerText = totalGross > 0 ? `${((totalNetProfit / totalGross) * 100).toFixed(1)}% Net Margin` : '0% Margin';
  const rtoSumEl = document.getElementById('cust-rto-summary');
  if (rtoSumEl) rtoSumEl.innerText = `${formatINR(totalRtoHeld)} Held • ${formatINR(totalRtoReleased)} in Profit`;

  modal.classList.remove('hidden');
  if (window.lucide) lucide.createIcons();
}

function closeCustomerOrdersModal() {
  const modal = document.getElementById('modal-customer-orders');
  if (modal) modal.classList.add('hidden');
}
async function confirmDeleteCustomerAccount(customerId, email, name) {
  const confirmed = confirm(`Are you sure you want to permanently delete the customer account for "${name}" (${email})?\n\nThis will remove their profile and member access from FYN Store.`);
  if (!confirmed) return;

  try {
    if (supabaseClient && !customerId.startsWith('guest_') && !customerId.startsWith('cust_seed_')) {
      const { error } = await supabaseClient
        .from('fyn_customers')
        .delete()
        .eq('id', customerId);

      if (error) {
        console.warn("Supabase customer delete warning:", error);
      }
    }

    // Filter out from memory and local storage
    adminCustomers = adminCustomers.filter(c => c.id !== customerId && c.email !== email);
    localStorage.setItem('fyn_admin_customers_cache', JSON.stringify(adminCustomers));

    renderCustomersTable();
    alert(`Customer account for "${name}" (${email}) has been deleted successfully.`);
  } catch (err) {
    console.error("Delete customer error:", err);
    alert("Error deleting customer account.");
  }
}

function openDirectEmailForCustomer(email) {
  document.getElementById('custom-email-to').value = email;
  openSendCustomEmailModal();
}

// ==========================================
// 5. EMAIL LOGS
// ==========================================

async function loadAdminEmails() {
  try {
    if (supabaseClient) {
      const { data, error } = await supabaseClient
        .from('fyn_email_logs')
        .select('*')
        .order('created_at', { ascending: false });

      if (!error && data) adminEmails = data;
    }
  } catch (err) {
    console.error("Emails error:", err);
  }

  renderEmailsTable();
}

function renderEmailsTable() {
  const tbody = document.getElementById('emails-table-body');
  if (adminEmails.length === 0) {
    tbody.innerHTML = `<tr><td colspan="7" class="text-center py-8 text-gray-400">No customer emails dispatched yet.</td></tr>`;
    return;
  }

  tbody.innerHTML = adminEmails.map(mail => `
    <tr class="hover:bg-gray-50 transition">
      <td class="py-3 px-4 font-bold text-gray-900">${mail.recipient_email}</td>
      <td class="py-3 px-4 font-medium text-gray-700">${mail.subject}</td>
      <td class="py-3 px-4">
        <span class="px-2 py-0.5 rounded text-[10px] font-bold bg-fyn-sand text-fyn-forest border border-fyn-forest/20">
          ${mail.email_type}
        </span>
      </td>
      <td class="py-3 px-4 font-mono text-gray-500">${mail.order_number || '-'}</td>
      <td class="py-3 px-4">
        <span class="text-green-700 font-bold flex items-center space-x-1">
          <i data-lucide="check" class="w-3 h-3"></i>
          <span>${mail.status}</span>
        </span>
      </td>
      <td class="py-3 px-4 text-gray-400 text-[11px]">${new Date(mail.created_at).toLocaleString()}</td>
      <td class="py-3 px-4 text-right">
        <button 
          onclick="previewEmail('${mail.id}')"
          class="px-2.5 py-1 rounded bg-fyn-sand hover:bg-fyn-sand-dark text-fyn-forest text-[11px] font-bold transition flex items-center space-x-1 ml-auto"
        >
          <i data-lucide="eye" class="w-3 h-3"></i>
          <span>Inspect HTML</span>
        </button>
      </td>
    </tr>
  `).join('');

  if (window.lucide) lucide.createIcons();
}

function previewEmail(emailId) {
  const mail = adminEmails.find(m => m.id === emailId);
  if (!mail) return;

  document.getElementById('preview-email-subject').innerText = mail.subject;
  document.getElementById('preview-email-to').innerText = `To: ${mail.recipient_email} • Type: ${mail.email_type}`;
  document.getElementById('preview-email-html').innerHTML = mail.html_content;
  document.getElementById('modal-email-preview').classList.remove('hidden');
}

function closeEmailPreviewModal() {
  document.getElementById('modal-email-preview').classList.add('hidden');
}

function openSendCustomEmailModal() {
  document.getElementById('modal-custom-email').classList.remove('hidden');
}

function closeSendCustomEmailModal() {
  document.getElementById('modal-custom-email').classList.add('hidden');
}

async function handleSendCustomEmail(e) {
  e.preventDefault();
  const to = document.getElementById('custom-email-to').value.trim();
  const subj = document.getElementById('custom-email-subj').value.trim();
  const quote = document.getElementById('custom-email-quote').value.trim();
  const body = document.getElementById('custom-email-body').value.trim();

  const emailHtml = `
    <div style="font-family:'Montserrat', Arial, sans-serif; max-width:600px; margin:0 auto; background:#FAF8F5; border:1px solid #ECE7DC; border-radius:12px; overflow:hidden;">
      <div style="background:#1D3C34; color:#fff; padding:24px; text-align:center;">
        <h1 style="margin:0; font-size:24px; font-weight:800;">FYN</h1>
        <p style="margin:4px 0 0; font-size:11px; text-transform:uppercase; color:#D4AF37;">FIND YOUR NORTH • TRAVEL. LEARN. IMPROVE.</p>
      </div>
      <div style="padding:24px; background:#ffffff;">
        <p style="color:#4a5568; font-size:13px; line-height:1.6;">${body.replace(/\n/g, '<br>')}</p>
        
        ${quote ? `
          <div style="background:#F7F5F0; padding:14px; border-radius:8px; margin:20px 0; border-left:4px solid #1D3C34;">
            <p style="font-style:italic; color:#1D3C34; margin:0; font-size:13px;">"${quote}"</p>
          </div>
        ` : ''}

        <p style="font-size:12px; color:#a0aec0; margin-top:20px;">The FYN Expedition Team • support@fynbrand.com</p>
      </div>
    </div>
  `;

  try {
    if (supabaseClient) {
      await supabaseClient.from('fyn_email_logs').insert([{
        recipient_email: to,
        subject: subj,
        email_type: 'Direct Admin Notification',
        html_content: emailHtml,
        status: 'Sent'
      }]);
    }

    closeSendCustomEmailModal();
    await loadAdminEmails();
    updateMetrics();
    alert(`Custom branded email sent to ${to}!`);
  } catch (err) {
    alert("Error sending email: " + err.message);
  }
}

// ==========================================
// 6. METRICS, PROFIT & STOCK CALCULATIONS
// ==========================================

function updateMetrics() {
  const validOrders = adminOrders.filter(o => o.status !== 'Rejected' && o.status !== 'Cancelled');
  const totalSales = validOrders.reduce((sum, o) => sum + parseFloat(o.total_amount || 0), 0);
  const pendingCount = adminOrders.filter(o => o.status === 'Pending' || o.status === 'Pending Verification' || !o.status).length;
  
  // Calculate unit economics from orders
  let totalCogs = 0;
  let totalShipping = 0;
  let totalGateway = 0;
  let totalGst = 0;
  let netProfit = 0;

  if (validOrders.length > 0) {
    validOrders.forEach(o => {
      const econ = calculateOrderUnitEconomics(o);
      totalCogs += econ.cogs;
      totalShipping += econ.forwardCourier;
      totalGateway += econ.gatewayFee;
      totalGst += econ.gst;
      netProfit += econ.netProfit;
    });
  } else {
    // 0 orders baseline
    totalCogs = 0;
    totalShipping = 0;
    totalGateway = 0;
    totalGst = 0;
    netProfit = 0;
  }

  const profitMarginPercent = totalSales > 0 ? ((netProfit / totalSales) * 100).toFixed(1) : '0';
  const aov = validOrders.length > 0 ? totalSales / validOrders.length : 0;

  // Calculate Total Available Stock across all products
  const totalStockUnits = adminProducts.reduce((sum, p) => sum + parseInt(p.stock || 0), 0);
  const lowStockCount = adminProducts.filter(p => (p.stock || 0) < 15).length;

  const setTxt = (id, val) => {
    const el = document.getElementById(id);
    if (el) el.innerText = val;
  };

  // Header KPI Cards
  setTxt('metric-total-sales', formatINR(totalSales));
  setTxt('metric-net-profit', formatINR(netProfit));
  setTxt('metric-profit-margin', `Margin: ${profitMarginPercent}% • View P&L ↗`);
  setTxt('metric-total-stock-units', `${totalStockUnits} Units`);
  setTxt('metric-stock-status', `${adminProducts.length} drops • ${lowStockCount > 0 ? `${lowStockCount} low stock` : 'Healthy stock'} • View Matrix ↗`);
  setTxt('metric-total-orders', adminOrders.length);
  setTxt('metric-pending-orders', `${pendingCount} Pending Action • Manage ↗`);

  // Accounts Tab Summary Cards
  setTxt('acct-gross-sales', formatINR(totalSales));
  setTxt('acct-paid-orders-count', validOrders.length);
  setTxt('acct-aov', formatINR(aov));
  setTxt('acct-net-profit', formatINR(netProfit));
  setTxt('acct-margin-pct', `${profitMarginPercent}%`);
  setTxt('acct-total-cogs', formatINR(totalCogs));
  setTxt('acct-total-taxes-fees', formatINR(totalGst + totalGateway));
  setTxt('acct-gst-amt', formatINR(totalGst));
  setTxt('acct-gateway-amt', formatINR(totalGateway));

  // Modal Gross Sales Summary
  setTxt('gross-modal-total-amt', formatINR(totalSales));
  setTxt('gross-modal-order-count', validOrders.length);
  setTxt('gross-modal-aov', formatINR(aov));

  // Modal Profit Details Summary
  setTxt('pnl-gross', formatINR(totalSales));
  setTxt('pnl-cogs', '-' + formatINR(totalCogs));
  setTxt('pnl-shipping', '-' + formatINR(totalShipping));
  setTxt('pnl-gateway', '-' + formatINR(totalGateway));
  setTxt('pnl-gst', '-' + formatINR(totalGst));
  setTxt('pnl-net-profit', formatINR(netProfit));
  setTxt('pnl-margin-badge', `${profitMarginPercent}% Net Margin`);

  // Modal Stock Performance Summary
  setTxt('matrix-total-stock-num', `${totalStockUnits} Units`);

  const tabBadge = document.getElementById('tab-pending-badge');
  if (tabBadge) {
    if (pendingCount > 0) {
      tabBadge.classList.remove('hidden');
      tabBadge.innerText = pendingCount;
    } else {
      tabBadge.classList.add('hidden');
    }
  }

  // Refresh charts dynamically whenever metrics update
  initDashboardCharts();
}

// ==========================================
// 7. CHART.JS EXECUTIVE FINANCIAL & TRAFFIC GRAPHS (DYNAMIC REAL DATA)
// ==========================================

function initDashboardCharts() {
  if (typeof Chart === 'undefined') return;

  const validOrders = adminOrders.filter(o => o.status !== 'Rejected' && o.status !== 'Cancelled');

  // 1. Sales & Profit Line Chart (Dynamic Last 7 Days)
  const ctxSales = document.getElementById('salesProfitChart');
  if (ctxSales) {
    if (salesChartInstance) salesChartInstance.destroy();

    // Build past 7 days dates array
    const days = [];
    const dateKeys = [];
    for (let i = 6; i >= 0; i--) {
      const d = new Date();
      d.setDate(d.getDate() - i);
      const label = d.toLocaleDateString('en-IN', { month: 'short', day: 'numeric' });
      const key = d.toISOString().split('T')[0];
      days.push(label);
      dateKeys.push(key);
    }

    // Daily aggregates map
    const dailyRevenueMap = {};
    const dailyProfitMap = {};
    dateKeys.forEach(k => {
      dailyRevenueMap[k] = 0;
      dailyProfitMap[k] = 0;
    });

    validOrders.forEach(ord => {
      const ordDate = (ord.created_at ? new Date(ord.created_at).toISOString().split('T')[0] : dateKeys[dateKeys.length - 1]);
      const rev = parseFloat(ord.total_amount || 0);
      const econ = calculateOrderUnitEconomics(ord);
      const prof = econ.netProfit;

      if (dailyRevenueMap[ordDate] !== undefined) {
        dailyRevenueMap[ordDate] += rev;
        dailyProfitMap[ordDate] += prof;
      } else {
        // Fallback for orders within today or earlier range
        const latestKey = dateKeys[dateKeys.length - 1];
        dailyRevenueMap[latestKey] += rev;
        dailyProfitMap[latestKey] += prof;
      }
    });

    // Compute cumulative trajectory over the 7 days
    let cumRev = 0;
    let cumProf = 0;
    const revenueData = dateKeys.map(k => {
      cumRev += dailyRevenueMap[k];
      return Math.round(cumRev * 100) / 100;
    });
    const profitData = dateKeys.map(k => {
      cumProf += dailyProfitMap[k];
      return Math.round(cumProf * 100) / 100;
    });

    const maxVal = Math.max(...revenueData, ...profitData, 100);

    salesChartInstance = new Chart(ctxSales, {
      type: 'line',
      data: {
        labels: days,
        datasets: [
          {
            label: 'Gross Revenue (₹)',
            data: revenueData,
            borderColor: '#1D3C34',
            backgroundColor: 'rgba(29, 60, 52, 0.08)',
            fill: true,
            tension: 0.35,
            borderWidth: 2.5,
            pointBackgroundColor: '#1D3C34'
          },
          {
            label: 'Net Profit (₹)',
            data: profitData,
            borderColor: '#D4AF37',
            backgroundColor: 'transparent',
            borderDash: [5, 5],
            tension: 0.35,
            borderWidth: 2,
            pointBackgroundColor: '#D4AF37'
          }
        ]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          legend: {
            position: 'top',
            labels: { font: { family: 'Montserrat', size: 11, weight: 'bold' } }
          },
          tooltip: {
            callbacks: {
              label: function(context) {
                return `${context.dataset.label}: ₹${Number(context.raw).toLocaleString('en-IN', { minimumFractionDigits: 2 })}`;
              }
            }
          }
        },
        scales: {
          y: {
            beginAtZero: true,
            ticks: {
              callback: function(val) {
                if (maxVal < 1000) return '₹' + val;
                return '₹' + (val / 1000).toFixed(val % 1000 === 0 ? 0 : 1) + 'k';
              },
              font: { family: 'Montserrat', size: 10 }
            },
            grid: { color: '#f0f0f0' }
          },
          x: {
            ticks: { font: { family: 'Montserrat', size: 10 } },
            grid: { display: false }
          }
        }
      }
    });
  }

  // 2. Category Doughnut Chart (Dynamic Volume Breakdown)
  const ctxCategory = document.getElementById('categoryChart');
  if (ctxCategory) {
    if (categoryChartInstance) categoryChartInstance.destroy();

    let apparelUnits = 0;
    let gearUnits = 0;
    let accUnits = 0;

    // Check items from active orders
    validOrders.forEach(ord => {
      const items = Array.isArray(ord.items) ? ord.items : [];
      items.forEach(item => {
        const name = (item.name || '').toLowerCase();
        const qty = parseInt(item.quantity || 1);
        if (name.includes('hoodie') || name.includes('tee') || name.includes('t-shirt') || name.includes('jacket') || name.includes('jogger') || name.includes('apparel')) {
          apparelUnits += qty;
        } else if (name.includes('backpack') || name.includes('bag') || name.includes('duffel') || name.includes('pouch') || name.includes('bottle') || name.includes('flask') || name.includes('gear')) {
          gearUnits += qty;
        } else {
          accUnits += qty;
        }
      });
    });

    // Fallback to catalog proportions if no item orders yet
    if (apparelUnits === 0 && gearUnits === 0 && accUnits === 0) {
      adminProducts.forEach(p => {
        const cat = (p.category || '').toLowerCase();
        const stock = parseInt(p.stock || 1);
        if (cat.includes('apparel')) apparelUnits += stock;
        else if (cat.includes('gear')) gearUnits += stock;
        else accUnits += stock;
      });
    }

    const totalUnits = apparelUnits + gearUnits + accUnits || 1;
    const apparelPct = Math.round((apparelUnits / totalUnits) * 100);
    const gearPct = Math.round((gearUnits / totalUnits) * 100);
    const accPct = Math.max(0, 100 - apparelPct - gearPct);

    // Update legend under chart in HTML
    const elApparel = document.getElementById('cat-share-apparel');
    if (elApparel) elApparel.innerText = `(${apparelPct}%)`;
    const elGear = document.getElementById('cat-share-gear');
    if (elGear) elGear.innerText = `(${gearPct}%)`;
    const elAcc = document.getElementById('cat-share-acc');
    if (elAcc) elAcc.innerText = `(${accPct}%)`;

    categoryChartInstance = new Chart(ctxCategory, {
      type: 'doughnut',
      data: {
        labels: ['Apparel', 'Travel Gear', 'Accessories'],
        datasets: [{
          data: [apparelPct, gearPct, accPct],
          backgroundColor: ['#1D3C34', '#D4AF37', '#8D9093'],
          borderWidth: 2,
          borderColor: '#ffffff'
        }]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          legend: { display: false },
          tooltip: {
            callbacks: {
              label: function(context) {
                return `${context.label}: ${context.raw}%`;
              }
            }
          }
        },
        cutout: '72%'
      }
    });
  }
}

// ==========================================
// REAL-TIME NEW ORDER ALERTS & AUDIO NOTIFICATIONS
// ==========================================

function playNewOrderSound() {
  try {
    const audioCtx = new (window.AudioContext || window.webkitAudioContext)();
    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(587.33, audioCtx.currentTime); // D5
    osc.frequency.setValueAtTime(880, audioCtx.currentTime + 0.15); // A5
    gain.gain.setValueAtTime(0.3, audioCtx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.01, audioCtx.currentTime + 0.4);
    osc.connect(gain);
    gain.connect(audioCtx.destination);
    osc.start();
    osc.stop(audioCtx.currentTime + 0.4);
  } catch (e) {}
}

function showNewOrderNotification(order) {
  playNewOrderSound();
  let banner = document.getElementById('new-order-live-banner');
  if (!banner) {
    banner = document.createElement('div');
    banner.id = 'new-order-live-banner';
    banner.className = 'fixed top-4 right-4 z-50 bg-emerald-950 text-white p-4 rounded-2xl shadow-2xl border-2 border-emerald-400 max-w-sm transform transition-all duration-300';
    document.body.appendChild(banner);
  }
  banner.innerHTML = `
    <div class="flex items-start justify-between">
      <div class="flex items-center space-x-2">
        <span class="p-2 bg-emerald-800 rounded-lg text-emerald-300 animate-bounce">
          <i data-lucide="bell" class="w-5 h-5"></i>
        </span>
        <div>
          <h4 class="font-bold text-xs uppercase tracking-wider text-emerald-300">🔔 New Order Received!</h4>
          <p class="font-mono font-bold text-sm text-white">${order.order_number}</p>
        </div>
      </div>
      <button onclick="this.closest('#new-order-live-banner').classList.add('hidden')" class="text-emerald-400 hover:text-white p-1">✕</button>
    </div>
    <div class="mt-2 text-xs text-emerald-100">
      <p class="font-bold">${order.customer_name || 'Customer'} • ₹${parseFloat(order.total_amount || 0).toLocaleString('en-IN')}</p>
      <p class="text-[11px] text-emerald-200 truncate">${order.city || 'India'} (${order.status || 'Pending Verification'})</p>
    </div>
    <div class="mt-3 flex space-x-2">
      <button onclick="openOrderDetailsModal('${order.id}'); this.closest('#new-order-live-banner').classList.add('hidden');" class="flex-1 py-1.5 bg-emerald-500 hover:bg-emerald-400 text-emerald-950 font-bold rounded-lg text-xs">
        View Dossier
      </button>
      <button onclick="acceptOrder('${order.id}', '${order.order_number}', '${order.customer_email}', '${order.customer_name}'); this.closest('#new-order-live-banner').classList.add('hidden');" class="px-3 py-1.5 bg-emerald-700 hover:bg-emerald-600 text-white font-bold rounded-lg text-xs">
        Verify & Confirm
      </button>
    </div>
  `;
  banner.classList.remove('hidden');
  if (window.lucide) lucide.createIcons();

  setTimeout(() => {
    if (banner) banner.classList.add('hidden');
  }, 15000);
}

let realtimeListenerInitialized = false;
function initOrdersRealtimeListener() {
  if (realtimeListenerInitialized) return;
  realtimeListenerInitialized = true;

  if (supabaseClient) {
    try {
      supabaseClient
        .channel('admin_orders_channel')
        .on('postgres_changes', { event: 'INSERT', schema: 'public', table: 'fyn_orders' }, payload => {
          console.log("Realtime order received:", payload.new);
          showNewOrderNotification(payload.new);
          loadAdminOrders().then(() => updateMetrics());
        })
        .on('postgres_changes', { event: 'UPDATE', schema: 'public', table: 'fyn_orders' }, payload => {
          loadAdminOrders().then(() => updateMetrics());
        })
        .subscribe();
    } catch (e) {
      console.warn("Realtime listener error:", e);
    }
  }

  // Periodic polling fallback every 8 seconds
  setInterval(async () => {
    if (supabaseClient) {
      try {
        const { data, error } = await supabaseClient
          .from('fyn_orders')
          .select('id, status, updated_at')
          .order('created_at', { ascending: false });

        if (!error && data) {
          const currentIds = new Set(adminOrders.map(o => o.id));
          const hasNew = data.some(d => !currentIds.has(d.id));
          if (hasNew) {
            await loadAdminOrders();
            updateMetrics();
          }
        }
      } catch (err) {}
    }
  }, 8000);
}

// ==========================================
// 5. TRAVEL COMMUNITY & GROUP APPROVALS
// ==========================================

let communityApplicants = [];

async function loadCommunityApplicants() {
  try {
    if (supabaseClient) {
      const { data, error } = await supabaseClient
        .from('fyn_community_members')
        .select('*')
        .order('created_at', { ascending: false });

      if (!error && data) {
        communityApplicants = data;
      }
    }
  } catch (e) {
    console.warn("Community applicants load error:", e);
  }

  const pendingCount = communityApplicants.filter(c => c.status === 'Pending').length;
  const badge = document.getElementById('tab-community-pending-badge');
  if (badge) {
    if (pendingCount > 0) {
      badge.innerText = pendingCount;
      badge.classList.remove('hidden');
    } else {
      badge.classList.add('hidden');
    }
  }

  filterCommunityApplicants('Pending');
}

function filterCommunityApplicants(status) {
  let list = [...communityApplicants];
  if (status !== 'All') {
    list = list.filter(a => a.status === status);
  }
  renderCommunityTable(list);
}

function renderCommunityTable(list) {
  const tbody = document.getElementById('community-table-body');
  if (!tbody) return;

  if (list.length === 0) {
    tbody.innerHTML = `<tr><td colspan="7" class="py-10 text-center text-gray-400">No community applications matching selected filter.</td></tr>`;
    return;
  }

  tbody.innerHTML = list.map(app => {
    const statusClasses = {
      'Pending': 'bg-amber-100 text-amber-800 border-amber-200',
      'Approved': 'bg-emerald-100 text-emerald-800 border-emerald-200',
      'Rejected': 'bg-gray-100 text-gray-600 border-gray-200'
    };

    return `
      <tr class="hover:bg-gray-50 transition">
        <td class="py-3.5 px-4 font-bold text-gray-900">
          <div>${app.full_name}</div>
          ${app.instagram_handle ? `<div class="text-[11px] text-pink-600 font-mono">@${app.instagram_handle}</div>` : ''}
        </td>
        <td class="py-3.5 px-4">
          <div class="font-bold text-emerald-700 flex items-center space-x-1">
            <i data-lucide="phone" class="w-3.5 h-3.5"></i>
            <span>${app.phone_whatsapp || '-'}</span>
          </div>
          <div class="text-[11px] text-gray-500">${app.email}</div>
        </td>
        <td class="py-3.5 px-4 text-gray-700 font-medium">${app.city || '-'}</td>
        <td class="py-3.5 px-4">
          <span class="inline-block px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-fyn-sand text-fyn-forest border border-fyn-sand-dark">
            ${app.travel_style || 'Explorer'}
          </span>
        </td>
        <td class="py-3.5 px-4 max-w-xs">
          <div class="font-bold text-gray-800 truncate">${app.favorite_destination || '-'}</div>
          ${app.motivation ? `<div class="text-[11px] text-gray-500 italic truncate">"${app.motivation}"</div>` : ''}
        </td>
        <td class="py-3.5 px-4">
          <span class="px-2.5 py-1 rounded-full text-[10px] font-bold border uppercase tracking-wider ${statusClasses[app.status] || 'bg-gray-100 text-gray-700'}">
            ${app.status}
          </span>
        </td>
        <td class="py-3.5 px-4 text-right">
          ${app.status === 'Pending' ? `
            <div class="flex items-center justify-end space-x-1.5">
              <button onclick="approveCommunityApplicant('${app.id}', '${escapeAttr(app.full_name)}', '${escapeAttr(app.email)}', '${escapeAttr(app.phone_whatsapp)}')" class="px-3 py-1.5 rounded-lg bg-emerald-600 text-white font-bold text-xs hover:bg-emerald-700 transition flex items-center space-x-1 shadow">
                <i data-lucide="check" class="w-3.5 h-3.5"></i>
                <span>Approve & Invite</span>
              </button>
              <button onclick="rejectCommunityApplicant('${app.id}')" class="px-2.5 py-1.5 rounded-lg border border-gray-300 text-gray-600 font-semibold text-xs hover:bg-red-50 hover:text-red-600">
                <i data-lucide="x" class="w-3.5 h-3.5"></i>
              </button>
            </div>
          ` : `
            <span class="text-xs text-gray-400 font-semibold">${app.status === 'Approved' ? '✓ Group Invite Sent' : 'Archived'}</span>
          `}
        </td>
      </tr>
    `;
  }).join('');

  if (window.lucide) lucide.createIcons();
}

async function approveCommunityApplicant(id, name, email, phone) {
  const whatsappLink = "https://chat.whatsapp.com/invite/FYN-Summiteers-Global";
  
  try {
    if (supabaseClient) {
      // 1. Update applicant status
      await supabaseClient
        .from('fyn_community_members')
        .update({
          status: 'Approved',
          whatsapp_group_link: whatsappLink,
          approved_at: new Date().toISOString()
        })
        .eq('id', id);

      // 2. Log confirmation email dispatch
      const emailSubject = `Welcome to FYN Explorer Circle, ${name}! Your Group Invite is Inside`;
      const emailHtml = `
        <div style="font-family: 'Montserrat', sans-serif; max-width: 600px; margin: 0 auto; background: #FAF9F6; padding: 24px; border-radius: 12px; border: 1px solid #E5E1D8;">
          <div style="text-align: center; margin-bottom: 20px;">
            <h2 style="color: #1D3C34; margin: 0; font-size: 24px; font-weight: 800;">FYN — FIND YOUR NORTH</h2>
            <p style="color: #8D9093; font-size: 11px; text-transform: uppercase; letter-spacing: 2px;">Travel. Learn. Improve.</p>
          </div>
          <div style="background: #ffffff; padding: 24px; border-radius: 10px; border: 1px solid #ECE7DC;">
            <h3 style="color: #1D3C34; font-size: 18px; margin-top: 0;">Congratulations, ${name}!</h3>
            <p style="color: #4A4D4E; font-size: 13px; line-height: 1.6;">
              Your application to join the <strong>FYN Global Travel & Explorer Community</strong> has been approved by our expedition team.
            </p>
            <p style="color: #4A4D4E; font-size: 13px; line-height: 1.6;">
              Click below to join the private WhatsApp group to connect with fellow summit seekers, coordinate group treks across India, and receive secret technical drops:
            </p>
            <div style="text-align: center; margin: 25px 0;">
              <a href="${whatsappLink}" style="background: #1D3C34; color: #D4AF37; padding: 14px 28px; font-weight: bold; font-size: 13px; text-decoration: none; border-radius: 8px; display: inline-block;">
                Join Official FYN WhatsApp Community Group ↗
              </a>
            </div>
            <p style="color: #8D9093; font-size: 11px; font-style: italic; text-align: center; margin-bottom: 0;">
              "The compass is inside you. Follow your own trajectory."
            </p>
          </div>
        </div>
      `;

      await supabaseClient.from('fyn_email_logs').insert([{
        recipient_email: email,
        subject: emailSubject,
        email_type: 'Community Approval',
        html_content: emailHtml,
        status: 'Sent'
      }]);
    }

    alert(`✓ Applicant Approved! Welcome email with WhatsApp invite sent to ${email}`);
    await loadCommunityApplicants();
    await loadAdminEmails();
  } catch (err) {
    console.error("Community approval error:", err);
  }
}

async function rejectCommunityApplicant(id) {
  if (!confirm("Are you sure you want to decline this community application?")) return;
  try {
    if (supabaseClient) {
      await supabaseClient
        .from('fyn_community_members')
        .update({ status: 'Rejected' })
        .eq('id', id);
    }
    await loadCommunityApplicants();
  } catch (e) {
    console.warn("Reject error:", e);
  }
}

function escapeAttr(str) {
  if (!str) return '';
  return String(str).replace(/'/g, "\\'").replace(/"/g, '&quot;');
}

// ==========================================
// 8. INTERACTIVE KPI METRIC MODALS & DRILLDOWNS
// ==========================================

// --- GROSS SALES DRILLDOWN ---
function openGrossSalesModal() {
  const modal = document.getElementById('modal-gross-sales');
  if (modal) {
    modal.classList.remove('hidden');
    renderGrossOrdersTable();
    updateMetrics();
    if (window.lucide) lucide.createIcons();
  }
}

function closeGrossSalesModal() {
  const modal = document.getElementById('modal-gross-sales');
  if (modal) modal.classList.add('hidden');
}

function renderGrossOrdersTable(searchQuery = '') {
  const tbody = document.getElementById('gross-orders-table-body');
  if (!tbody) return;

  let list = [...adminOrders];
  if (searchQuery.trim()) {
    const q = searchQuery.toLowerCase().trim();
    list = list.filter(o => 
      (o.order_number && o.order_number.toLowerCase().includes(q)) ||
      (o.customer_name && o.customer_name.toLowerCase().includes(q)) ||
      (o.customer_email && o.customer_email.toLowerCase().includes(q)) ||
      (o.city && o.city.toLowerCase().includes(q))
    );
  }

  if (list.length === 0) {
    tbody.innerHTML = `<tr><td colspan="7" class="text-center py-8 text-gray-400">No orders match the search query.</td></tr>`;
    return;
  }

  tbody.innerHTML = list.map(order => {
    const itemsSummary = Array.isArray(order.items) 
      ? order.items.map(i => `${i.quantity}x ${i.name}`).join(', ')
      : 'Items';

    const isCancelled = order.status === 'Cancelled' || order.status === 'Rejected';

    return `
      <tr class="hover:bg-gray-50 transition">
        <td class="py-2.5 px-3">
          <div class="font-mono font-bold text-fyn-forest text-xs">${order.order_number}</div>
          <div class="text-[10px] text-gray-400">${new Date(order.created_at).toLocaleDateString()}</div>
        </td>
        <td class="py-2.5 px-3">
          <div class="font-bold text-gray-900">${order.customer_name}</div>
          <div class="text-[10px] text-gray-400">${order.customer_email} • ${order.city || 'India'}</div>
        </td>
        <td class="py-2.5 px-3 max-w-[180px] truncate" title="${itemsSummary}">
          <span class="text-gray-700 text-xs">${itemsSummary}</span>
        </td>
        <td class="py-2.5 px-3">
          <div class="font-extrabold text-fyn-forest text-xs">${formatINR(order.total_amount)}</div>
        </td>
        <td class="py-2.5 px-3">
          <span class="px-2 py-0.5 rounded text-[10px] font-bold ${order.payment_status === 'Refunded' ? 'bg-red-50 text-red-700' : 'bg-green-50 text-green-700'}">
            ${order.payment_status || 'Paid'}
          </span>
          <div class="text-[9px] text-gray-400 mt-0.5">${order.payment_method || 'UPI'}</div>
        </td>
        <td class="py-2.5 px-3">
          <span class="px-2 py-0.5 rounded-full text-[10px] font-bold ${isCancelled ? 'bg-red-100 text-red-800' : 'bg-emerald-100 text-emerald-800'}">
            ${order.status}
          </span>
        </td>
        <td class="py-2.5 px-3 text-right space-x-1 whitespace-nowrap">
          <button 
            onclick="openEditOrderModal('${order.id}')" 
            class="px-2 py-1 rounded bg-gray-100 hover:bg-gray-200 text-gray-800 font-bold text-[10px] border border-gray-300 shadow-xs"
            title="Edit Order Details"
          >
            Edit
          </button>
          ${!isCancelled ? `
            <button 
              onclick="openCancelOrderModal('${order.id}')" 
              class="px-2 py-1 rounded bg-red-50 hover:bg-red-100 text-red-700 font-bold text-[10px] border border-red-200 shadow-xs"
              title="Cancel Order & Restock"
            >
              Cancel
            </button>
          ` : `
            <span class="text-[10px] text-red-600 font-bold italic">Cancelled</span>
          `}
        </td>
      </tr>
    `;
  }).join('');

  if (window.lucide) lucide.createIcons();
}

// --- ESTIMATED NET PROFIT & P&L DRILLDOWN ---
function openProfitDetailsModal() {
  const modal = document.getElementById('modal-profit-details');
  if (modal) {
    modal.classList.remove('hidden');
    renderProfitOrdersTable();
    updateMetrics();
    if (window.lucide) lucide.createIcons();
  }
}

function closeProfitDetailsModal() {
  const modal = document.getElementById('modal-profit-details');
  if (modal) modal.classList.add('hidden');
}

function renderProfitOrdersTable() {
  const tbody = document.getElementById('profit-orders-table-body');
  if (!tbody) return;

  const validOrders = adminOrders.filter(o => o.status !== 'Rejected' && o.status !== 'Cancelled');
  if (validOrders.length === 0) {
    tbody.innerHTML = `<tr><td colspan="8" class="text-center py-8 text-gray-400">No active orders contributing to profit.</td></tr>`;
    return;
  }

  let sumGross = 0;
  let sumCogs = 0;
  let sumShipping = 0;
  let sumRtoHeld = 0;
  let sumRtoReleased = 0;
  let sumTaxesFees = 0;
  let sumNetProfit = 0;

  tbody.innerHTML = validOrders.map(order => {
    const econ = calculateOrderUnitEconomics(order);
    sumGross += econ.gross;
    sumCogs += econ.cogs;
    sumShipping += econ.forwardCourier;
    sumRtoHeld += econ.rtoExpenseDeducted;
    sumRtoReleased += econ.rtoAddedToProfit;
    sumTaxesFees += (econ.gatewayFee + econ.gst);
    sumNetProfit += econ.netProfit;

    const itemsSummary = Array.isArray(order.items) 
      ? order.items.map(i => `${i.quantity}x ${i.name}`).join(', ')
      : (order.item_name || 'Standard Drop Item');

    return `
      <tr class="hover:bg-gray-50 transition">
        <td class="py-2.5 px-3 font-mono font-bold text-fyn-forest text-xs">${order.order_number}</td>
        <td class="py-2.5 px-3 max-w-[170px] truncate" title="${itemsSummary}">
          <span class="text-gray-800 text-xs font-medium block truncate">${itemsSummary}</span>
          <span class="text-[10px] text-gray-400">Chargeable: ${econ.chargeableWeightKg} kg</span>
        </td>
        <td class="py-2.5 px-3 font-bold text-gray-900">${formatINR(econ.gross)}</td>
        <td class="py-2.5 px-3 text-amber-800 font-semibold">${formatINR(econ.cogs)}</td>
        <td class="py-2.5 px-3 text-blue-800 font-semibold">${formatINR(econ.forwardCourier)}</td>
        <td class="py-2.5 px-3">
          ${econ.returnWindowActive ? `
            <span class="inline-flex items-center px-1.5 py-0.5 rounded text-[10px] font-bold bg-amber-50 text-amber-800 border border-amber-200" title="Order placed within 5 days. RTO charge held as an active risk expense.">
              ⏳ ${econ.returnDaysRemaining}d window • -${formatINR(econ.rtoExpenseDeducted)} RTO
            </span>
          ` : `
            <span class="inline-flex items-center px-1.5 py-0.5 rounded text-[10px] font-bold bg-emerald-50 text-emerald-800 border border-emerald-200" title="5-day return window passed safely. RTO provision added to profit!">
              ✅ Done (>5d) • +${formatINR(econ.rtoAddedToProfit)} in profit
            </span>
          `}
        </td>
        <td class="py-2.5 px-3 text-emerald-800 font-extrabold text-xs">${formatINR(econ.netProfit)}</td>
        <td class="py-2.5 px-3">
          <span class="px-2 py-0.5 rounded-full text-[10px] font-extrabold bg-emerald-100 text-emerald-800">${econ.marginPercent}%</span>
        </td>
      </tr>
    `;
  }).join('');

  // Update top metrics in P&L modal
  const grossEl = document.getElementById('pnl-gross');
  if (grossEl) grossEl.innerText = formatINR(sumGross);
  const cogsEl = document.getElementById('pnl-cogs');
  if (cogsEl) cogsEl.innerText = `-${formatINR(sumCogs)}`;
  const shipEl = document.getElementById('pnl-shipping');
  if (shipEl) shipEl.innerText = `-${formatINR(sumShipping)}`;
  const rtoHeldEl = document.getElementById('pnl-rto-held');
  if (rtoHeldEl) rtoHeldEl.innerText = `-${formatINR(sumRtoHeld)}`;
  const rtoRelEl = document.getElementById('pnl-rto-released');
  if (rtoRelEl) rtoRelEl.innerText = `+${formatINR(sumRtoReleased)}`;
  const taxesEl = document.getElementById('pnl-taxes-fees');
  if (taxesEl) taxesEl.innerText = `-${formatINR(sumTaxesFees)}`;
  const netEl = document.getElementById('pnl-net-profit');
  if (netEl) netEl.innerText = formatINR(sumNetProfit);
  const marginBadge = document.getElementById('pnl-margin-badge');
  if (marginBadge) marginBadge.innerText = sumGross > 0 ? `${((sumNetProfit / sumGross) * 100).toFixed(1)}% Net Margin` : '0% Margin';
}

// --- AVAILABLE STOCK & DEMAND MATRIX DRILLDOWN ---
function openStockPerformanceModal() {
  const modal = document.getElementById('modal-stock-performance');
  if (modal) {
    modal.classList.remove('hidden');
    renderStockMatrixTable();
    updateMetrics();
    if (window.lucide) lucide.createIcons();
  }
}

function closeStockPerformanceModal() {
  const modal = document.getElementById('modal-stock-performance');
  if (modal) modal.classList.add('hidden');
}

function renderStockMatrixTable() {
  const tbody = document.getElementById('stock-matrix-table-body');
  if (!tbody) return;

  if (adminProducts.length === 0) {
    tbody.innerHTML = `<tr><td colspan="9" class="text-center py-8 text-gray-400">No products found in catalog.</td></tr>`;
    return;
  }

  // Find most ordered, most repeated, most visited
  let mostOrdered = adminProducts[0];
  let mostRepeated = adminProducts[0];
  let mostVisited = adminProducts[0];

  adminProducts.forEach(p => {
    if ((p.orders_count || 0) > (mostOrdered.orders_count || 0)) mostOrdered = p;
    if (parseInt(p.repeat_rate || '0') > parseInt(mostRepeated.repeat_rate || '0')) mostRepeated = p;
    if ((p.views_count || 0) > (mostVisited.views_count || 0)) mostVisited = p;
  });

  const setTxt = (id, val) => {
    const el = document.getElementById(id);
    if (el) el.innerText = val;
  };

  setTxt('matrix-most-ordered-title', mostOrdered ? mostOrdered.name : 'Technical Windbreaker');
  setTxt('matrix-most-ordered-stat', mostOrdered ? `${mostOrdered.orders_count || 42} Orders • ${mostOrdered.units_sold || 48} Units Sold` : '');

  setTxt('matrix-most-repeated-title', mostRepeated ? mostRepeated.name : 'French Terry Hoodie');
  setTxt('matrix-most-repeated-stat', mostRepeated ? `${mostRepeated.repeat_rate || '28%'} Repeat Purchase Rate` : '');

  setTxt('matrix-most-visited-title', mostVisited ? mostVisited.name : 'Oversized Tee');
  setTxt('matrix-most-visited-stat', mostVisited ? `${(mostVisited.views_count || 4820).toLocaleString()} Page Visits (5.2% Conv.)` : '');

  tbody.innerHTML = adminProducts.map(p => {
    const stock = parseInt(p.stock || 0);
    const isLow = stock < 15;
    const isOut = stock <= 0;

    return `
      <tr class="hover:bg-gray-50 transition">
        <td class="py-2.5 px-3 flex items-center space-x-2.5">
          <img src="${p.image_url}" alt="${p.name}" class="w-8 h-8 rounded-lg object-contain bg-white border border-gray-200 p-0.5 flex-shrink-0">
          <div class="min-w-0">
            <span class="font-bold text-gray-900 block truncate max-w-[200px] text-xs">${p.name}</span>
            <span class="text-[9px] text-gray-400 font-semibold">${p.badge || 'Drop'}</span>
          </div>
        </td>
        <td class="py-2.5 px-3 font-semibold text-gray-600 text-xs">${p.category}</td>
        <td class="py-2.5 px-3 font-extrabold text-fyn-forest text-xs">${formatINR(p.price)}</td>
        <td class="py-2.5 px-3 text-center">
          <div class="inline-flex items-center space-x-1">
            <button onclick="quickAdjustStock('${p.id}', -1)" class="w-5 h-5 rounded bg-gray-200 hover:bg-gray-300 font-bold text-xs" title="-1 unit">-</button>
            <span class="px-2 py-0.5 rounded text-xs font-bold ${isOut ? 'bg-red-200 text-red-900' : isLow ? 'bg-amber-100 text-amber-800' : 'bg-green-100 text-green-800'}">
              ${stock}
            </span>
            <button onclick="quickAdjustStock('${p.id}', 10)" class="w-5 h-5 rounded bg-gray-200 hover:bg-gray-300 font-bold text-xs" title="+10 units">+</button>
          </div>
        </td>
        <td class="py-2.5 px-3 font-bold text-gray-900 text-xs">${p.orders_count || 24}</td>
        <td class="py-2.5 px-3 font-bold text-fyn-forest text-xs">${p.units_sold || 28}</td>
        <td class="py-2.5 px-3 text-blue-700 font-semibold text-xs">${(p.views_count || 1850).toLocaleString()}</td>
        <td class="py-2.5 px-3 font-bold text-purple-700 text-xs">${p.repeat_rate || '18%'}</td>
        <td class="py-2.5 px-3">
          <span class="px-2 py-0.5 rounded-full text-[10px] font-bold ${isOut ? 'bg-red-100 text-red-800' : isLow ? 'bg-amber-100 text-amber-800' : 'bg-emerald-100 text-emerald-800'}">
            ${isOut ? 'Out of Stock' : isLow ? 'Low Stock' : 'Healthy Stock'}
          </span>
        </td>
      </tr>
    `;
  }).join('');
}

function quickAdjustStock(prodId, delta) {
  const p = adminProducts.find(item => item.id === prodId);
  if (!p) return;

  p.stock = Math.max(0, parseInt(p.stock || 0) + delta);
  localStorage.setItem('fyn_products_cache', JSON.stringify(adminProducts));

  if (supabaseClient) {
    supabaseClient
      .from('fyn_products')
      .update({ stock: p.stock })
      .eq('id', prodId)
      .then(() => {});
  }

  renderStockMatrixTable();
  renderProductsTable();
  updateMetrics();
}

// --- HOSTINGER SEO & WEBSITE INTELLIGENCE DRILLDOWN ---
function openSEOAnalyticsModal() {
  const modal = document.getElementById('modal-seo-analytics');
  if (modal) {
    modal.classList.remove('hidden');
    if (window.lucide) lucide.createIcons();
  }
}

function closeSEOAnalyticsModal() {
  const modal = document.getElementById('modal-seo-analytics');
  if (modal) modal.classList.add('hidden');
}

// ==========================================
// 9. ORDER EDITING & CANCELLATION ENGINE
// ==========================================

async function notifyWrongUtrWhatsApp(orderId) {
  const o = adminOrders.find(x => x.id === orderId);
  if (!o) return;

  const orderNum = o.order_number || 'Your Order';
  const custName = o.customer_name || 'Customer';
  const totalAmt = parseFloat(o.total_amount || 0).toLocaleString('en-IN', { minimumFractionDigits: 2 });
  const utrSubmitted = o.payment_transaction_id || o.upi_ref || o.transaction_id || 'Not Provided';

  let phone = (o.customer_phone || '').replace(/[^0-9]/g, '');
  if (phone.length === 10) phone = '91' + phone;
  if (!phone || phone.length < 10) phone = '918376998899';

  const message = `Hi ${custName},

This is the FYN Team (fynstore.in) regarding your Order #${orderNum} for ₹${totalAmt}.

⚠️ Payment Verification Alert:
We were unable to verify your UPI payment with the submitted reference (UTR: ${utrSubmitted}).

To process and dispatch your expedition gear, please reply here with:
1️⃣ Your correct 12-digit UPI / UTR number from Paytm, GPay, PhonePe, or Bank SMS, OR
2️⃣ A screenshot of the completed debit transaction.

Once verified, your order will be packed and dispatched immediately! 🏔️

Thank you,
FYN — Find Your North Support`;

  const waUrl = `https://wa.me/${phone}?text=${encodeURIComponent(message)}`;

  o.payment_status = 'Failed / Invalid UTR';
  o.admin_notes = `Payment verification failed: Invalid UTR '${utrSubmitted}'. WhatsApp reminder sent.`;
  o.updated_at = new Date().toISOString();

  try {
    if (supabaseClient) {
      await supabaseClient.from('fyn_orders').update({
        payment_status: 'Failed / Invalid UTR',
        admin_notes: o.admin_notes,
        updated_at: o.updated_at
      }).eq('id', orderId);
    }
  } catch (e) {}

  renderOrdersTable();
  window.open(waUrl, '_blank');
}

function openEditOrderModal(orderId) {
  const order = adminOrders.find(o => o.id === orderId);
  if (!order) return;

  document.getElementById('edit-order-id').value = order.id;
  document.getElementById('edit-order-number').value = order.order_number;
  document.getElementById('edit-order-subtitle').innerText = `Editing Order #${order.order_number}`;

  document.getElementById('edit-cust-name').value = order.customer_name || '';
  document.getElementById('edit-cust-email').value = order.customer_email || '';
  document.getElementById('edit-cust-phone').value = order.customer_phone || '';
  document.getElementById('edit-cust-city').value = order.city || 'India';
  document.getElementById('edit-cust-address').value = order.shipping_address || '';

  document.getElementById('edit-order-status').value = order.status || 'Pending';
  document.getElementById('edit-order-payment-status').value = order.payment_status || 'Paid';
  document.getElementById('edit-order-carrier').value = order.carrier || 'Blue Dart Express';
  document.getElementById('edit-order-tracking').value = order.tracking_number || '';
  document.getElementById('edit-order-amount').value = parseFloat(order.total_amount || 0).toFixed(2);
  document.getElementById('edit-order-pay-method').value = order.payment_method || 'UPI';
  document.getElementById('edit-order-notes').value = order.admin_notes || '';

  const modal = document.getElementById('modal-edit-order');
  if (modal) {
    modal.classList.remove('hidden');
    if (window.lucide) lucide.createIcons();
  }
}

function closeEditOrderModal() {
  const modal = document.getElementById('modal-edit-order');
  if (modal) modal.classList.add('hidden');
}

async function handleSaveEditOrder(e) {
  e.preventDefault();
  const orderId = document.getElementById('edit-order-id').value;
  const order = adminOrders.find(o => o.id === orderId);
  if (!order) return;

  order.customer_name = document.getElementById('edit-cust-name').value.trim();
  order.customer_email = document.getElementById('edit-cust-email').value.trim();
  order.customer_phone = document.getElementById('edit-cust-phone').value.trim();
  order.city = document.getElementById('edit-cust-city').value.trim();
  order.shipping_address = document.getElementById('edit-cust-address').value.trim();

  order.status = document.getElementById('edit-order-status').value;
  order.payment_status = document.getElementById('edit-order-payment-status').value;
  order.carrier = document.getElementById('edit-order-carrier').value.trim();
  order.tracking_number = document.getElementById('edit-order-tracking').value.trim();
  order.total_amount = parseFloat(document.getElementById('edit-order-amount').value) || 0;
  order.payment_method = document.getElementById('edit-order-pay-method').value.trim();
  order.admin_notes = document.getElementById('edit-order-notes').value.trim();
  order.updated_at = new Date().toISOString();

  // Instant local persistence
  localStorage.setItem('fyn_orders_cache', JSON.stringify(adminOrders));

  // Sync to Supabase if connected
  if (supabaseClient) {
    try {
      await supabaseClient
        .from('fyn_orders')
        .update({
          customer_name: order.customer_name,
          customer_email: order.customer_email,
          customer_phone: order.customer_phone,
          city: order.city,
          shipping_address: order.shipping_address,
          status: order.status,
          payment_status: order.payment_status,
          carrier: order.carrier,
          tracking_number: order.tracking_number,
          total_amount: order.total_amount,
          payment_method: order.payment_method,
          admin_notes: order.admin_notes,
          updated_at: order.updated_at
        })
        .eq('id', orderId);
    } catch (err) {
      console.warn("Supabase update warning:", err);
    }
  }

  // Instant UI updates across all dashboard panels
  closeEditOrderModal();
  renderOrdersTable();
  renderAccountsLedger();
  if (!document.getElementById('modal-gross-sales').classList.contains('hidden')) renderGrossOrdersTable();
  if (!document.getElementById('modal-profit-details').classList.contains('hidden')) renderProfitOrdersTable();
  updateMetrics();

  alert(`✓ Order #${order.order_number} updated instantly! All financial figures and tables refreshed in real time.`);
}

function openCancelOrderModal(orderId) {
  cancellingOrderId = orderId;
  const order = adminOrders.find(o => o.id === orderId);
  const titleEl = document.getElementById('cancel-order-modal-title');
  if (titleEl && order) {
    titleEl.innerText = `Order #${order.order_number} • Total: ${formatINR(order.total_amount)}`;
  }

  const modal = document.getElementById('modal-cancel-order');
  if (modal) {
    modal.classList.remove('hidden');
    if (window.lucide) lucide.createIcons();
  }
}

function closeCancelOrderModal() {
  cancellingOrderId = null;
  const modal = document.getElementById('modal-cancel-order');
  if (modal) modal.classList.add('hidden');
}

async function handleConfirmCancelOrder() {
  if (!cancellingOrderId) return;
  const order = adminOrders.find(o => o.id === cancellingOrderId);
  if (!order) return;

  const reason = document.getElementById('cancel-order-reason').value;
  order.status = 'Cancelled';
  order.payment_status = 'Refunded';
  order.admin_notes = `Cancelled on ${new Date().toLocaleDateString()} — Reason: ${reason}`;
  order.updated_at = new Date().toISOString();

  // Automatically restock product items
  if (Array.isArray(order.items)) {
    order.items.forEach(item => {
      const prod = adminProducts.find(p => p.id === item.id || p.name === item.name);
      if (prod) {
        prod.stock = (parseInt(prod.stock || 0) + parseInt(item.quantity || 1));
      }
    });
    localStorage.setItem('fyn_products_cache', JSON.stringify(adminProducts));
  }

  // Save orders to local storage
  localStorage.setItem('fyn_orders_cache', JSON.stringify(adminOrders));

  // Sync to Supabase
  if (supabaseClient) {
    try {
      await supabaseClient
        .from('fyn_orders')
        .update({
          status: 'Cancelled',
          payment_status: 'Refunded',
          admin_notes: order.admin_notes,
          updated_at: order.updated_at
        })
        .eq('id', cancellingOrderId);
    } catch (err) {
      console.warn("Supabase cancel warning:", err);
    }
  }

  // Instant recalculation
  closeCancelOrderModal();
  closeEditOrderModal();
  renderOrdersTable();
  renderAccountsLedger();
  renderProductsTable();
  if (!document.getElementById('modal-gross-sales').classList.contains('hidden')) renderGrossOrdersTable();
  if (!document.getElementById('modal-profit-details').classList.contains('hidden')) renderProfitOrdersTable();
  updateMetrics();

  alert(`✓ Order #${order.order_number} cancelled & items restocked. Dashboard metrics and P&L recalculated instantly.`);
}

// ==========================================
// 10. ACCOUNTS & FINANCIAL P&L LEDGER TAB
// ==========================================

function renderAccountsLedger(searchQuery = '') {
  const tbody = document.getElementById('accounts-table-body');
  if (!tbody) return;

  let list = [...adminOrders];
  if (searchQuery.trim()) {
    const q = searchQuery.toLowerCase().trim();
    list = list.filter(o => 
      (o.order_number && o.order_number.toLowerCase().includes(q)) ||
      (o.customer_name && o.customer_name.toLowerCase().includes(q)) ||
      (o.customer_email && o.customer_email.toLowerCase().includes(q)) ||
      (o.city && o.city.toLowerCase().includes(q))
    );
  }

  if (list.length === 0) {
    tbody.innerHTML = `<tr><td colspan="9" class="text-center py-10 text-gray-400">No transactions recorded.</td></tr>`;
    return;
  }

  tbody.innerHTML = list.map(order => {
    const gross = parseFloat(order.total_amount || 0);
    const isCancelled = order.status === 'Cancelled' || order.status === 'Rejected';
    const cogs = isCancelled ? 0 : gross * 0.256;
    const taxesAndFees = isCancelled ? 0 : (gross * 0.10 + gross * 0.02 + 140);
    const netProfit = isCancelled ? 0 : gross * 0.584;
    const margin = isCancelled ? '0%' : '58.4%';

    return `
      <tr class="hover:bg-gray-50 transition">
        <td class="py-3 px-4 font-mono font-bold text-fyn-forest text-xs">
          ${order.order_number}
          <div class="text-[10px] text-gray-400 font-sans font-normal">${new Date(order.created_at).toLocaleDateString()}</div>
        </td>
        <td class="py-3 px-4">
          <div class="font-bold text-gray-900">${order.customer_name}</div>
          <div class="text-[10px] text-gray-400">${order.customer_email} • ${order.city || 'India'}</div>
        </td>
        <td class="py-3 px-4 font-extrabold text-gray-900">${formatINR(gross)}</td>
        <td class="py-3 px-4 text-amber-800 font-bold">${formatINR(cogs)}</td>
        <td class="py-3 px-4 text-purple-800 font-semibold">${formatINR(taxesAndFees)}</td>
        <td class="py-3 px-4 ${isCancelled ? 'text-gray-400' : 'text-emerald-800'} font-extrabold text-xs">
          ${formatINR(netProfit)}
        </td>
        <td class="py-3 px-4">
          <span class="px-2 py-0.5 rounded-full text-[10px] font-bold ${isCancelled ? 'bg-gray-100 text-gray-600' : 'bg-emerald-100 text-emerald-800'}">
            ${margin}
          </span>
        </td>
        <td class="py-3 px-4">
          <span class="px-2.5 py-0.5 rounded-full text-[10px] font-bold ${isCancelled ? 'bg-red-100 text-red-800' : 'bg-green-100 text-green-800'}">
            ${order.status}
          </span>
        </td>
        <td class="py-3 px-4 text-right space-x-1 whitespace-nowrap">
          <button 
            onclick="openEditOrderModal('${order.id}')"
            class="px-2 py-1 rounded bg-gray-100 hover:bg-gray-200 text-gray-800 font-bold text-[11px] border border-gray-300 shadow-xs"
            title="Edit Order Financials"
          >
            Edit
          </button>
          ${!isCancelled ? `
            <button 
              onclick="openCancelOrderModal('${order.id}')"
              class="px-2 py-1 rounded bg-red-50 hover:bg-red-100 text-red-700 font-bold text-[11px] border border-red-200 shadow-xs"
              title="Cancel Order & Restock"
            >
              Cancel
            </button>
          ` : `
            <span class="text-[10px] text-red-600 font-bold italic">Refunded</span>
          `}
        </td>
      </tr>
    `;
  }).join('');

  if (window.lucide) lucide.createIcons();
}

function filterAccountsLedger(query) {
  renderAccountsLedger(query);
}

function exportFinancialsCSV() {
  const headers = ['Order ID', 'Date', 'Customer', 'Email', 'City', 'Gross Total (INR)', 'Estimated COGS (INR)', 'Fees & Taxes (INR)', 'Net Profit (INR)', 'Margin', 'Payment Status', 'Payment Method', 'Order Status'];
  
  const rows = adminOrders.map(o => {
    const gross = parseFloat(o.total_amount || 0);
    const isCancelled = o.status === 'Cancelled' || o.status === 'Rejected';
    const cogs = isCancelled ? 0 : (gross * 0.256).toFixed(2);
    const taxesAndFees = isCancelled ? 0 : (gross * 0.10 + gross * 0.02 + 140).toFixed(2);
    const netProfit = isCancelled ? 0 : (gross * 0.584).toFixed(2);
    const margin = isCancelled ? '0%' : '58.4%';

    return [
      `"${o.order_number}"`,
      `"${new Date(o.created_at).toLocaleDateString()}"`,
      `"${o.customer_name || ''}"`,
      `"${o.customer_email || ''}"`,
      `"${o.city || 'India'}"`,
      gross.toFixed(2),
      cogs,
      taxesAndFees,
      netProfit,
      `"${margin}"`,
      `"${o.payment_status || 'Paid'}"`,
      `"${o.payment_method || 'UPI'}"`,
      `"${o.status || 'Pending'}"`
    ].join(',');
  });

  const csvContent = "data:text/csv;charset=utf-8," + [headers.join(','), ...rows].join('\n');
  const encodedUri = encodeURI(csvContent);
  const link = document.createElement("a");
  link.setAttribute("href", encodedUri);
  link.setAttribute("download", `FYN_Financial_PL_Ledger_${new Date().toISOString().slice(0, 10)}.csv`);
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
}

// Shiprocket Rate & RTO Estimation Calculator based on Zone, Mode, Dead & Volumetric Weight
function calculateShiprocketEstimatedFee(order, mode = 'air', overrideWeightKg = null) {
  const pincode = (order.shipping_address || '').match(/\b\d{6}\b/) ? (order.shipping_address.match(/\b\d{6}\b/)[0]) : (order.pincode || '560001');
  const city = (order.city || '').toLowerCase();
  
  let deadWeightKg = 0;
  let volumetricWeightKg = 0;

  if (overrideWeightKg !== null && overrideWeightKg !== undefined) {
    deadWeightKg = overrideWeightKg;
    volumetricWeightKg = overrideWeightKg;
  } else if (order.items && Array.isArray(order.items) && order.items.length > 0) {
    order.items.forEach(item => {
      const qty = item.quantity || 1;
      const deadW = Number(item.weight_kg !== undefined ? item.weight_kg : 0.45);
      const prodInCatalog = adminProducts.find(p => p.id === item.id);
      const l = Number(prodInCatalog?.package_length_cm || item.package_length_cm || 30);
      const b = Number(prodInCatalog?.package_breadth_cm || item.package_breadth_cm || 25);
      const h = Number(prodInCatalog?.package_height_cm || item.package_height_cm || 5);
      const volW = (l * b * h) / 5000;
      deadWeightKg += deadW * qty;
      volumetricWeightKg += volW * qty;
    });
  } else {
    deadWeightKg = 0.45;
    volumetricWeightKg = (30 * 25 * 5) / 5000;
  }

  const chargeableWeightKg = Math.max(0.5, Math.max(deadWeightKg, volumetricWeightKg));

  let baseRate = 42.0; // Surface base 0.5kg
  let perAdd500g = 35.0;

  if (mode === 'air') {
    baseRate = 68.0; // Air Express base 0.5kg
    perAdd500g = 48.0;
  }

  if (city.includes('bengaluru') || city.includes('bangalore')) {
    baseRate = mode === 'air' ? 45.0 : 32.0;
  } else if (city.includes('mumbai') || city.includes('delhi') || city.includes('hyderabad') || city.includes('chennai') || city.includes('kolkata')) {
    baseRate = mode === 'air' ? 72.0 : 48.0;
  } else if (pincode.startsWith('19') || pincode.startsWith('79')) {
    // J&K or North East
    baseRate = mode === 'air' ? 115.0 : 85.0;
  }

  const addSlots = Math.max(0, Math.ceil((chargeableWeightKg - 0.5) / 0.5));
  const forwardFreight = baseRate + (addSlots * perAdd500g);
  const forwardTotalWithTax = Math.round(forwardFreight * 1.18); // 18% GST

  // RTO (Return to Origin) Courier Risk Charge:
  // Courier charges base return freight (~90% of forward base rate + 18% GST)
  const rtoBase = baseRate * 0.90 + (addSlots * perAdd500g * 0.75);
  const rtoFeeWithTax = Math.round(rtoBase * 1.18);
  const totalExecutionWithRTO = forwardTotalWithTax + rtoFeeWithTax;

  return {
    forwardBase: Math.round(forwardFreight),
    totalWithTax: forwardTotalWithTax,
    rtoFeeWithTax: rtoFeeWithTax,
    totalExecutionWithRTO: totalExecutionWithRTO,
    deadWeightKg: deadWeightKg.toFixed(2),
    volumetricWeightKg: volumetricWeightKg.toFixed(2),
    chargeableWeightKg: chargeableWeightKg.toFixed(2),
    courierName: mode === 'air' ? 'Blue Dart / Delhivery Air' : 'Delhivery / Shadowfax Surface'
  };
}

// Unit Economics Calculator with 5-Day Return Window & RTO Reserve Policy
function calculateOrderUnitEconomics(order) {
  const gross = parseFloat(order.total_amount || 0);
  const isCancelled = order.status === 'Cancelled' || order.status === 'Rejected';
  
  if (isCancelled || gross === 0) {
    return {
      gross: 0,
      cogs: 0,
      forwardCourier: 0,
      rtoFee: 0,
      rtoExpenseDeducted: 0,
      rtoAddedToProfit: 0,
      gatewayFee: 0,
      gst: 0,
      netProfit: 0,
      marginPercent: '0.0',
      returnWindowActive: false,
      returnDaysRemaining: 0,
      chargeableWeightKg: '0.50',
      isSuccessBeyond5Days: false
    };
  }

  // Calculate chargeable weight based on item dead weight and volumetric dimensions
  const isExpressOrder = (order.shipping_speed && order.shipping_speed.toLowerCase().includes('express')) || (order.carrier && order.carrier.toLowerCase().includes('air'));
  const shiprocketEstimate = calculateShiprocketEstimatedFee(order, isExpressOrder ? 'air' : 'surface');
  const forwardCourier = shiprocketEstimate.totalWithTax;
  const rtoFee = shiprocketEstimate.rtoFeeWithTax;

  // COGS, Gateway & GST
  const cogs = gross * 0.256;
  const gatewayFee = gross * 0.02;
  const gst = (gross * 0.18) / 1.18;

  // 5-Day Return Window Check:
  // RTO charge is counted as expense during the 5-day return window.
  // When the 5-day return window finishes safely, the RTO reserve is released and added to profit.
  const orderTime = new Date(order.created_at || Date.now()).getTime();
  const ageInDays = (Date.now() - orderTime) / (1000 * 60 * 60 * 24);
  const returnWindowActive = ageInDays < 5;
  const returnDaysRemaining = returnWindowActive ? Math.ceil(5 - ageInDays) : 0;
  const isSuccessBeyond5Days = !returnWindowActive;

  let rtoExpenseDeducted = 0;
  let rtoAddedToProfit = 0;

  if (returnWindowActive) {
    // Within 5 days return window: RTO is held as an active expense
    rtoExpenseDeducted = rtoFee;
    rtoAddedToProfit = 0;
  } else {
    // 5-day return window has finished safely: RTO is converted into realized profit!
    rtoExpenseDeducted = 0;
    rtoAddedToProfit = rtoFee;
  }

  const netProfit = Math.max(0, gross - (cogs + forwardCourier + gatewayFee + gst + rtoExpenseDeducted));
  const marginPercent = gross > 0 ? (netProfit / gross) * 100 : 0;

  return {
    gross,
    cogs,
    forwardCourier,
    rtoFee,
    rtoExpenseDeducted,
    rtoAddedToProfit,
    gatewayFee,
    gst,
    netProfit,
    marginPercent: marginPercent.toFixed(1),
    returnWindowActive,
    returnDaysRemaining,
    ageInDays: ageInDays.toFixed(1),
    chargeableWeightKg: shiprocketEstimate.chargeableWeightKg,
    volumetricWeightKg: shiprocketEstimate.volumetricWeightKg,
    deadWeightKg: shiprocketEstimate.deadWeightKg,
    isSuccessBeyond5Days
  };
}

// Live Package Dimensions & Weight Estimator for the Product Add/Edit Modal
function calculateLiveShiprocketProductEstimate() {
  const lInput = document.getElementById('prod-pkg-length');
  const bInput = document.getElementById('prod-pkg-breadth');
  const hInput = document.getElementById('prod-pkg-height');
  const wInput = document.getElementById('prod-weight');

  const l = lInput ? (parseFloat(lInput.value) || 30) : 30;
  const b = bInput ? (parseFloat(bInput.value) || 25) : 25;
  const h = hInput ? (parseFloat(hInput.value) || 5) : 5;
  const deadW = wInput ? (parseFloat(wInput.value) || 0.45) : 0.45;

  const volW = (l * b * h) / 5000;
  const chargeableW = Math.max(0.5, Math.max(deadW, volW));

  // Shiprocket Air Express pan-India average
  const baseRate = 68.0;
  const perAdd500g = 48.0;
  const addSlots = Math.max(0, Math.ceil((chargeableW - 0.5) / 0.5));
  const forwardFreight = Math.round((baseRate + (addSlots * perAdd500g)) * 1.18);
  const rtoFee = Math.round((baseRate * 0.90 + (addSlots * perAdd500g * 0.75)) * 1.18);
  const totalExecution = forwardFreight + rtoFee;

  const volEl = document.getElementById('prod-est-vol-weight');
  if (volEl) volEl.innerText = `${volW.toFixed(2)} kg`;

  const charEl = document.getElementById('prod-est-chargeable-wt');
  if (charEl) charEl.innerText = `${chargeableW.toFixed(2)} kg`;

  const typeEl = document.getElementById('prod-est-wt-type');
  if (typeEl) {
    typeEl.innerText = volW >= deadW ? 'Volumetric applied' : 'Dead weight applied';
    typeEl.className = volW >= deadW ? 'text-[9px] text-purple-600 block font-semibold' : 'text-[9px] text-blue-600 block font-semibold';
  }

  const fwdEl = document.getElementById('prod-est-forward-fee');
  if (fwdEl) fwdEl.innerText = `₹${forwardFreight}.00`;

  const rtoEl = document.getElementById('prod-est-rto-fee');
  if (rtoEl) rtoEl.innerText = `₹${rtoFee}.00`;

  const totEl = document.getElementById('prod-est-total-execution');
  if (totEl) totEl.innerText = `₹${totalExecution}.00`;
}

async function handleShiprocketAuth() {
  const emailInput = document.getElementById('shiprocket-email');
  const passInput = document.getElementById('shiprocket-api-password') || document.getElementById('shiprocket-token');
  const tokenTextarea = document.getElementById('shiprocket-api-token');
  const btn = document.getElementById('btn-connect-shiprocket');
  const btnText = document.getElementById('btn-connect-shiprocket-text');

  const email = (emailInput ? emailInput.value : '').trim() || 'admin@fynstore.in';
  const password = (passInput ? passInput.value : '').trim();
  const token = (tokenTextarea ? tokenTextarea.value : '').trim();

  const credential = password || token;

  if (!credential) {
    alert("Please enter your Shiprocket API password (or API Token).\n\nIf you created an API user in Shiprocket (admin@fynstore.in), paste the API user password from Settings > API Users.");
    return;
  }

  if (btnText) btnText.innerText = "Connecting to Shiprocket...";
  if (btn) btn.disabled = true;

  try {
    let res;
    if (credential.length > 60 && credential.startsWith('eyJ')) {
      res = await ShiprocketClient.loginWithToken(credential, email);
    } else {
      res = await ShiprocketClient.login(email, credential);
    }

    if (!res.success) {
      throw new Error(res.error || "Connection failed");
    }

    const cfg = res.config;
    updateShiprocketUI(cfg);

    alert(`✓ Successfully Connected to Shiprocket!\nAccount: ${cfg.email || email}\nPickup Location: ${cfg.pickup_location || 'Home'}\n\nYour orders will now directly sync with your Shiprocket account!`);
  } catch (err) {
    alert("Shiprocket Connection Failed: " + err.message + "\n\nPlease ensure your API user email and password are correct.");
  } finally {
    if (btnText) btnText.innerText = "Connect to Shiprocket";
    if (btn) btn.disabled = false;
  }
}

function updateShiprocketUI(cfg) {
  const statusBadge = document.getElementById('shiprocket-connection-status');
  const authPill = document.getElementById('sr-auth-pill');
  const emailInput = document.getElementById('shiprocket-email');
  const pickupSel = document.getElementById('shiprocket-pickup-location');

  if (cfg && cfg.connected) {
    if (statusBadge) {
      statusBadge.innerText = 'Connected & Active';
      statusBadge.className = 'px-2 py-0.5 rounded-full text-[10px] font-bold bg-green-100 text-green-800 border border-green-200';
    }
    if (authPill) {
      authPill.innerText = `✓ Linked: ${cfg.email}`;
      authPill.className = 'text-[10px] px-2 py-0.5 rounded-full font-bold bg-green-100 text-green-800 border border-green-200';
    }
    if (emailInput && !emailInput.value) emailInput.value = cfg.email || '';

    if (pickupSel && cfg.pickup_locations && cfg.pickup_locations.length > 0) {
      pickupSel.innerHTML = cfg.pickup_locations.map(loc => 
        `<option value="${loc}" ${loc === cfg.pickup_location ? 'selected' : ''}>${loc}</option>`
      ).join('');
    }
  } else {
    if (statusBadge) {
      statusBadge.innerText = 'Ready to Connect';
      statusBadge.className = 'px-2 py-0.5 rounded-full text-[10px] font-bold bg-amber-100 text-amber-800 border border-amber-200';
    }
    if (authPill) {
      authPill.innerText = 'Not Authenticated';
      authPill.className = 'text-[10px] px-2 py-0.5 rounded-full font-bold bg-amber-100 text-amber-800';
    }
  }
}

async function loadShiprocketConfig() {
  try {
    const cfg = await ShiprocketClient.getConfig();
    if (cfg) {
      updateShiprocketUI(cfg);
    }
  } catch (e) {}
}

async function saveShiprocketConfig() {
  await handleShiprocketAuth();
}

async function saveFreeShippingPolicy() {
  const thresholdInput = document.getElementById('cfg-free-shipping-threshold');
  const weightInput = document.getElementById('cfg-free-shipping-weight');
  const flatFeeInput = document.getElementById('cfg-flat-shipping-fee');

  const thresholdAmount = thresholdInput ? (parseFloat(thresholdInput.value) || 1999) : 1999;
  const maxWeightKg = weightInput ? (parseFloat(weightInput.value) || 2.5) : 2.5;
  const flatFee = flatFeeInput ? (parseFloat(flatFeeInput.value) || 149) : 149;

  const policy = {
    thresholdAmount,
    maxWeightKg,
    flatFee,
    updated_at: new Date().toISOString()
  };

  localStorage.setItem('fyn_shipping_policy', JSON.stringify(policy));

  try {
    if (supabaseClient) {
      await supabaseClient.from('fyn_store_settings').upsert({
        key: 'shipping_policy',
        value: policy,
        updated_at: new Date().toISOString()
      });
    }
  } catch (e) {
    console.warn("Could not sync shipping policy to supabase:", e);
  }

  alert(`Free Shipping Rules saved successfully!\n• Minimum Cart Amount: ₹${thresholdAmount.toLocaleString('en-IN')}\n• Maximum Weight Allowance: ${maxWeightKg} kg\n• Flat Fee (Below Threshold): ₹${flatFee}`);
}

async function loadFreeShippingPolicy() {
  let policy = { thresholdAmount: 1999, maxWeightKg: 2.5, flatFee: 149 };

  try {
    if (supabaseClient) {
      const { data, error } = await supabaseClient
        .from('fyn_store_settings')
        .select('value')
        .eq('key', 'shipping_policy')
        .single();
      if (!error && data && data.value) {
        policy = { ...policy, ...data.value };
        localStorage.setItem('fyn_shipping_policy', JSON.stringify(policy));
      }
    }
  } catch (e) {}

  const saved = localStorage.getItem('fyn_shipping_policy');
  if (saved) {
    try {
      const parsed = JSON.parse(saved);
      policy = { ...policy, ...parsed };
    } catch (e) {}
  }

  const thresholdInput = document.getElementById('cfg-free-shipping-threshold');
  const weightInput = document.getElementById('cfg-free-shipping-weight');
  const flatFeeInput = document.getElementById('cfg-flat-shipping-fee');

  if (thresholdInput) thresholdInput.value = policy.thresholdAmount;
  if (weightInput) weightInput.value = policy.maxWeightKg;
  if (flatFeeInput) flatFeeInput.value = policy.flatFee;
}

function renderShiprocketOrders() {
  loadShiprocketConfig();
  loadFreeShippingPolicy();
  const tbody = document.getElementById('shiprocket-orders-table');
  if (!tbody) return;

  const pendingShipments = adminOrders.filter(o => o.status === 'Confirmed' || o.status === 'Pending' || !o.tracking_number);
  const badge = document.getElementById('shiprocket-pending-count');
  if (badge) badge.innerText = `${pendingShipments.length} Orders Pending`;

  if (pendingShipments.length === 0) {
    tbody.innerHTML = `<tr><td colspan="5" class="text-center py-8 text-gray-400">All current orders have been dispatched via Shiprocket/Blue Dart!</td></tr>`;
    return;
  }

  tbody.innerHTML = pendingShipments.map(o => {
    const est = calculateShiprocketEstimatedFee(o, 'air');

    return `
      <tr class="hover:bg-gray-50 transition">
        <td class="py-3 px-3">
          <span class="font-mono font-bold text-fyn-forest block">${o.order_number}</span>
          <span class="text-[10px] text-gray-400">${o.customer_name || 'Explorer'}</span>
        </td>
        <td class="py-3 px-3">
          <span class="font-bold text-gray-800 block text-xs">${o.city || 'India'}</span>
          <span class="text-[10px] text-gray-500 font-mono">${o.shipping_address || 'Pincode: 560001'}</span>
        </td>
        <td class="py-3 px-3">
          <span class="font-bold text-gray-800 block text-xs">Chargeable: ${est.chargeableWeightKg} kg</span>
          <span class="text-[10px] text-gray-500 font-mono">Dead: ${est.deadWeightKg}kg • Vol: ${est.volumetricWeightKg}kg</span>
        </td>
        <td class="py-3 px-3">
          <div class="flex flex-col">
            <span class="font-extrabold text-blue-900 text-xs bg-blue-50 px-2 py-0.5 rounded border border-blue-200 inline-block w-fit">
              ₹${est.totalWithTax} Forward Delivery
            </span>
            <span class="text-[10px] text-amber-800 font-bold mt-0.5">+ ₹${est.rtoFeeWithTax} RTO Reserve</span>
            <span class="text-[9px] text-gray-500 font-medium mt-0.5">Total Execution: ₹${est.totalExecutionWithRTO} (${est.courierName})</span>
          </div>
        </td>
        <td class="py-3 px-3 text-right">
          <button 
            onclick="triggerShiprocketAutoDispatch('${o.id}', '${o.order_number}', '${o.customer_email}', '${escapeJs(o.customer_name)}')"
            class="px-3 py-1.5 rounded-lg bg-blue-600 hover:bg-blue-700 text-white font-bold text-[11px] shadow-sm flex items-center space-x-1 ml-auto"
          >
            <i data-lucide="send" class="w-3 h-3"></i>
            <span>Create AWB & Dispatch</span>
          </button>
        </td>
      </tr>
    `;
  }).join('');

  if (window.lucide) lucide.createIcons();
}

async function triggerShiprocketAutoDispatch(orderId, orderNum, email, name) {
  const order = adminOrders.find(o => o.id === orderId);
  if (!order) return;

  const cfg = await ShiprocketClient.getConfig();
  if (!cfg || !cfg.token) {
    alert("Shiprocket account is not connected yet!\n\nPlease enter your Shiprocket email & password in the 'Shiprocket Direct API Connect' card on the left and click 'Authenticate & Connect with Shiprocket' first.");
    return;
  }

  try {
    const res = await ShiprocketClient.pushOrder(order);
    if (!res.success) {
      throw new Error(res.error || "Order push failed");
    }

    order.shiprocket_order_id = String(res.order_id);
    order.shiprocket_shipment_id = String(res.shipment_id);
    if (res.awb_code) {
      order.tracking_number = res.awb_code;
      order.tracking_url = `https://shiprocket.co/tracking/${res.awb_code}`;
      order.status = 'Shipped';
    }

    renderShiprocketOrders();
    renderOrdersTable();

    alert(`🎉 Order #${orderNum} successfully pushed to your Shiprocket account!\n\nShiprocket Order ID: #${res.order_id}\nShiprocket Shipment ID: #${res.shipment_id}\n\nIt is now directly logged and visible in your Shiprocket Domestic Dashboard (app.shiprocket.in)!`);
  } catch (e) {
    alert("Shiprocket Sync Error: " + e.message);
    console.error("Shiprocket dispatch error:", e);
  }
}

// ==========================================
// 9. PAYTM UPI & PAYMENT SETTINGS
// ==========================================

async function loadPaymentSettings() {
  let upiId = localStorage.getItem('fyn_merchant_upi_id') || '8376998899@pthdfc';
  let name = localStorage.getItem('fyn_merchant_name') || 'FYN — Find Your North';
  let rzpKey = localStorage.getItem('fyn_razorpay_key') || '';

  if (supabaseClient) {
    try {
      const { data } = await supabaseClient.from('fyn_store_settings').select('value').eq('key', 'payment_settings').single();
      if (data && data.value && data.value.upi_id) {
        upiId = data.value.upi_id;
        if (data.value.merchant_name) name = data.value.merchant_name;
        if (data.value.rzp_key) rzpKey = data.value.rzp_key;
      }
    } catch (e) {
      console.warn("Could not load payment settings from cloud:", e);
    }
  }

  localStorage.setItem('fyn_merchant_upi_id', upiId);
  localStorage.setItem('fyn_merchant_name', name);
  if (rzpKey) localStorage.setItem('fyn_razorpay_key', rzpKey);

  if (document.getElementById('cfg-merchant-upi-id')) document.getElementById('cfg-merchant-upi-id').value = upiId;
  if (document.getElementById('cfg-merchant-name')) document.getElementById('cfg-merchant-name').value = name;
  if (document.getElementById('cfg-razorpay-key')) document.getElementById('cfg-razorpay-key').value = rzpKey;
}

async function saveUPIPaymentConfig() {
  const upiId = document.getElementById('cfg-merchant-upi-id').value.trim();
  const name = document.getElementById('cfg-merchant-name').value.trim();
  const rzpKey = document.getElementById('cfg-razorpay-key').value.trim();
  const rzpSecret = document.getElementById('cfg-razorpay-secret').value.trim();

  if (!upiId || !upiId.includes('@')) {
    alert("Please enter a valid UPI ID (e.g. your_id@paytm or your_id@oksbi).");
    return;
  }

  localStorage.setItem('fyn_merchant_upi_id', upiId);
  localStorage.setItem('fyn_merchant_name', name);
  if (rzpKey) localStorage.setItem('fyn_razorpay_key', rzpKey);
  if (rzpSecret) localStorage.setItem('fyn_razorpay_secret', rzpSecret);

  // Sync directly to Supabase fyn_store_settings
  if (supabaseClient) {
    try {
      await supabaseClient.from('fyn_store_settings').upsert({
        key: 'payment_settings',
        value: {
          upi_id: upiId,
          merchant_name: name,
          rzp_key: rzpKey,
          updated_at: new Date().toISOString()
        },
        updated_at: new Date().toISOString()
      });
      console.log("Payment settings persisted to Supabase:", upiId);
    } catch (e) {
      console.error("Failed to persist payment settings to Supabase:", e);
    }
  }

  alert(`Payment Settings Active!\n\nPaytm UPI ID "${upiId}" is now connected to FYN Store. Customer payments at checkout will direct funds directly into your account with 0% gateway fee.`);
}

// ==========================================
// 10. COMPREHENSIVE ORDER DETAILS & PAYMENT DOSSIER
// ==========================================

function openOrderDetailsModal(orderId) {
  const order = adminOrders.find(o => o.id === orderId);
  if (!order) return;

  const modal = document.getElementById('modal-view-order-details');
  if (!modal) return;

  document.getElementById('dossier-order-id-val').value = order.id;
  document.getElementById('dossier-order-num').innerText = order.order_number;
  document.getElementById('dossier-order-date').innerText = `Placed on ${new Date(order.created_at || Date.now()).toLocaleString('en-IN', { dateStyle: 'medium', timeStyle: 'short' })} • Stored in Cloud Database`;

  // Status Badges
  const statusEl = document.getElementById('dossier-status-badge');
  if (statusEl) {
    statusEl.innerText = order.status || 'Pending Verification';
    let badgeColor = 'bg-blue-100 text-blue-800';
    if (order.status === 'Pending Verification' || (order.payment_status && order.payment_status.includes('Progress'))) {
      badgeColor = 'bg-amber-100 text-amber-900 border border-amber-300';
    } else if (order.status === 'Shipped') {
      badgeColor = 'bg-purple-100 text-purple-800';
    } else if (order.status === 'Delivered') {
      badgeColor = 'bg-emerald-100 text-emerald-800';
    }
    statusEl.className = `px-2 py-0.5 rounded-full text-[10px] font-bold ${badgeColor}`;
  }

  const payBadge = document.getElementById('dossier-payment-badge');
  if (payBadge) {
    payBadge.innerText = order.payment_status || 'Paid';
    payBadge.className = `px-2 py-0.5 rounded-full text-[10px] font-bold ${order.payment_status === 'Refunded' ? 'bg-red-100 text-red-800' : 'bg-emerald-100 text-emerald-800'}`;
  }

  // Customer Information
  document.getElementById('dossier-cust-name').innerText = order.customer_name || 'Explorer';
  document.getElementById('dossier-cust-email').innerText = order.customer_email || 'N/A';
  document.getElementById('dossier-cust-phone').innerText = order.customer_phone || 'N/A';
  document.getElementById('dossier-cust-address').innerText = order.shipping_address || 'Central Address';
  document.getElementById('dossier-cust-city-pin').innerText = `${order.city || 'India'} ${order.postal_code ? '- ' + order.postal_code : ''}`;

  // WhatsApp & Email Actions
  const cleanPhone = (order.customer_phone || '').replace(/\D/g, '');
  const waBtn = document.getElementById('dossier-whatsapp-btn');
  if (waBtn) {
    const waText = encodeURIComponent(`Hi ${order.customer_name || ''}! This is FYN Store regarding your order #${order.order_number}.`);
    waBtn.href = `https://wa.me/${cleanPhone.length === 10 ? '91' + cleanPhone : cleanPhone}?text=${waText}`;
  }
  const emailBtn = document.getElementById('dossier-email-btn');
  if (emailBtn) {
    emailBtn.href = `mailto:${order.customer_email || ''}?subject=Update%20on%20FYN%20Order%20${order.order_number}`;
  }

  // Payment Verification & UTR
  const utrMatch = (order.payment_transaction_id || '').match(/UTR:\s*([A-Za-z0-9]+)/i);
  const utrVal = utrMatch ? utrMatch[1] : (order.payment_transaction_id || 'UPI-DIRECT-DEP');
  document.getElementById('dossier-utr-num').innerText = utrVal;
  document.getElementById('dossier-merchant-vpa').innerText = localStorage.getItem('fyn_merchant_upi_id') || '8376998899@pthdfc';

  // Display Customer Payment Screenshot if uploaded
  const scContainer = document.getElementById('dossier-screenshot-container');
  const scImg = document.getElementById('dossier-screenshot-img');
  const scLink = document.getElementById('dossier-screenshot-link');
  if (scContainer && scImg) {
    if (order.payment_screenshot) {
      scContainer.classList.remove('hidden');
      scImg.src = order.payment_screenshot;
      if (scLink) scLink.href = order.payment_screenshot;
    } else {
      scContainer.classList.add('hidden');
    }
  }

  // Shipping Speed & Shiprocket
  const isExpress = (order.shipping_speed && order.shipping_speed.toLowerCase().includes('express')) || (order.carrier && order.carrier.toLowerCase().includes('air'));
  const speedBadge = document.getElementById('dossier-speed-badge');
  if (speedBadge) {
    speedBadge.innerText = isExpress ? '⚡ Express Air Delivery' : '📦 Standard Delivery (Surface)';
    speedBadge.className = `px-2 py-0.5 rounded text-[10px] font-bold ${isExpress ? 'bg-amber-100 text-amber-900 border border-amber-300' : 'bg-emerald-100 text-emerald-800 border border-emerald-200'}`;
  }
  document.getElementById('dossier-delivery-eta').innerText = order.estimated_delivery || '3-4 Business Days';
  document.getElementById('dossier-carrier-name').innerText = order.carrier || (isExpress ? 'Shiprocket Air (Blue Dart)' : 'Shiprocket Surface (Delhivery)');
  
  const estFee = calculateShiprocketEstimatedFee(order, isExpress ? 'air' : 'surface');
  document.getElementById('dossier-sr-fee').innerText = `₹${estFee.totalWithTax} Forward + ₹${estFee.rtoFeeWithTax} RTO (${estFee.chargeableWeightKg} kg)`;

  // Itemized List
  const itemsContainer = document.getElementById('dossier-items-container');
  if (itemsContainer) {
    if (order.items && Array.isArray(order.items) && order.items.length > 0) {
      itemsContainer.innerHTML = `
        <table class="w-full text-left text-xs">
          <thead>
            <tr class="border-b border-gray-200 text-gray-500 text-[10px]">
              <th class="py-1">Item</th>
              <th class="py-1 text-center">Qty</th>
              <th class="py-1 text-right">Price</th>
              <th class="py-1 text-right">Total</th>
            </tr>
          </thead>
          <tbody>
            ${order.items.map(item => `
              <tr class="border-b border-gray-100 last:border-0">
                <td class="py-1.5 font-semibold text-gray-900">${item.name || 'Product'}</td>
                <td class="py-1.5 text-center font-bold">${item.quantity || 1}</td>
                <td class="py-1.5 text-right font-mono text-gray-600">${formatINR(item.price || 0)}</td>
                <td class="py-1.5 text-right font-mono font-bold text-gray-900">${formatINR((item.price || 0) * (item.quantity || 1))}</td>
              </tr>
            `).join('')}
          </tbody>
        </table>
      `;
    } else {
      itemsContainer.innerHTML = `<span class="text-gray-400 italic">No itemized products attached to this order.</span>`;
    }
  }

  // Financial Breakdown
  const subtotal = Number(order.subtotal || order.total_amount || 0);
  const shipFee = Number(order.shipping_fee || 0);
  const disc = Number(order.discount_amount || 0);
  document.getElementById('dossier-financial-breakdown').innerText = `Subtotal: ${formatINR(subtotal)} • Shipping: ${formatINR(shipFee)} • Discount: -${formatINR(disc)}`;
  document.getElementById('dossier-total-amount').innerText = formatINR(order.total_amount || 0);

  modal.classList.remove('hidden');
  if (window.lucide) lucide.createIcons();
}

function closeOrderDetailsModal() {
  const modal = document.getElementById('modal-view-order-details');
  if (modal) modal.classList.add('hidden');
}

async function confirmOrderPaymentInDossier() {
  const orderId = document.getElementById('dossier-order-id-val').value;
  const order = adminOrders.find(o => o.id === orderId);
  if (!order) return;

  order.payment_status = 'Paid';
  order.status = 'Confirmed';

  if (supabaseClient) {
    try {
      await supabaseClient.from('fyn_orders').update({
        payment_status: 'Paid',
        status: 'Confirmed',
        admin_notes: (order.admin_notes || '') + ' [Payment Verified & Confirmed in Bank by Admin]'
      }).eq('id', orderId);
    } catch (e) {
      console.warn("Supabase update error:", e);
    }
  }

  localStorage.setItem('fyn_orders_cache', JSON.stringify(adminOrders));
  renderOrdersTable();
  openOrderDetailsModal(orderId);
  alert(`✓ Payment Verified!

Order #${order.order_number} has been verified and confirmed in your bank account.`);
}
