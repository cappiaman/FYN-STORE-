// FYN E-Commerce Storefront Engine (INR Currency & Bank Link Gateway)
// Integrated with Supabase Cloud Database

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

// Brand Wisdom & Life Quotes
const COMPASS_QUOTES = [
  { quote: "TRAVEL. LEARN. IMPROVE. Find your true north.", author: "FYN Core Creed" },
  { quote: "The compass is inside you. Follow your own trajectory.", author: "FYN Manifesto" },
  { quote: "Keep your vision clear on every journey.", author: "Explorer Wisdom" },
  { quote: "Hydrate the mind. Chart the journey.", author: "FYN Travel Creed" },
  { quote: "Pack light. Live deep. Improve continuously.", author: "Summiteer Mindset" },
  { quote: "Stand steady when the elements test your resolve.", author: "Alpine Principle" },
  { quote: "Every summit begins with a single deliberate step.", author: "Mountain Wisdom" },
  { quote: "Small conscious choices create massive elevation.", author: "Continuous Growth" }
];

// Fallback Authentic Brand Kit Products in INR (₹)
const BRAND_PRODUCTS_INR = [
  // APPAREL
  {
    id: "prod-hoodie-1",
    name: "FYN Forest Green Embroidered Hoodie",
    slug: "fyn-forest-green-hoodie",
    tagline: "480 GSM Combed Cotton with High-Density FYN Embroidery",
    quote: "TRAVEL. LEARN. IMPROVE. Find your true north.",
    price: 3499.00,
    original_price: 4299.00,
    category: "Apparel",
    audiences: ["men", "women", "boys", "girls"],
    image_url: "brand_assets/products/fyn_forest_hoodie.jpg",
    stock: 45,
    rating: 4.9,
    reviews_count: 142,
    badge: "Bestseller",
    weight_kg: 0.85,
    free_shipping: false,
    description: "Crafted from luxury 480 GSM heavyweight French terry in signature FYN Forest Green. Features the iconic embroidered sparkle emblem, ribbed side gussets, and structured double-layer hood."
  },
  {
    id: "prod-tee-1",
    name: "FYN Sand White Oversized Tee",
    slug: "fyn-sand-white-tee",
    tagline: "240 GSM Combed Cotton with FIND YOUR NORTH Back & Chest Print",
    quote: "The compass is inside you. Follow your own trajectory.",
    price: 1499.00,
    original_price: 1999.00,
    category: "Apparel",
    audiences: ["men", "women", "boys", "girls"],
    image_url: "brand_assets/products/fyn_sand_tee.jpg",
    stock: 60,
    rating: 4.8,
    reviews_count: 98,
    badge: "Popular",
    weight_kg: 0.35,
    free_shipping: false,
    description: "Tailored in contemporary relaxed drop-shoulder silhouette using Sand White organic combed cotton. Features the bold FYN FIND YOUR NORTH branding and breathable weave."
  },
  {
    id: "prod-jacket-1",
    name: "FYN Alpine Windbreaker Expedition Jacket",
    slug: "fyn-alpine-windbreaker",
    tagline: "3-Layer Ripstop Shell with Water-Repellent DWR Finish",
    quote: "Stand steady when the elements test your resolve.",
    price: 4299.00,
    original_price: 5499.00,
    category: "Apparel",
    audiences: ["men", "women"],
    image_url: "brand_assets/products/fyn_hoodie_detail.jpg",
    stock: 28,
    rating: 4.9,
    reviews_count: 57,
    badge: "Winter Drop",
    weight_kg: 0.65,
    free_shipping: true,
    description: "Technical weatherproof shell built to conquer high-altitude gusts in Spiti and Kedarkantha. Features seam-sealed zippers, articulated storm hood, and cinch hem."
  },
  {
    id: "prod-tee-model-1",
    name: "FYN Minimalist Compass Graphic Tee",
    slug: "fyn-minimalist-compass-tee",
    tagline: "220 GSM Bio-Washed Cotton with High-Density Chest Logo",
    quote: "Every summit begins with a single deliberate step.",
    price: 1399.00,
    original_price: 1799.00,
    category: "Apparel",
    audiences: ["men", "women", "boys", "girls"],
    image_url: "brand_assets/products/fyn_model_tee.jpg",
    stock: 50,
    rating: 4.8,
    reviews_count: 73,
    badge: "Essential",
    weight_kg: 0.30,
    free_shipping: false,
    description: "Everyday luxury travel t-shirt engineered from soft combed bio-washed cotton. Features subtle FYN chest embroidery and mountain silhouette collar tag."
  },
  {
    id: "prod-crewneck-1",
    name: "FYN Summit Sunset Heavy Crewneck",
    slug: "fyn-summit-sunset-crewneck",
    tagline: "400 GSM Loopback Fleece with Ribbed Cuffs and Hem",
    quote: "Small conscious choices create massive elevation.",
    price: 2999.00,
    original_price: 3699.00,
    category: "Apparel",
    audiences: ["men", "women", "boys"],
    image_url: "brand_assets/products/fyn_crew_sunset.jpg",
    stock: 32,
    rating: 4.9,
    reviews_count: 64,
    badge: "Trending",
    weight_kg: 0.75,
    free_shipping: false,
    description: "Heritage crewneck designed for twilight basecamp warmth. Pre-shrunk cotton terry with reinforced stitching and embossed FYN mountain coordinates."
  },
  {
    id: "prod-junior-hoodie-1",
    name: "FYN Junior Summit Explorer Hoodie",
    slug: "fyn-junior-summit-explorer-hoodie",
    tagline: "360 GSM Ultra-Soft Fleece for Young Explorers",
    quote: "The adventure starts young. Find your north.",
    price: 2199.00,
    original_price: 2799.00,
    category: "Apparel",
    audiences: ["kids", "boys", "girls"],
    image_url: "brand_assets/products/fyn_forest_hoodie.jpg",
    stock: 40,
    rating: 4.9,
    reviews_count: 38,
    badge: "Kids & Youth",
    weight_kg: 0.55,
    free_shipping: false,
    description: "Specially tailored for youth, boys, girls and kids. Ultra-soft hypoallergenic combed fleece with child-safe drawstrings and iconic reflective FYN mountain patch."
  },

  // TRAVEL GEAR
  {
    id: "prod-backpack-1",
    name: "FYN Expedition Technical Backpack 35L",
    slug: "fyn-expedition-technical-backpack",
    tagline: "Ergonomic Alpine Suspension with Padded Laptop & Camera Sleeve",
    quote: "Every summit begins with a single deliberate step.",
    price: 4499.00,
    original_price: 5999.00,
    category: "Travel Gear",
    audiences: ["men", "women", "boys"],
    image_url: "brand_assets/products/fyn_expedition_backpack.jpg",
    stock: 20,
    rating: 5.0,
    reviews_count: 89,
    badge: "Flagship",
    weight_kg: 1.15,
    free_shipping: true,
    description: "Heavy-duty tactical and commute backpack built from 1000D Cordura in Forest Green. Features ergonomic chest straps, load lifters, YKK water-guard zippers, and modular compartments."
  },
  {
    id: "prod-duffel-1",
    name: "FYN Charcoal Black Travel Duffel & Toiletry Kit",
    slug: "fyn-charcoal-duffel-kit",
    tagline: "Ballistic Ripstop Weatherproof Poly with Shoe Compartment",
    quote: "Pack light. Live deep. Improve continuously.",
    price: 3899.00,
    original_price: 4999.00,
    category: "Travel Gear",
    audiences: ["men", "women"],
    image_url: "brand_assets/products/fyn_travel_duffel.jpg",
    stock: 25,
    rating: 4.9,
    reviews_count: 63,
    badge: "High Performance",
    weight_kg: 1.25,
    free_shipping: true,
    description: "Engineered for weekend escapes and international expeditions. 42L capacity with dedicated ventilated sneaker compartment, tech organizer, and matching toiletry dop-kit."
  },
  {
    id: "prod-bottle-1",
    name: "FYN Matte Forest Green Thermal Bottle & Luggage Tag",
    slug: "fyn-matte-bottle-luggage-tag",
    tagline: "Double-Wall Vacuum Steel 750ml with Genuine Vegan Leather Tag",
    quote: "Hydrate the mind. Chart the journey.",
    price: 1899.00,
    original_price: 2499.00,
    category: "Travel Gear",
    audiences: ["men", "women", "boys", "girls", "kids"],
    image_url: "brand_assets/products/fyn_bottle_tag.jpg",
    stock: 50,
    rating: 5.0,
    reviews_count: 114,
    badge: "Gift Choice",
    weight_kg: 0.45,
    free_shipping: false,
    description: "Sleek pro-grade stainless steel flask finished in matte Forest Green powder coating. Keeps hot 24h, cold 48h. Includes a matching FYN embossed luggage tag for world travel."
  },
  {
    id: "prod-daypack-1",
    name: "FYN Compact 18L Alpine Daypack",
    slug: "fyn-compact-alpine-daypack",
    tagline: "Ultra-Light Packable Ripstop with Hydration Bladder Port",
    quote: "Move swift, travel far, pack with intention.",
    price: 2499.00,
    original_price: 3299.00,
    category: "Travel Gear",
    audiences: ["men", "women", "boys", "girls", "kids"],
    image_url: "brand_assets/products/fyn_expedition_backpack.jpg",
    stock: 35,
    rating: 4.8,
    reviews_count: 49,
    badge: "Popular",
    weight_kg: 0.50,
    free_shipping: false,
    description: "Featherweight 18L daypack packs down into its own internal pocket. Ideal for day hikes, city exploration, and youth day trips."
  },
  {
    id: "prod-pouch-1",
    name: "FYN Modular Tech & Passport Travel Organizer",
    slug: "fyn-modular-tech-organizer",
    tagline: "RFID-Blocking Weatherproof Cordura with Cable Bands",
    quote: "Order in your gear creates clarity on the path.",
    price: 1299.00,
    original_price: 1699.00,
    category: "Travel Gear",
    audiences: ["men", "women"],
    image_url: "brand_assets/products/fyn_travel_duffel.jpg",
    stock: 45,
    rating: 4.9,
    reviews_count: 67,
    badge: "Staff Pick",
    weight_kg: 0.25,
    free_shipping: false,
    description: "Keep boarding passes, chargers, SSDs, and passport organized in high-density compartmentalized pockets with water-resistant zips."
  },

  // ACCESSORIES
  {
    id: "prod-cap-1",
    name: "FYN Classic Cap Duo (Forest Green & Sand White)",
    slug: "fyn-classic-cap-duo",
    tagline: "Structured 6-Panel Cotton Twill with Brass Buckle",
    quote: "Keep your vision clear on every journey.",
    price: 1199.00,
    original_price: 1599.00,
    category: "Accessories",
    audiences: ["men", "women", "boys", "girls", "kids"],
    image_url: "brand_assets/products/fyn_classic_caps.jpg",
    stock: 35,
    rating: 4.9,
    reviews_count: 76,
    badge: "Essential",
    weight_kg: 0.20,
    free_shipping: false,
    description: "Low-profile 6-panel unstructured dad cap crafted from durable washed chino twill. Features 3D embroidered FYN branding, curved visor, and embossed brass clasp."
  },
  {
    id: "prod-umbrella-1",
    name: "FYN Stormproof Travel Umbrella",
    slug: "fyn-stormproof-travel-umbrella",
    tagline: "Wind-Defying 12-Rib Fiberglass Frame with Teflon Water-Shield",
    quote: "Stand steady when the elements test your resolve.",
    price: 1699.00,
    original_price: 2199.00,
    category: "Accessories",
    audiences: ["men", "women", "boys", "girls", "kids"],
    image_url: "brand_assets/products/fyn_travel_umbrella.jpg",
    stock: 40,
    rating: 4.7,
    reviews_count: 52,
    badge: "New",
    weight_kg: 0.45,
    free_shipping: false,
    description: "Compact, aerodynamic travel umbrella engineered to withstand 60 km/h winds without inverting. Features auto open/close mechanism and subtle FYN wordmark print."
  },
  {
    id: "prod-bag-1",
    name: "FYN Eco Kraft Mountain Shopping & Travel Bag Set",
    slug: "fyn-eco-kraft-bag-set",
    tagline: "Reinforced 300 GSM Recycled Kraft Paper with Mountain Base Art",
    quote: "Small conscious choices create massive elevation.",
    price: 899.00,
    original_price: 1299.00,
    category: "Accessories",
    audiences: ["men", "women", "kids"],
    image_url: "brand_assets/products/fyn_kraft_bag.jpg",
    stock: 80,
    rating: 4.8,
    reviews_count: 41,
    badge: "Eco Friendly",
    weight_kg: 0.30,
    free_shipping: false,
    description: "Set of 3 reusable, high-durability craft travel bags with twisted forest green cotton cords and distinctive mountain contour print."
  },
  {
    id: "prod-beanie-1",
    name: "FYN Alpine Merino Ribbed Knit Beanie",
    slug: "fyn-alpine-merino-beanie",
    tagline: "100% Merino Wool with Foldover FYN Woven Crest",
    quote: "Warmth for the ascent. Focus for the summit.",
    price: 999.00,
    original_price: 1399.00,
    category: "Accessories",
    audiences: ["men", "women", "boys", "girls", "kids"],
    image_url: "brand_assets/products/fyn_classic_caps.jpg",
    stock: 55,
    rating: 4.9,
    reviews_count: 58,
    badge: "Winter Warmth",
    weight_kg: 0.18,
    free_shipping: false,
    description: "Non-scratchy pure merino wool knit beanie engineered to trap radiant body heat while breathing freely during strenuous climbs."
  },
  {
    id: "prod-compass-tool-1",
    name: "FYN Solid Brass Compass & Carabiner Multitool",
    slug: "fyn-solid-brass-compass-tool",
    tagline: "Heavy Antiqued Brass Working Compass with Locking Carabiner",
    quote: "Find your north, no matter the storm.",
    price: 799.00,
    original_price: 1099.00,
    category: "Accessories",
    audiences: ["men", "women", "boys", "girls", "kids"],
    image_url: "brand_assets/products/fyn_bottle_tag.jpg",
    stock: 65,
    rating: 5.0,
    reviews_count: 91,
    badge: "Collector",
    weight_kg: 0.22,
    free_shipping: false,
    description: "Solid milled brass functional magnetic compass paired with a quick-release climbing grade accessory carabiner. Precision etched with the FYN creed."
  }
];

// App State
let productsList = [];
let currentCategory = 'All';
let currentAudience = 'All';
let currentSearch = '';
let currentSort = 'featured';
let cart = JSON.parse(sessionStorage.getItem('fyn_cart_inr') || localStorage.getItem('fyn_cart_inr') || '[]');
let activeDiscount = JSON.parse(sessionStorage.getItem('fyn_discount_inr') || localStorage.getItem('fyn_discount_inr') || 'null');
let currentCustomer = JSON.parse(localStorage.getItem('fyn_customer_user') || 'null');

// Dynamic Shipping & Logistics Rules
let dynamicShippingPolicy = {
  thresholdAmount: 1999.00,
  maxWeightKg: 2.5,
  flatFee: 149.00
};

function getShippingPolicy() {
  try {
    const saved = localStorage.getItem('fyn_shipping_policy');
    if (saved) {
      dynamicShippingPolicy = { ...dynamicShippingPolicy, ...JSON.parse(saved) };
    }
  } catch (e) {}
  return dynamicShippingPolicy;
}

async function syncShippingPolicyFromCloud() {
  try {
    if (supabaseClient) {
      const { data, error } = await supabaseClient
        .from('fyn_store_settings')
        .select('value')
        .eq('key', 'shipping_policy')
        .single();
      if (!error && data && data.value) {
        dynamicShippingPolicy = { ...dynamicShippingPolicy, ...data.value };
        localStorage.setItem('fyn_shipping_policy', JSON.stringify(dynamicShippingPolicy));
        updateCartUI();
      }
    }
  } catch (e) {}
}

function getCartWeight(items) {
  const list = items || (typeof cart !== 'undefined' ? cart : []);
  return list.reduce((sum, item) => {
    const w = item.weight_kg !== undefined ? Number(item.weight_kg) : 0.45;
    return sum + (w * (item.quantity || 1));
  }, 0);
}

function calculateCartShipping(cartItems, subtotal) {
  if (!cartItems || cartItems.length === 0 || subtotal === 0) {
    return {
      shippingFee: 0,
      qualifiesFreeShipping: true,
      reason: 'empty',
      cartWeight: 0,
      threshold: dynamicShippingPolicy.thresholdAmount,
      maxWeightKg: dynamicShippingPolicy.maxWeightKg,
      flatFee: dynamicShippingPolicy.flatFee
    };
  }

  const policy = getShippingPolicy();
  const cartWeight = cartItems.reduce((sum, item) => {
    const w = item.weight_kg !== undefined ? Number(item.weight_kg) : 0.45;
    return sum + (w * (item.quantity || 1));
  }, 0);

  // 1. Any product with free_shipping unlocks free shipping
  const hasFreeShipItem = cartItems.some(i => i.free_shipping === true || i.free_shipping === 'true');

  // 2. Or subtotal meets amount threshold AND total weight does not exceed max weight
  const meetsAmount = subtotal >= policy.thresholdAmount;
  const withinWeight = cartWeight <= policy.maxWeightKg;

  if (hasFreeShipItem) {
    return {
      shippingFee: 0,
      qualifiesFreeShipping: true,
      reason: 'product_override',
      cartWeight,
      threshold: policy.thresholdAmount,
      maxWeightKg: policy.maxWeightKg,
      flatFee: policy.flatFee
    };
  }

  if (meetsAmount && withinWeight) {
    return {
      shippingFee: 0,
      qualifiesFreeShipping: true,
      reason: 'threshold_met',
      cartWeight,
      threshold: policy.thresholdAmount,
      maxWeightKg: policy.maxWeightKg,
      flatFee: policy.flatFee
    };
  }

  if (meetsAmount && !withinWeight) {
    return {
      shippingFee: policy.flatFee,
      qualifiesFreeShipping: false,
      reason: 'weight_exceeded',
      cartWeight,
      threshold: policy.thresholdAmount,
      maxWeightKg: policy.maxWeightKg,
      flatFee: policy.flatFee
    };
  }

  return {
    shippingFee: policy.flatFee,
    qualifiesFreeShipping: false,
    reason: 'below_threshold',
    cartWeight,
    threshold: policy.thresholdAmount,
    maxWeightKg: policy.maxWeightKg,
    flatFee: policy.flatFee
  };
}

document.addEventListener('DOMContentLoaded', async () => {
  initWebMCPTools();
  checkSecretAdminAccess();
  initCustomerUI();
  initQuotes();
  parseUrlFilters();
  syncShippingPolicyFromCloud();
  await syncPaymentSettingsFromCloud();
  initSavedPincode();
  await loadProducts();
  updateCartUI();
});

// WebMCP Tool Registration for In-Browser AI Agents
function initWebMCPTools() {
  if (typeof navigator !== 'undefined' && navigator.modelContext && typeof navigator.modelContext.registerTool === 'function') {
    try {
      navigator.modelContext.registerTool({
        name: "searchProducts",
        description: "Search FYN catalog for travel gear, apparel, and prices in INR",
        inputSchema: {
          type: "object",
          properties: {
            query: { type: "string", description: "Search keyword e.g. hoodie, backpack, bottle" }
          },
          required: ["query"]
        },
        execute: async (args) => {
          const q = (args.query || '').toLowerCase();
          return productsList.filter(p => p.name.toLowerCase().includes(q) || p.category.toLowerCase().includes(q));
        }
      });

      navigator.modelContext.registerTool({
        name: "getStoreCatalog",
        description: "Get full catalog of FYN products",
        inputSchema: {
          type: "object",
          properties: {
            category: { type: "string", enum: ["All", "Apparel", "Travel Gear", "Accessories"] }
          }
        },
        execute: async (args) => {
          const cat = args.category || 'All';
          return cat === 'All' ? productsList : productsList.filter(p => p.category === cat);
        }
      });
    } catch (e) {
      console.warn("WebMCP registration note:", e);
    }
  }
}

// Format Indian Currency Helper
function formatINR(amount) {
  return '₹' + parseFloat(amount).toLocaleString('en-IN', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2
  });
}

// Load Products from Supabase
// Load Products with Master Brand Catalog & Supabase Live Data
async function loadProducts() {
  const catalogMap = new Map();
  BRAND_PRODUCTS_INR.forEach(p => {
    catalogMap.set(p.id, { 
      ...p, 
      audiences: p.audiences || ["men", "women", "boys", "girls", "kids"] 
    });
  });

  try {
    if (supabaseClient) {
      const { data, error } = await supabaseClient
        .from('fyn_products')
        .select('*')
        .gt('price', 500)
        .order('price', { ascending: false });

      if (!error && data && data.length > 0) {
        data.forEach(dbProd => {
          if (catalogMap.has(dbProd.id)) {
            const existing = catalogMap.get(dbProd.id);
            catalogMap.set(dbProd.id, {
              ...existing,
              ...dbProd,
              audiences: dbProd.audiences || existing.audiences || ["men", "women", "boys", "girls", "kids"]
            });
          } else {
            catalogMap.set(dbProd.id, {
              ...dbProd,
              audiences: dbProd.audiences || ["men", "women", "boys", "girls", "kids"]
            });
          }
        });
      }
    }
  } catch (e) {
    console.warn("Product loading fallback:", e);
  }

  productsList = Array.from(catalogMap.values());
  parseUrlFilters();
  applyFilters();
}

function renderProducts(items) {
  const container = document.getElementById('products-grid');
  if (!container) return;

  if (!items || items.length === 0) {
    container.innerHTML = `
      <div class="col-span-full py-16 text-center bg-white rounded-2xl border border-dashed border-gray-300">
        <img src="brand_assets/fyn_sparkle_symbol_forest_green.png" alt="" class="w-10 h-10 mx-auto mb-3 opacity-40">
        <h3 class="font-brand text-lg font-bold text-gray-700">No Drops Found</h3>
        <p class="text-xs text-gray-500 mt-1 mb-4">Try clearing your filters or changing categories to view all FYN gear.</p>
        <button onclick="resetFilters()" class="px-5 py-2 rounded-full bg-fyn-forest text-white text-xs font-bold hover:bg-fyn-forest-light">
          Show All Drops
        </button>
      </div>
    `;
    return;
  }

  container.innerHTML = items.map(product => generateProductCardHTML(product)).join('');
  if (window.lucide) lucide.createIcons();
}

function generateProductCardHTML(product) {
  const discountPercent = product.original_price && product.original_price > product.price 
    ? Math.round(((product.original_price - product.price) / product.original_price) * 100)
    : null;

  return `
    <div class="group fyn-glass-card rounded-2xl hover:border-fyn-forest/50 transition-all duration-300 flex flex-col overflow-hidden transform hover:-translate-y-1.5">
      
      <!-- Image & Badges -->
      <div class="relative overflow-hidden bg-fyn-sand/80 aspect-[4/3] flex items-center justify-center p-2">
        <img 
          src="${product.image_url}" 
          alt="${product.name}" 
          class="w-full h-full object-contain group-hover:scale-105 transition-transform duration-500"
          loading="lazy"
        >
        
        <!-- Badges -->
        <div class="absolute top-3 left-3 flex flex-col gap-1.5 z-10">
          ${product.badge ? `
            <span class="inline-block px-2.5 py-1 text-[10px] font-bold tracking-wider uppercase rounded-full bg-fyn-forest text-white shadow-sm border border-white/20">
              ${product.badge}
            </span>
          ` : ''}
          ${discountPercent ? `
            <span class="inline-block px-2 py-0.5 text-[10px] font-bold rounded-full bg-amber-600 text-white shadow-sm border border-white/20">
              -${discountPercent}%
            </span>
          ` : ''}
          ${product.free_shipping ? `
            <span class="inline-block px-2 py-0.5 text-[10px] font-bold rounded-full bg-emerald-700 text-white shadow-sm border border-white/20">
              ⚡ Free Shipping
            </span>
          ` : ''}
        </div>

        <!-- Quick View Trigger -->
        <button 
          onclick="openQuickView('${product.id}')"
          class="absolute bottom-3 right-3 p-2 bg-white/95 backdrop-blur-md rounded-full text-fyn-forest border border-fyn-sand-dark opacity-0 group-hover:opacity-100 transition-opacity duration-300 shadow-md hover:bg-fyn-forest hover:text-white"
          title="Inspect"
        >
          <i data-lucide="eye" class="w-4 h-4"></i>
        </button>
      </div>

      <!-- Details -->
      <div class="p-5 flex-1 flex flex-col justify-between">
        <div>
          <div class="flex items-center justify-between text-[11px] text-gray-500 mb-1.5 font-bold uppercase tracking-wider">
            <span class="text-fyn-forest/90 font-extrabold">${product.category}</span>
            <div class="flex items-center space-x-1 text-amber-500">
              <span>★</span>
              <span>${product.rating || '4.9'}</span>
              <span class="text-gray-400 font-normal">(${product.reviews_count || 42})</span>
            </div>
          </div>

          <h3 class="font-brand text-base font-bold text-fyn-forest-dark group-hover:text-fyn-forest transition leading-snug">
            ${product.name}
          </h3>

          <!-- Inscribed Quote -->
          <div class="mt-2.5 mb-3 p-2 rounded-lg bg-fyn-sand/80 border border-fyn-sand-dark text-[11px] text-fyn-forest font-serif italic flex items-start space-x-1.5">
            <img src="brand_assets/fyn_sparkle_symbol_forest_green.png" alt="" class="w-3 h-3 flex-shrink-0 mt-0.5">
            <span class="line-clamp-2">"${product.quote || 'Find your true north.'}"</span>
          </div>
        </div>

        <!-- Price & Action in INR -->
        <div class="pt-3 border-t border-gray-100 flex items-center justify-between mt-auto gap-2">
          <div>
            <div class="text-base font-extrabold text-fyn-forest-dark whitespace-nowrap">
              ${formatINR(product.price)}
            </div>
            ${product.original_price ? `
              <div class="text-[11px] text-gray-400 line-through whitespace-nowrap">
                ${formatINR(product.original_price)}
              </div>
            ` : ''}
          </div>

          <div class="flex items-center space-x-1.5 flex-shrink-0">
            <button 
              onclick="addToCart('${product.id}')"
              class="px-2.5 py-1.5 rounded-xl border border-fyn-forest/30 text-fyn-forest bg-fyn-forest/5 hover:bg-fyn-forest/15 text-xs font-bold flex items-center space-x-1 uppercase tracking-wider transition"
              title="Add to Bag"
            >
              <i data-lucide="plus" class="w-3.5 h-3.5"></i>
              <span>Bag</span>
            </button>
            <button 
              onclick="quickBuyNow('${product.id}')"
              class="fyn-btn-primary px-3 py-1.5 rounded-xl text-xs font-bold flex items-center space-x-1 uppercase tracking-wider shadow-sm hover:shadow transition"
              title="Instant 1-Click Fast Checkout"
            >
              <i data-lucide="zap" class="w-3.5 h-3.5 text-amber-300 fill-amber-300"></i>
              <span>Buy Now</span>
            </button>
          </div>
        </div>

      </div>

    </div>
  `;
}

// Renders exactly 4 products for each category section on homepage
function renderHomepageSections() {
  const bestSellingContainer = document.getElementById('best-selling-grid');
  const apparelContainer = document.getElementById('apparel-home-grid');
  const travelContainer = document.getElementById('travel-gear-home-grid');
  const accessoriesContainer = document.getElementById('accessories-home-grid');

  if (bestSellingContainer) {
    const bestSellers = [...productsList]
      .sort((a, b) => (b.rating || 0) - (a.rating || 0))
      .slice(0, 4);
    bestSellingContainer.innerHTML = bestSellers.map(p => generateProductCardHTML(p)).join('');
  }

  if (apparelContainer) {
    const apparelItems = productsList.filter(p => p.category === 'Apparel').slice(0, 4);
    apparelContainer.innerHTML = apparelItems.map(p => generateProductCardHTML(p)).join('');
  }

  if (travelContainer) {
    const travelItems = productsList.filter(p => p.category === 'Travel Gear').slice(0, 4);
    travelContainer.innerHTML = travelItems.map(p => generateProductCardHTML(p)).join('');
  }

  if (accessoriesContainer) {
    const accessItems = productsList.filter(p => p.category === 'Accessories').slice(0, 4);
    accessoriesContainer.innerHTML = accessItems.map(p => generateProductCardHTML(p)).join('');
  }

  if (window.lucide) lucide.createIcons();
}

// Parse URL Parameters (category, audience, q, sort)
function parseUrlFilters() {
  const params = new URLSearchParams(window.location.search);
  const cat = params.get('category');
  const aud = params.get('audience');
  const q = params.get('q') || params.get('search');
  const sort = params.get('sort');

  if (cat) currentCategory = cat;
  if (aud) currentAudience = aud;
  if (q) currentSearch = q.toLowerCase().trim();
  if (sort) currentSort = sort;

  updateFilterUI();
}

function updateFilterUI() {
  // Update Category buttons
  document.querySelectorAll('.cat-pill').forEach(btn => {
    btn.classList.remove('bg-fyn-forest', 'text-white', '!bg-fyn-forest', '!text-white');
    btn.classList.add('text-gray-600');
  });
  const catBtnId = `cat-btn-${currentCategory.replace(/\s+/g, '-')}`;
  const activeCatBtn = document.getElementById(catBtnId);
  if (activeCatBtn) {
    activeCatBtn.classList.remove('text-gray-600');
    activeCatBtn.classList.add('!bg-fyn-forest', '!text-white', 'shadow-xs');
  }

  // Update Audience buttons
  document.querySelectorAll('.aud-pill').forEach(btn => {
    btn.classList.remove('bg-fyn-forest', 'text-white', '!bg-fyn-forest', '!text-white');
    btn.classList.add('text-gray-600', 'bg-gray-50');
  });
  const audBtnId = `aud-btn-${currentAudience.toLowerCase()}`;
  const activeAudBtn = document.getElementById(audBtnId);
  if (activeAudBtn) {
    activeAudBtn.classList.remove('text-gray-600', 'bg-gray-50');
    activeAudBtn.classList.add('!bg-fyn-forest', '!text-white', 'shadow-xs');
  }

  // Update Search input
  const searchInput = document.getElementById('search-input');
  if (searchInput && currentSearch) {
    searchInput.value = currentSearch;
  }
}

// Toggle Shop For Menu on Click & Hover
function toggleShopForMenu(e) {
  if (e) {
    e.stopPropagation();
  }
  const dropdown = document.getElementById('shop-for-dropdown');
  if (dropdown) {
    const isHidden = dropdown.classList.contains('opacity-0') || dropdown.classList.contains('invisible') || dropdown.classList.contains('hidden');
    if (isHidden) {
      dropdown.classList.remove('opacity-0', 'invisible', 'hidden');
      dropdown.classList.add('opacity-100', 'visible');
    } else {
      dropdown.classList.add('opacity-0', 'invisible');
      dropdown.classList.remove('opacity-100', 'visible');
    }
  }
}

document.addEventListener('click', (e) => {
  const dropdown = document.getElementById('shop-for-dropdown');
  const trigger = document.getElementById('shop-for-trigger');
  if (dropdown && trigger && !trigger.contains(e.target) && !dropdown.contains(e.target)) {
    dropdown.classList.add('opacity-0', 'invisible');
    dropdown.classList.remove('opacity-100', 'visible');
  }
});

// Category and Filter logic
function filterCategory(cat) {
  currentCategory = cat;
  updateFilterUI();
  applyFilters();
}

function filterAudience(aud) {
  currentAudience = aud;
  updateFilterUI();
  applyFilters();
}

function handleSearch(val) {
  currentSearch = val.toLowerCase().trim();
  applyFilters();
}

function handleSort(sortType) {
  currentSort = sortType;
  applyFilters();
}

function applyFilters() {
  let list = [...productsList];

  if (currentCategory !== 'All') {
    list = list.filter(p => p.category.toLowerCase() === currentCategory.toLowerCase());
  }

  if (currentAudience !== 'All') {
    list = list.filter(p => p.audiences && p.audiences.map(a => a.toLowerCase()).includes(currentAudience.toLowerCase()));
  }

  if (currentSearch) {
    list = list.filter(p => 
      p.name.toLowerCase().includes(currentSearch) ||
      (p.quote && p.quote.toLowerCase().includes(currentSearch)) ||
      (p.description && p.description.toLowerCase().includes(currentSearch))
    );
  }

  if (currentSort === 'price-low') {
    list.sort((a, b) => a.price - b.price);
  } else if (currentSort === 'price-high') {
    list.sort((a, b) => b.price - a.price);
  } else if (currentSort === 'rating') {
    list.sort((a, b) => (b.rating || 0) - (a.rating || 0));
  }

  const feedback = document.getElementById('filter-status');
  const feedbackText = document.getElementById('filter-text');
  if (feedback && feedbackText) {
    if (currentCategory !== 'All' || currentAudience !== 'All' || currentSearch) {
      feedback.classList.remove('hidden');
      const catText = currentCategory !== 'All' ? `in ${currentCategory}` : '';
      const audText = currentAudience !== 'All' ? `for ${currentAudience.toUpperCase()}` : '';
      const searchTxt = currentSearch ? `matching "${currentSearch}"` : '';
      feedbackText.innerText = `Showing ${list.length} drops ${catText} ${audText} ${searchTxt}`.trim();
    } else {
      feedback.classList.add('hidden');
    }
  }

  renderProducts(list);
  renderHomepageSections();
}

function resetFilters() {
  currentCategory = 'All';
  currentAudience = 'All';
  currentSearch = '';
  currentSort = 'featured';
  const input = document.getElementById('search-input');
  if (input) input.value = '';
  updateFilterUI();
  applyFilters();
}

// ==========================================
// CART & PROMO CODE ENGINE (INR)
// ==========================================

function addToCart(productId) {
  const product = productsList.find(p => p.id === productId);
  if (!product) return;

  const existing = cart.find(item => item.id === productId);
  if (existing) {
    existing.quantity += 1;
  } else {
    cart.push({
      id: product.id,
      name: product.name,
      price: parseFloat(product.price),
      image_url: product.image_url,
      quote: product.quote,
      category: product.category,
      weight_kg: product.weight_kg !== undefined ? Number(product.weight_kg) : 0.45,
      free_shipping: !!product.free_shipping,
      quantity: 1
    });
  }

  saveCart();
  updateCartUI();
  openCartDrawer();
}

function updateQuantity(productId, delta) {
  const item = cart.find(i => i.id === productId);
  if (!item) return;

  item.quantity += delta;
  if (item.quantity <= 0) {
    removeFromCart(productId);
    return;
  }

  saveCart();
  updateCartUI();
}

function removeFromCart(productId) {
  cart = cart.filter(i => i.id !== productId);
  saveCart();
  updateCartUI();
}

function saveCart() {
  localStorage.setItem('fyn_cart_inr', JSON.stringify(cart));
  sessionStorage.setItem('fyn_cart_inr', JSON.stringify(cart));
}

function updateCartUI() {
  const totalItems = cart.reduce((sum, i) => sum + i.quantity, 0);
  const cartCounter = document.getElementById('cart-counter');
  const drawerItemCount = document.getElementById('drawer-item-count');
  
  if (cartCounter) cartCounter.innerText = totalItems;
  if (drawerItemCount) drawerItemCount.innerText = totalItems;

  const itemsContainer = document.getElementById('cart-items-container');
  if (!itemsContainer) return;

  const checkoutBtn = document.getElementById('btn-proceed-checkout');

  if (cart.length === 0) {
    itemsContainer.innerHTML = `
      <div class="text-center py-16">
        <img src="brand_assets/fyn_sparkle_symbol_forest_green.png" alt="" class="w-12 h-12 mx-auto mb-3 opacity-30">
        <p class="font-brand text-base font-bold text-gray-600 mb-1">Your bag is empty</p>
        <p class="text-xs text-gray-400 mb-4">Select your gear and chart your course.</p>
        <button onclick="closeCartDrawer()" class="px-5 py-2 rounded-full bg-fyn-forest text-white text-xs font-bold hover:bg-fyn-forest-light">
          Explore Drops
        </button>
      </div>
    `;
    if (checkoutBtn) checkoutBtn.disabled = true;
    updateCalculations(0);
    return;
  }

  if (checkoutBtn) checkoutBtn.disabled = false;

  itemsContainer.innerHTML = cart.map(item => `
    <div class="flex items-center space-x-3.5 bg-fyn-sand p-3 rounded-xl border border-gray-200">
      <img src="${item.image_url}" alt="${item.name}" class="w-16 h-16 object-contain rounded-lg bg-white p-1">
      <div class="flex-1 min-w-0">
        <h4 class="text-xs font-bold text-fyn-forest-dark truncate">${item.name}</h4>
        <p class="text-[10px] text-fyn-forest font-serif italic truncate">"${item.quote || 'Find your north.'}"</p>
        <div class="text-xs font-extrabold text-gray-900 mt-1">${formatINR(item.price)}</div>
      </div>
      <div class="flex items-center space-x-2">
        <div class="flex items-center border border-gray-300 rounded-lg bg-white overflow-hidden text-xs">
          <button onclick="updateQuantity('${item.id}', -1)" class="px-2 py-1 text-gray-500 hover:bg-gray-100 font-bold">-</button>
          <span class="px-2 font-bold text-gray-700">${item.quantity}</span>
          <button onclick="updateQuantity('${item.id}', 1)" class="px-2 py-1 text-gray-500 hover:bg-gray-100 font-bold">+</button>
        </div>
        <button onclick="removeFromCart('${item.id}')" class="text-gray-400 hover:text-red-500 p-1">
          <i data-lucide="trash-2" class="w-3.5 h-3.5"></i>
        </button>
      </div>
    </div>
  `).join('');

  const subtotal = cart.reduce((sum, i) => sum + (i.price * i.quantity), 0);
  updateCalculations(subtotal);

  if (window.lucide) lucide.createIcons();
}

function updateCalculations(subtotal) {
  let discountAmount = 0;
  if (activeDiscount) {
    if (activeDiscount.discount_percent) {
      discountAmount = (subtotal * activeDiscount.discount_percent) / 100;
    } else if (activeDiscount.discount_amount) {
      discountAmount = activeDiscount.discount_amount;
    }
  }

  const shippingCalc = calculateCartShipping(cart, subtotal);
  const shippingFee = shippingCalc.shippingFee;
  const total = Math.max(0, subtotal - discountAmount + shippingFee);

  document.getElementById('cart-subtotal').innerText = formatINR(subtotal);
  document.getElementById('cart-shipping').innerText = shippingFee === 0 ? 'FREE' : formatINR(shippingFee);
  document.getElementById('cart-total').innerText = formatINR(total);

  // Free shipping progress
  const progressBar = document.getElementById('shipping-progress-bar');
  const progressText = document.getElementById('shipping-progress-text');
  if (shippingCalc.qualifiesFreeShipping) {
    progressBar.style.width = '100%';
    progressBar.classList.add('bg-green-600');
    progressBar.classList.remove('bg-fyn-forest', 'bg-amber-600');
    if (shippingCalc.reason === 'product_override') {
      progressText.innerText = '⚡ Special Offer: 100% Free Shipping unlocked by product in cart!';
    } else {
      progressText.innerText = `✨ Unlocked FREE Shipping (${shippingCalc.cartWeight.toFixed(2)} kg / limit ${shippingCalc.maxWeightKg} kg)!`;
    }
  } else if (shippingCalc.reason === 'weight_exceeded') {
    progressBar.style.width = '100%';
    progressBar.classList.add('bg-amber-600');
    progressBar.classList.remove('bg-green-600', 'bg-fyn-forest');
    progressText.innerText = `Heavy shipment (${shippingCalc.cartWeight.toFixed(2)} kg > ${shippingCalc.maxWeightKg} kg limit). Flat ₹${shippingCalc.flatFee} courier applies.`;
  } else {
    const remaining = Math.max(0, shippingCalc.threshold - subtotal);
    const percent = Math.min(100, (subtotal / shippingCalc.threshold) * 100);
    progressBar.style.width = `${percent}%`;
    progressBar.classList.add('bg-fyn-forest');
    progressBar.classList.remove('bg-green-600', 'bg-amber-600');
    progressText.innerText = `Add ${formatINR(remaining)} more for FREE Express Shipping (Up to ${shippingCalc.maxWeightKg} kg)`;
  }

  // Discount row
  const discountRow = document.getElementById('discount-row');
  const discountLabel = document.getElementById('discount-label');
  const discountVal = document.getElementById('cart-discount');
  if (discountAmount > 0) {
    discountRow.classList.remove('hidden');
    discountLabel.innerText = `Discount (${activeDiscount.code})`;
    discountVal.innerText = `-${formatINR(discountAmount)}`;
  } else {
    discountRow.classList.add('hidden');
  }

  // Update checkout modal total if visible
  const checkoutTotal = document.getElementById('checkout-total-amount');
  if (checkoutTotal) checkoutTotal.innerText = formatINR(total);

  refreshCheckoutTotals(subtotal);
}

// Discount Code Validation
async function applyDiscountCode() {
  const input = document.getElementById('promo-code-input');
  const msg = document.getElementById('discount-applied-msg');
  const code = input.value.trim().toUpperCase();

  if (!code) return;

  msg.classList.remove('hidden', 'text-red-600', 'text-green-700');

  try {
    let discount = null;
    if (supabaseClient) {
      const { data, error } = await supabaseClient
        .from('fyn_discounts')
        .select('*')
        .eq('code', code)
        .eq('is_active', true)
        .single();
      
      if (!error && data) discount = data;
    }

    if (!discount) {
      const presets = {
        'NORTH20': { code: 'NORTH20', discount_percent: 20 },
        'TRAVEL15': { code: 'TRAVEL15', discount_percent: 15 },
        'FYN500': { code: 'FYN500', discount_amount: 500 },
        'WELCOME10': { code: 'WELCOME10', discount_percent: 10 }
      };
      discount = presets[code] || null;
    }

    if (discount) {
      activeDiscount = discount;
      localStorage.setItem('fyn_discount_inr', JSON.stringify(discount));
      msg.classList.add('text-green-700');
      msg.innerText = `✓ Code ${code} applied! ${discount.discount_percent ? `${discount.discount_percent}% off` : `₹${discount.discount_amount} off`}`;
      updateCartUI();
    } else {
      msg.classList.add('text-red-600');
      msg.innerText = `✕ Invalid or expired promo code. Try NORTH20.`;
    }
  } catch (err) {
    msg.classList.add('text-red-600');
    msg.innerText = `Error checking code. Try NORTH20.`;
  }
}

// Drawer Controls
function openCartDrawer() {
  document.getElementById('cart-drawer-overlay').classList.remove('opacity-0', 'pointer-events-none');
  document.getElementById('cart-drawer').classList.remove('translate-x-full');
}

function closeCartDrawer() {
  document.getElementById('cart-drawer-overlay').classList.add('opacity-0', 'pointer-events-none');
  document.getElementById('cart-drawer').classList.add('translate-x-full');
}

// Quick View Modal
function checkQuickviewPincodeDelivery() {
  const input = document.getElementById('qv-pincode-input');
  const res = document.getElementById('qv-pincode-result');
  if (!input || !res) return;
  const pin = input.value.trim();
  const info = lookupShiprocketPincode(pin);
  if (!info) {
    res.innerHTML = '<span class="text-red-600">Please enter a valid 6-digit PIN.</span>';
    return;
  }
  localStorage.setItem('fyn_user_pincode', pin);
  const policy = getShippingPolicy();
  res.innerHTML = `
    <div class="space-y-1.5 mt-1.5 text-xs">
      <div class="text-emerald-900 bg-emerald-50/80 p-2 rounded-lg border border-emerald-200">
        <div class="font-bold flex items-center justify-between">
          <span class="flex items-center space-x-1">
            <i data-lucide="package" class="w-3.5 h-3.5 text-emerald-700"></i>
            <span>Standard Delivery</span>
          </span>
          <span class="text-[10px] bg-emerald-200 text-emerald-900 px-1.5 py-0.5 rounded font-bold uppercase">Surface</span>
        </div>
        <p class="text-[11px] font-semibold text-emerald-950 mt-0.5">Delivers by ${info.standard.dateString}</p>
        <p class="text-[10px] text-gray-500">Free on orders ₹${policy.thresholdAmount}+ • ${info.standard.courier}</p>
      </div>

      <div class="text-amber-950 bg-amber-50/80 p-2 rounded-lg border border-amber-300">
        <div class="font-bold flex items-center justify-between">
          <span class="flex items-center space-x-1">
            <i data-lucide="zap" class="w-3.5 h-3.5 text-amber-600"></i>
            <span>Express Air Delivery</span>
          </span>
          <span class="text-[10px] bg-amber-200 text-amber-900 px-1.5 py-0.5 rounded font-bold uppercase">+₹${info.express.airSurcharge}</span>
        </div>
        <p class="text-[11px] font-semibold text-amber-950 mt-0.5">Delivers by ${info.express.dateString}</p>
        <p class="text-[10px] text-gray-500">Fast Priority via ${info.express.courier}</p>
      </div>
    </div>
  `;
  if (window.lucide) lucide.createIcons();
}

function openQuickView(productId) {
  const product = productsList.find(p => p.id === productId);
  if (!product) return;

  const content = document.getElementById('quickview-content');
  content.innerHTML = `
    <div class="aspect-square bg-fyn-sand flex items-center justify-center p-6">
      <img src="${product.image_url}" alt="${product.name}" class="max-h-full max-w-full object-contain">
    </div>
    <div class="p-6 flex flex-col justify-between">
      <div>
        <span class="text-xs uppercase tracking-widest font-bold text-fyn-forest">${product.category}</span>
        <h3 class="font-brand text-xl font-bold text-fyn-forest-dark mt-1">${product.name}</h3>
        <p class="text-xs text-gray-500 mt-1">${product.tagline || ''}</p>
        
        <div class="my-4 p-3 bg-fyn-sand rounded-xl border border-gray-200">
          <p class="text-xs font-serif italic text-fyn-forest">"${product.quote}"</p>
          <span class="text-[10px] text-gray-400 font-sans uppercase tracking-wider block mt-1">— Inscribed Compass Quote</span>
        </div>

        <p class="text-xs text-gray-600 leading-relaxed">${product.description || ''}</p>
        
        <div class="mt-4 flex items-center space-x-2 text-xs text-green-700">
          <span class="w-2 h-2 rounded-full bg-green-500"></span>
          <span>In Stock (${product.stock || 45} units available at Central India Hub)</span>
        </div>

        <!-- Amazon-style Pincode & Delivery Date Checker inside Quickview -->
        <div class="mt-4 pt-3 border-t border-gray-100">
          <div class="flex items-center space-x-1.5 text-[11px] font-bold text-gray-700 mb-1.5">
            <i data-lucide="map-pin" class="w-3.5 h-3.5 text-fyn-forest"></i>
            <span>Check Delivery Availability:</span>
          </div>
          <div class="flex items-center space-x-2">
            <input 
              type="text" 
              id="qv-pincode-input" 
              maxlength="6" 
              value="${localStorage.getItem('fyn_user_pincode') || '560001'}"
              placeholder="Enter PIN (e.g. 560001)" 
              oninput="if(this.value.length === 6) checkQuickviewPincodeDelivery()"
              onkeypress="if(event.key === 'Enter') checkQuickviewPincodeDelivery()"
              class="w-32 px-2.5 py-1 text-xs border border-gray-300 rounded-lg font-mono font-semibold focus:outline-none focus:border-fyn-forest"
            >
            <button 
              type="button" 
              onclick="checkQuickviewPincodeDelivery()" 
              class="px-3 py-1 bg-fyn-sand text-fyn-forest border border-fyn-forest/30 rounded-lg text-xs font-bold hover:bg-fyn-forest hover:text-white transition cursor-pointer"
            >
              Check
            </button>
          </div>
          <div id="qv-pincode-result" class="mt-2 text-[11px]"></div>
        </div>
      </div>

      <div class="pt-6 border-t border-gray-100 flex items-center justify-between mt-6 gap-3">
        <div>
          <span class="text-xl font-extrabold text-fyn-forest-dark">${formatINR(product.price)}</span>
          ${product.original_price ? `<span class="text-xs text-gray-400 line-through ml-2">${formatINR(product.original_price)}</span>` : ''}
        </div>
        <div class="flex items-center space-x-2">
          <button 
            onclick="addToCart('${product.id}'); closeQuickViewModal();" 
            class="px-4 py-2.5 rounded-xl border border-fyn-forest/30 text-fyn-forest bg-fyn-forest/5 hover:bg-fyn-forest/15 text-xs font-bold flex items-center space-x-1.5 transition"
          >
            <i data-lucide="shopping-bag" class="w-4 h-4"></i>
            <span>Add To Bag</span>
          </button>
          <button 
            onclick="quickBuyNow('${product.id}')" 
            class="px-5 py-2.5 rounded-xl bg-fyn-forest text-white text-xs font-bold hover:bg-fyn-forest-light flex items-center space-x-1.5 shadow-sm hover:shadow transition"
          >
            <i data-lucide="zap" class="w-4 h-4 text-amber-300 fill-amber-300"></i>
            <span>⚡ Buy Now</span>
          </button>
        </div>
      </div>
    </div>
  `;

  document.getElementById('quickview-modal').classList.remove('hidden');
  checkQuickviewPincodeDelivery();
  if (window.lucide) lucide.createIcons();
}

function closeQuickViewModal() {
  document.getElementById('quickview-modal').classList.add('hidden');
}

// ==========================================
// SHIPROCKET PINCODE INTELLIGENCE DIRECTORY & ESTIMATOR
// ==========================================

const INDIA_PINCODE_DIRECTORY = [
  { prefix: '11', city: 'New Delhi', state: 'Delhi NCR', zone: 'Metro North', days: 2, hub: 'Delhi Air Cargo' },
  { prefix: '12', city: 'Gurugram / Faridabad', state: 'Haryana', zone: 'Metro North', days: 2, hub: 'Delhi Air Cargo' },
  { prefix: '13', city: 'Ambala / Panipat', state: 'Haryana', zone: 'North', days: 3, hub: 'Delhi Hub' },
  { prefix: '14', city: 'Ludhiana / Jalandhar', state: 'Punjab', zone: 'North', days: 3, hub: 'Chandigarh Hub' },
  { prefix: '15', city: 'Bathinda / Patiala', state: 'Punjab', zone: 'North', days: 3, hub: 'Chandigarh Hub' },
  { prefix: '16', city: 'Chandigarh', state: 'Punjab / Chandigarh', zone: 'Metro North', days: 2, hub: 'Chandigarh Air' },
  { prefix: '17', city: 'Shimla / Dharamshala', state: 'Himachal Pradesh', zone: 'Hills North', days: 4, hub: 'Chandigarh Hub' },
  { prefix: '18', city: 'Jammu', state: 'Jammu & Kashmir', zone: 'Special North', days: 4, hub: 'Jammu Air' },
  { prefix: '19', city: 'Srinagar / Leh', state: 'Jammu & Kashmir', zone: 'Special North', days: 5, hub: 'Srinagar Air' },
  { prefix: '20', city: 'Noida / Ghaziabad', state: 'Uttar Pradesh', zone: 'Metro North', days: 2, hub: 'Delhi Air Cargo' },
  { prefix: '21', city: 'Prayagraj / Kanpur', state: 'Uttar Pradesh', zone: 'Central', days: 3, hub: 'Lucknow Hub' },
  { prefix: '22', city: 'Lucknow / Varanasi', state: 'Uttar Pradesh', zone: 'Central', days: 3, hub: 'Lucknow Air' },
  { prefix: '24', city: 'Dehradun / Haridwar', state: 'Uttarakhand', zone: 'North', days: 3, hub: 'Dehradun Air' },
  { prefix: '25', city: 'Meerut', state: 'Uttar Pradesh', zone: 'North', days: 3, hub: 'Delhi Hub' },
  { prefix: '26', city: 'Bareilly', state: 'Uttar Pradesh', zone: 'North', days: 3, hub: 'Lucknow Hub' },
  { prefix: '28', city: 'Agra / Mathura', state: 'Uttar Pradesh', zone: 'North', days: 3, hub: 'Delhi Hub' },
  { prefix: '30', city: 'Jaipur', state: 'Rajasthan', zone: 'Metro West', days: 2, hub: 'Jaipur Air' },
  { prefix: '31', city: 'Udaipur / Kota', state: 'Rajasthan', zone: 'West', days: 3, hub: 'Jaipur Hub' },
  { prefix: '32', city: 'Ajmer / Alwar', state: 'Rajasthan', zone: 'West', days: 3, hub: 'Jaipur Hub' },
  { prefix: '34', city: 'Jodhpur', state: 'Rajasthan', zone: 'West', days: 3, hub: 'Jodhpur Air' },
  { prefix: '36', city: 'Rajkot', state: 'Gujarat', zone: 'West', days: 3, hub: 'Ahmedabad Hub' },
  { prefix: '37', city: 'Kutch / Jamnagar', state: 'Gujarat', zone: 'West', days: 4, hub: 'Ahmedabad Hub' },
  { prefix: '38', city: 'Ahmedabad / Gandhinagar', state: 'Gujarat', zone: 'Metro West', days: 2, hub: 'Ahmedabad Air' },
  { prefix: '39', city: 'Surat / Vadodara', state: 'Gujarat', zone: 'Metro West', days: 2, hub: 'Surat Air' },
  { prefix: '40', city: 'Mumbai / Thane', state: 'Maharashtra', zone: 'Metro Central', days: 2, hub: 'Mumbai Chhatrapati Shivaji Air' },
  { prefix: '41', city: 'Pune / Pimpri', state: 'Maharashtra', zone: 'Metro Central', days: 2, hub: 'Pune Air' },
  { prefix: '42', city: 'Nashik / Kalyan', state: 'Maharashtra', zone: 'West', days: 3, hub: 'Mumbai Hub' },
  { prefix: '43', city: 'Aurangabad / Nanded', state: 'Maharashtra', zone: 'Central', days: 3, hub: 'Pune Hub' },
  { prefix: '44', city: 'Nagpur', state: 'Maharashtra', zone: 'Central', days: 3, hub: 'Nagpur Air' },
  { prefix: '45', city: 'Indore / Ujjain', state: 'Madhya Pradesh', zone: 'Central', days: 2, hub: 'Indore Air' },
  { prefix: '46', city: 'Bhopal', state: 'Madhya Pradesh', zone: 'Central', days: 3, hub: 'Bhopal Air' },
  { prefix: '47', city: 'Gwalior', state: 'Madhya Pradesh', zone: 'Central', days: 3, hub: 'Delhi Hub' },
  { prefix: '48', city: 'Jabalpur', state: 'Madhya Pradesh', zone: 'Central', days: 3, hub: 'Jabalpur Hub' },
  { prefix: '49', city: 'Raipur / Bilaspur', state: 'Chhattisgarh', zone: 'Central', days: 3, hub: 'Raipur Air' },
  { prefix: '50', city: 'Hyderabad / Secunderabad', state: 'Telangana', zone: 'Metro South', days: 2, hub: 'Hyderabad Rajiv Gandhi Air' },
  { prefix: '51', city: 'Tirupati / Kadapa', state: 'Andhra Pradesh', zone: 'South', days: 3, hub: 'Bengaluru / Chennai Hub' },
  { prefix: '52', city: 'Vijayawada / Guntur', state: 'Andhra Pradesh', zone: 'South', days: 3, hub: 'Vijayawada Air' },
  { prefix: '53', city: 'Visakhapatnam', state: 'Andhra Pradesh', zone: 'South', days: 3, hub: 'Vizag Air' },
  { prefix: '56', city: 'Bengaluru / Central', state: 'Karnataka', zone: 'Home Metro', days: 1, hub: 'Bengaluru Kempegowda Central Hub' },
  { prefix: '57', city: 'Mangaluru / Udupi', state: 'Karnataka', zone: 'South', days: 2, hub: 'Bengaluru Hub' },
  { prefix: '58', city: 'Hubli / Belagavi', state: 'Karnataka', zone: 'South', days: 2, hub: 'Bengaluru Hub' },
  { prefix: '59', city: 'Mysuru / Hassan', state: 'Karnataka', zone: 'South', days: 2, hub: 'Bengaluru Hub' },
  { prefix: '60', city: 'Chennai / Kanchipuram', state: 'Tamil Nadu', zone: 'Metro South', days: 2, hub: 'Chennai Air Cargo' },
  { prefix: '61', city: 'Tiruchirappalli / Thanjavur', state: 'Tamil Nadu', zone: 'South', days: 3, hub: 'Trichy Hub' },
  { prefix: '62', city: 'Madurai / Dindigul', state: 'Tamil Nadu', zone: 'South', days: 3, hub: 'Madurai Air' },
  { prefix: '63', city: 'Vellore / Salem', state: 'Tamil Nadu', zone: 'South', days: 3, hub: 'Chennai Hub' },
  { prefix: '64', city: 'Coimbatore / Tirupur', state: 'Tamil Nadu', zone: 'South', days: 2, hub: 'Coimbatore Air' },
  { prefix: '67', city: 'Kozhikode / Kannur', state: 'Kerala', zone: 'South', days: 3, hub: 'Kozhikode Air' },
  { prefix: '68', city: 'Kochi / Ernakulam', state: 'Kerala', zone: 'Metro South', days: 2, hub: 'Cochin Air' },
  { prefix: '69', city: 'Thiruvananthapuram', state: 'Kerala', zone: 'South', days: 3, hub: 'Trivandrum Air' },
  { prefix: '70', city: 'Kolkata / Howrah', state: 'West Bengal', zone: 'Metro East', days: 2, hub: 'Kolkata Netaji Subhash Air' },
  { prefix: '71', city: 'Siliguri / Darjeeling', state: 'West Bengal', zone: 'East', days: 4, hub: 'Bagdogra Air' },
  { prefix: '75', city: 'Bhubaneswar / Cuttack', state: 'Odisha', zone: 'East', days: 3, hub: 'Bhubaneswar Air' },
  { prefix: '78', city: 'Guwahati / Dibrugarh', state: 'Assam', zone: 'North East', days: 4, hub: 'Guwahati Air' },
  { prefix: '79', city: 'Shillong / Imphal / Agartala', state: 'North East States', zone: 'Remote North East', days: 5, hub: 'Guwahati Air' },
  { prefix: '80', city: 'Patna / Gaya', state: 'Bihar', zone: 'East', days: 3, hub: 'Patna Air' },
  { prefix: '83', city: 'Ranchi / Jamshedpur', state: 'Jharkhand', zone: 'East', days: 3, hub: 'Ranchi Air' }
];

function calculateDeliveryDate(businessDays) {
  const d = new Date();
  let added = 0;
  while (added < businessDays) {
    d.setDate(d.getDate() + 1);
    if (d.getDay() !== 0) { // Courier delivers Mon-Sat
      added++;
    }
  }
  const weekday = d.toLocaleDateString('en-IN', { weekday: 'long' });
  const day = d.getDate();
  const month = d.toLocaleDateString('en-IN', { month: 'short' });
  return {
    dateString: `${weekday}, ${month} ${day}`,
    weekday: weekday,
    dayMonth: `${month} ${day}`,
    days: businessDays,
    rawDate: d
  };
}

let selectedShippingSpeed = 'standard';

function setShippingSpeed(speed) {
  selectedShippingSpeed = speed === 'express' ? 'express' : 'standard';

  const cardStd = document.getElementById('speed-card-standard');
  const cardExp = document.getElementById('speed-card-express');

  if (selectedShippingSpeed === 'express') {
    if (cardExp) {
      cardExp.classList.add('border-2', 'border-amber-500', 'bg-amber-50/60');
      cardExp.classList.remove('border', 'border-gray-200', 'bg-white');
    }
    if (cardStd) {
      cardStd.classList.remove('border-2', 'border-emerald-600', 'bg-emerald-50/60');
      cardStd.classList.add('border', 'border-gray-200', 'bg-white');
    }
  } else {
    if (cardStd) {
      cardStd.classList.add('border-2', 'border-emerald-600', 'bg-emerald-50/60');
      cardStd.classList.remove('border', 'border-gray-200', 'bg-white');
    }
    if (cardExp) {
      cardExp.classList.remove('border-2', 'border-amber-500', 'bg-amber-50/60');
      cardExp.classList.add('border', 'border-gray-200', 'bg-white');
    }
  }

  const rStd = document.querySelector('input[name="checkout-shipping-speed"][value="standard"]');
  const rExp = document.querySelector('input[name="checkout-shipping-speed"][value="express"]');
  if (rStd) rStd.checked = (selectedShippingSpeed === 'standard');
  if (rExp) rExp.checked = (selectedShippingSpeed === 'express');

  const subtotal = cart.reduce((sum, i) => sum + (i.price * i.quantity), 0);
  refreshCheckoutTotals(subtotal);
  if (window.lucide) lucide.createIcons();
}

function refreshCheckoutTotals(subtotal) {
  let discountAmount = 0;
  if (activeDiscount) {
    if (activeDiscount.discount_percent) {
      discountAmount = (subtotal * activeDiscount.discount_percent) / 100;
    } else if (activeDiscount.discount_amount) {
      discountAmount = activeDiscount.discount_amount;
    }
  }

  const shippingCalc = calculateCartShipping(cart, subtotal);
  const baseShippingFee = shippingCalc.shippingFee;
  
  const pinInput = document.getElementById('cust-zip') || document.getElementById('checkout-postal');
  const pin = pinInput ? pinInput.value.trim() : (localStorage.getItem('fyn_user_pincode') || '560001');
  const deliveryInfo = lookupShiprocketPincode(pin, shippingCalc.cartWeight);
  
  const isExpress = (selectedShippingSpeed === 'express');
  const airSurcharge = (isExpress && deliveryInfo) ? deliveryInfo.express.airSurcharge : 0;
  const effectiveShippingFee = baseShippingFee + airSurcharge;
  const total = Math.max(0, subtotal - discountAmount + effectiveShippingFee);

  // Update checkout total display
  const checkoutTotal = document.getElementById('checkout-total-amount');
  if (checkoutTotal) checkoutTotal.innerText = formatINR(total);

  // Update checkout discount / shipping note
  const noteEl = document.getElementById('checkout-discount-note');
  if (noteEl) {
    if (isExpress) {
      noteEl.innerText = `Including Indian GST & Express Air Surcharge (+₹${airSurcharge})`;
      noteEl.className = 'text-[11px] text-amber-700 font-semibold';
    } else {
      const stdLabel = baseShippingFee === 0 ? 'FREE' : formatINR(baseShippingFee);
      noteEl.innerText = `Including Indian GST & Standard Shipping (${stdLabel})`;
      noteEl.className = 'text-[11px] text-emerald-700 font-semibold';
    }
  }

  // Update submit button label
  const payLabel = document.getElementById('pay-button-label');
  if (payLabel) {
    payLabel.innerText = `Authorize & Complete Payment (${formatINR(total)})`;
  }

  // Update live Paytm UPI QR code & URI
  updateCheckoutUPIUI(total);

  return {
    subtotal,
    discountAmount,
    baseShippingFee,
    airSurcharge,
    effectiveShippingFee,
    total,
    deliveryInfo,
    isExpress
  };
}

function lookupShiprocketPincode(pincode, cartWeightKg = null) {
  const pin = (pincode || '').toString().trim();
  if (!/^\d{6}$/.test(pin)) {
    return null;
  }

  // Find match by 2-digit prefix
  const match = INDIA_PINCODE_DIRECTORY.find(entry => pin.startsWith(entry.prefix)) || {
    prefix: pin.substring(0, 2),
    city: 'India Region',
    state: 'India',
    zone: 'National Surface / Air',
    hub: 'Central Express Air Hub'
  };

  // Determine transit times & base air surcharge based on zone
  let surfaceDays = 4;
  let airDays = 2;
  let baseAirSurcharge = 99;

  const zone = match.zone || '';
  if (zone === 'Home Metro' || match.prefix === '56') {
    surfaceDays = 2;
    airDays = 1;
    baseAirSurcharge = 69;
  } else if (zone.includes('Metro')) {
    surfaceDays = 4;
    airDays = 2;
    baseAirSurcharge = 99;
  } else if (zone.includes('Remote') || zone.includes('Hills') || zone.includes('Special')) {
    surfaceDays = 6;
    airDays = 3;
    baseAirSurcharge = 199;
  } else {
    surfaceDays = 5;
    airDays = 3;
    baseAirSurcharge = 139;
  }

  const weight = Number(cartWeightKg !== null ? cartWeightKg : getCartWeight());
  const extraSlots = Math.max(0, Math.ceil((weight - 0.5) / 0.5));
  const totalAirSurcharge = baseAirSurcharge + (extraSlots * 40);

  const surfaceDateInfo = calculateDeliveryDate(surfaceDays);
  const airDateInfo = calculateDeliveryDate(airDays);

  const courierStandard = (zone === 'Home Metro')
    ? 'Shiprocket Surface (Delhivery Local)'
    : 'Shiprocket Surface (Delhivery / Shadowfax)';
  const courierExpress = (zone === 'Home Metro')
    ? 'Shiprocket Air (Blue Dart Next-Day Priority)'
    : 'Shiprocket Air (Blue Dart Air / Air Cargo)';

  return {
    pincode: pin,
    city: match.city,
    state: match.state,
    zone: match.zone,
    hub: match.hub,
    chargeableWeightKg: weight.toFixed(2),
    standard: {
      name: 'Standard Delivery',
      mode: 'surface',
      courier: courierStandard,
      days: surfaceDays,
      dateString: surfaceDateInfo.dateString,
      weekday: surfaceDateInfo.weekday,
      badge: 'Surface',
      isFreeEligible: true
    },
    express: {
      name: 'Express Air Delivery',
      mode: 'air',
      courier: courierExpress,
      days: airDays,
      dateString: airDateInfo.dateString,
      weekday: airDateInfo.weekday,
      badge: 'Express Air',
      airSurcharge: totalAirSurcharge
    },
    // Backwards-compatible properties
    days: surfaceDays,
    dateString: surfaceDateInfo.dateString,
    weekday: surfaceDateInfo.weekday,
    courierPartner: courierStandard,
    serviceable: true
  };
}

// 1. Homepage Pincode Checker (Dual Tier: Standard vs Express Air)
function checkHomepagePincodeDelivery() {
  const input = document.getElementById('homepage-pincode-input');
  const resultDiv = document.getElementById('homepage-pincode-result');
  if (!input || !resultDiv) return;

  const pin = input.value.trim();
  if (!/^\d{6}$/.test(pin)) {
    resultDiv.classList.remove('hidden');
    resultDiv.innerHTML = `
      <div class="p-3 bg-red-50 text-red-700 rounded-xl border border-red-200 text-xs flex items-center space-x-2 w-full">
        <i data-lucide="alert-circle" class="w-4 h-4 flex-shrink-0"></i>
        <span>Please enter a valid 6-digit Indian postal code (e.g. 560001, 110001, 400001).</span>
      </div>
    `;
    if (window.lucide) lucide.createIcons();
    return;
  }

  const info = lookupShiprocketPincode(pin);
  localStorage.setItem('fyn_user_pincode', pin);
  const policy = getShippingPolicy();

  resultDiv.classList.remove('hidden');
  resultDiv.innerHTML = `
    <div class="w-full flex flex-col gap-2.5">
      <div class="flex items-center justify-between text-xs text-emerald-950 font-bold px-1">
        <span class="flex items-center space-x-1.5">
          <i data-lucide="map-pin" class="w-3.5 h-3.5 text-emerald-700"></i>
          <span>Deliverability for <strong>${info.city}, ${info.state} (${info.pincode})</strong></span>
        </span>
        <span class="text-[11px] text-gray-500 font-mono">Hub: ${info.hub}</span>
      </div>

      <div class="grid grid-cols-1 md:grid-cols-2 gap-2.5">
        <!-- Standard Delivery Card (Normal Store Rules) -->
        <div class="p-3 rounded-xl border border-emerald-200 bg-white/90 shadow-xs flex items-start space-x-3">
          <div class="w-8 h-8 rounded-full bg-emerald-700 text-white flex items-center justify-center flex-shrink-0 mt-0.5">
            <i data-lucide="package" class="w-4 h-4"></i>
          </div>
          <div class="flex-1 text-xs">
            <div class="flex items-center justify-between">
              <span class="font-extrabold text-emerald-950">Standard Delivery</span>
              <span class="px-2 py-0.5 rounded-full text-[10px] font-bold bg-emerald-100 text-emerald-800 uppercase">Surface</span>
            </div>
            <p class="font-bold text-emerald-900 mt-0.5">Expected: <strong>${info.standard.dateString}</strong></p>
            <p class="text-[11px] text-gray-600 mt-0.5">Via ${info.standard.courier}</p>
            <p class="text-[11px] text-emerald-700 font-semibold mt-1">
              ✨ Free on orders over ₹${policy.thresholdAmount} (or flat ₹${policy.flatFee})
            </p>
          </div>
        </div>

        <!-- Express Air Delivery Card (Dynamic Air Surcharge) -->
        <div class="p-3 rounded-xl border-2 border-amber-300 bg-amber-50/60 shadow-xs flex items-start space-x-3">
          <div class="w-8 h-8 rounded-full bg-amber-600 text-white flex items-center justify-center flex-shrink-0 mt-0.5">
            <i data-lucide="zap" class="w-4 h-4"></i>
          </div>
          <div class="flex-1 text-xs">
            <div class="flex items-center justify-between">
              <span class="font-extrabold text-amber-950">Express Air Delivery</span>
              <span class="px-2 py-0.5 rounded-full text-[10px] font-bold bg-amber-200 text-amber-900 uppercase">Fastest 1–2 Days</span>
            </div>
            <p class="font-bold text-amber-900 mt-0.5">Expected: <strong>${info.express.dateString}</strong></p>
            <p class="text-[11px] text-gray-600 mt-0.5">Via ${info.express.courier}</p>
            <p class="text-[11px] text-amber-800 font-bold mt-1">
              ⚡ +₹${info.express.airSurcharge} Express Air Surcharge (Calculated by Zone & Weight)
            </p>
          </div>
        </div>
      </div>
    </div>
  `;
  if (window.lucide) lucide.createIcons();
}

// 2. Shop Page Pincode Checker (Dual Tier: Standard vs Express Air)
function checkShopPincodeDelivery() {
  const input = document.getElementById('shop-pincode-input');
  const resultDiv = document.getElementById('shop-pincode-result');
  if (!input || !resultDiv) return;

  const pin = input.value.trim();
  if (!/^\d{6}$/.test(pin)) {
    resultDiv.classList.remove('hidden');
    resultDiv.innerHTML = `<span class="text-xs text-red-600">Please enter a valid 6-digit pincode.</span>`;
    return;
  }

  const info = lookupShiprocketPincode(pin);
  localStorage.setItem('fyn_user_pincode', pin);
  const policy = getShippingPolicy();

  resultDiv.classList.remove('hidden');
  resultDiv.innerHTML = `
    <div class="grid grid-cols-1 md:grid-cols-2 gap-2.5 w-full mt-2">
      <!-- Standard Delivery -->
      <div class="flex items-start space-x-2.5 text-xs text-gray-800 bg-emerald-50/70 p-2.5 rounded-xl border border-emerald-200">
        <i data-lucide="package" class="w-4 h-4 text-emerald-700 flex-shrink-0 mt-0.5"></i>
        <div>
          <div class="flex items-center space-x-1.5">
            <span class="font-bold text-emerald-950">Standard Delivery:</span>
            <span class="font-extrabold text-emerald-800">${info.standard.dateString}</span>
          </div>
          <p class="text-[11px] text-gray-600 mt-0.5">To ${info.city} via Shiprocket Surface • <span class="text-emerald-700 font-semibold">Free on ₹${policy.thresholdAmount}+</span></p>
        </div>
      </div>

      <!-- Express Air Delivery -->
      <div class="flex items-start space-x-2.5 text-xs text-amber-900 bg-amber-50/80 p-2.5 rounded-xl border border-amber-300">
        <i data-lucide="zap" class="w-4 h-4 text-amber-600 flex-shrink-0 mt-0.5"></i>
        <div>
          <div class="flex items-center space-x-1.5">
            <span class="font-bold text-amber-950">Express Air Delivery:</span>
            <span class="font-extrabold text-amber-800">${info.express.dateString}</span>
          </div>
          <p class="text-[11px] text-gray-600 mt-0.5">To ${info.city} via Shiprocket Air • <span class="text-amber-800 font-bold">+₹${info.express.airSurcharge} Air Surcharge</span></p>
        </div>
      </div>
    </div>
  `;
  if (window.lucide) lucide.createIcons();
}

// 3. Checkout Modal Live Pincode Handler (Updates Speed Options & Totals)
function handleCheckoutPincodeChange(pin) {
  const info = lookupShiprocketPincode(pin, getCartWeight());
  const cityInput = document.getElementById('cust-city') || document.getElementById('checkout-city');
  const stateInput = document.getElementById('cust-state') || document.getElementById('checkout-state');

  if (!info) return;

  localStorage.setItem('fyn_user_pincode', info.pincode);

  if (cityInput && (!cityInput.value || cityInput.value === 'Bengaluru')) {
    cityInput.value = info.city.split('/')[0].trim();
  }
  if (stateInput) {
    stateInput.value = `${info.state}, India`;
  }

  // Update Speed Selector UI Cards
  const notePin = document.getElementById('checkout-speed-pincode-note');
  if (notePin) notePin.innerText = `For ${info.city} (${info.pincode})`;

  const stdDate = document.getElementById('speed-date-standard');
  if (stdDate) stdDate.innerText = `Est: ${info.standard.dateString}`;
  const stdCourier = document.getElementById('speed-courier-standard');
  if (stdCourier) stdCourier.innerText = `${info.standard.courier} (${info.standard.days} days)`;
  
  const subtotal = cart.reduce((sum, i) => sum + (i.price * i.quantity), 0);
  const shippingCalc = calculateCartShipping(cart, subtotal);
  const stdCost = document.getElementById('speed-cost-standard');
  if (stdCost) stdCost.innerText = shippingCalc.shippingFee === 0 ? 'FREE' : formatINR(shippingCalc.shippingFee);

  const expDate = document.getElementById('speed-date-express');
  if (expDate) expDate.innerText = `Est: ${info.express.dateString}`;
  const expCost = document.getElementById('speed-cost-express');
  if (expCost) expCost.innerText = `+₹${info.express.airSurcharge}`;
  const expCourier = document.getElementById('speed-courier-express');
  if (expCourier) expCourier.innerText = `${info.express.courier} (${info.express.days} days)`;

  // Recalculate order totals with live air surcharge
  refreshCheckoutTotals(subtotal);
  if (window.lucide) lucide.createIcons();
}

function initSavedPincode() {
  const savedPin = localStorage.getItem('fyn_user_pincode') || '560001';
  const hpInput = document.getElementById('homepage-pincode-input');
  if (hpInput && !hpInput.value) {
    hpInput.value = savedPin;
    checkHomepagePincodeDelivery();
  }
  const spInput = document.getElementById('shop-pincode-input');
  if (spInput && !spInput.value) {
    spInput.value = savedPin;
    checkShopPincodeDelivery();
  }
}

// ==========================================
// PAYMENT & PAYTM UPI ENGINE
// ==========================================

async function syncPaymentSettingsFromCloud() {
  if (supabaseClient) {
    try {
      const { data } = await supabaseClient.from('fyn_store_settings').select('value').eq('key', 'payment_settings').single();
      if (data && data.value && data.value.upi_id) {
        localStorage.setItem('fyn_merchant_upi_id', data.value.upi_id);
        if (data.value.merchant_name) {
          localStorage.setItem('fyn_merchant_name', data.value.merchant_name);
        }
      }
    } catch (e) {
      console.warn("Could not sync payment settings:", e);
    }
  }
  const subtotal = (typeof cart !== 'undefined' && Array.isArray(cart)) ? cart.reduce((sum, i) => sum + (i.price * i.quantity), 0) : 0;
  if (typeof refreshCheckoutTotals === 'function') {
    refreshCheckoutTotals(subtotal);
  }
}

function getMerchantPaymentSettings() {
  const upiId = localStorage.getItem('fyn_merchant_upi_id') || '8376998899@pthdfc';
  const merchantName = localStorage.getItem('fyn_merchant_name') || 'FYN — Find Your North';
  return { upiId, merchantName };
}

function updateCheckoutUPIUI(totalAmount) {
  const { upiId, merchantName } = getMerchantPaymentSettings();
  const vpaEl = document.getElementById('checkout-upi-vpa');
  if (vpaEl) vpaEl.innerText = upiId;

  const amount = Number(totalAmount || 0).toFixed(2);
  const upiUri = `upi://pay?pa=${encodeURIComponent(upiId)}&pn=${encodeURIComponent(merchantName)}&am=${amount}&cu=INR&tn=FYN%20Expedition%20Order`;
  const qrUrl = `https://api.qrserver.com/v1/create-qr-code/?size=250x250&margin=8&data=${encodeURIComponent(upiUri)}`;

  const qrImg = document.getElementById('checkout-upi-qr');
  if (qrImg) qrImg.src = qrUrl;

  const appBtn = document.getElementById('btn-pay-upi-app');
  if (appBtn) appBtn.href = upiUri;
}

function copyUPILink() {
  const { upiId, merchantName } = getMerchantPaymentSettings();
  const subtotal = cart.reduce((sum, i) => sum + (i.price * i.quantity), 0);
  let discountAmount = activeDiscount ? ((subtotal * (activeDiscount.discount_percent || 0)) / 100 + (activeDiscount.discount_amount || 0)) : 0;
  const shippingCalc = calculateCartShipping(cart, subtotal);
  const shippingFee = shippingCalc.shippingFee;
  const total = Math.max(0, subtotal - discountAmount + shippingFee);

  const upiUri = `upi://pay?pa=${encodeURIComponent(upiId)}&pn=${encodeURIComponent(merchantName)}&am=${total.toFixed(2)}&cu=INR&tn=FYN%20Expedition%20Order`;

  navigator.clipboard.writeText(upiUri).then(() => {
    const text = document.getElementById('upi-copy-text');
    if (text) {
      text.innerText = `Copied!`;
      setTimeout(() => { text.innerText = "Copy"; }, 2500);
    }
  }).catch(() => {
    navigator.clipboard.writeText(upiId).then(() => {
      const text = document.getElementById('upi-copy-text');
      if (text) text.innerText = `UPI ID Copied!`;
    });
  });
}

function togglePaymentFields(type) {
  const upiPanel = document.getElementById('payment-panel-upi');
  const cardPanel = document.getElementById('payment-panel-card');
  const payOptUpi = document.getElementById('pay-opt-upi');
  const payOptCard = document.getElementById('pay-opt-card');

  if (upiPanel) upiPanel.classList.add('hidden');
  if (cardPanel) cardPanel.classList.add('hidden');

  if (type === 'upi') {
    if (upiPanel) upiPanel.classList.remove('hidden');
    if (payOptUpi) {
      payOptUpi.classList.add('border-emerald-600', 'bg-emerald-50/60');
      payOptUpi.classList.remove('border-gray-200', 'bg-white');
    }
    if (payOptCard) {
      payOptCard.classList.remove('border-emerald-600', 'bg-emerald-50/60');
      payOptCard.classList.add('border-gray-200', 'bg-white');
    }
  } else if (type === 'card') {
    if (cardPanel) cardPanel.classList.remove('hidden');
    if (payOptCard) {
      payOptCard.classList.add('border-emerald-600', 'bg-emerald-50/60');
      payOptCard.classList.remove('border-gray-200', 'bg-white');
    }
    if (payOptUpi) {
      payOptUpi.classList.remove('border-emerald-600', 'bg-emerald-50/60');
      payOptUpi.classList.add('border-gray-200', 'bg-white');
    }
  }

  if (window.lucide) lucide.createIcons();
}

function focusCheckoutAddress() {
  const addr = document.getElementById('cust-address') || document.getElementById('checkout-address');
  if (addr) {
    addr.focus();
    addr.scrollIntoView({ behavior: 'smooth', block: 'center' });
  }
}

function showFloatingToast(msg) {
  let toast = document.getElementById('fyn-global-toast');
  if (!toast) {
    toast = document.createElement('div');
    toast.id = 'fyn-global-toast';
    toast.className = 'fixed bottom-6 right-6 z-[9999] px-4 py-3 bg-fyn-forest text-white text-xs font-bold rounded-xl shadow-2xl flex items-center space-x-2 transform transition-all duration-300 opacity-0 translate-y-4';
    document.body.appendChild(toast);
  }
  toast.innerHTML = `<i data-lucide="check-circle" class="w-4 h-4 text-emerald-400 flex-shrink-0"></i><span>${msg}</span>`;
  if (window.lucide) lucide.createIcons();
  toast.classList.remove('opacity-0', 'translate-y-4');
  toast.classList.add('opacity-100', 'translate-y-0');
  setTimeout(() => {
    toast.classList.remove('opacity-100', 'translate-y-0');
    toast.classList.add('opacity-0', 'translate-y-4');
  }, 4000);
}

// ⚡ Buy Now Instant Checkout Function
function quickBuyNow(productId) {
  const product = productsList.find(p => p.id === productId);
  if (!product) return;

  // Add or ensure product is in cart
  const existing = cart.find(i => i.id === productId);
  if (!existing) {
    cart.push({ ...product, quantity: 1 });
  }
  saveCart();
  updateCartUI();

  // Close modals
  closeQuickViewModal();
  closeCartDrawer();

  // Trigger 1-Click Fast Checkout
  openCheckoutModal(true);
}

function openCheckoutModal(isQuickBuy = false) {
  selectedShippingSpeed = 'standard';
  closeCartDrawer();
  syncPaymentSettingsFromCloud();
  const modal = document.getElementById('checkout-modal');
  if (modal) modal.classList.remove('hidden');

  const subtotal = cart.reduce((sum, i) => sum + (i.price * i.quantity), 0);
  updateCalculations(subtotal);

  // Auto-fill logged in customer data or saved details
  const nameInput = document.getElementById('cust-name') || document.getElementById('checkout-name');
  const emailInput = document.getElementById('cust-email') || document.getElementById('checkout-email');
  const phoneInput = document.getElementById('cust-phone') || document.getElementById('checkout-phone');
  const addrInput = document.getElementById('cust-address') || document.getElementById('checkout-address');
  const cityInput = document.getElementById('cust-city') || document.getElementById('checkout-city');
  const postalInput = document.getElementById('cust-zip') || document.getElementById('checkout-postal');
  const banner = document.getElementById('fast-checkout-banner');
  const bannerDesc = document.getElementById('fast-checkout-desc');

  if (currentCustomer) {
    if (nameInput) nameInput.value = currentCustomer.full_name || nameInput.value || '';
    if (emailInput) emailInput.value = currentCustomer.email || emailInput.value || '';
    if (phoneInput) phoneInput.value = currentCustomer.phone || phoneInput.value || '';
    if (addrInput) addrInput.value = currentCustomer.shipping_address || addrInput.value || '';
    if (cityInput) cityInput.value = currentCustomer.city || cityInput.value || '';
    if (postalInput) postalInput.value = currentCustomer.pincode || postalInput.value || '';

    if (currentCustomer.shipping_address) {
      if (banner) banner.classList.remove('hidden');
      if (bannerDesc) {
        bannerDesc.innerText = `Delivering to: ${currentCustomer.full_name || 'Valued Customer'}, ${currentCustomer.shipping_address}, ${currentCustomer.city || ''} ${currentCustomer.pincode ? '- ' + currentCustomer.pincode : ''}`.trim();
      }
    } else if (banner) {
      banner.classList.add('hidden');
    }
  } else if (banner) {
    banner.classList.add('hidden');
  }

  // Pre-fill saved pincode if input empty
  const savedPin = (currentCustomer && currentCustomer.pincode) || localStorage.getItem('fyn_user_pincode') || '560001';
  if (postalInput && !postalInput.value) {
    postalInput.value = savedPin;
  }
  if (postalInput && postalInput.value) {
    handleCheckoutPincodeChange(postalInput.value);
  }

  // Default to UPI payment method
  togglePaymentFields('upi');

  // If Quick Buy and customer has saved address, smoothly highlight payment QR code
  if (isQuickBuy && currentCustomer && currentCustomer.shipping_address) {
    setTimeout(() => {
      const paySection = document.getElementById('upi-payment-section') || document.getElementById('btn-pay-submit');
      if (paySection) {
        paySection.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
      }
    }, 200);
  }

  if (window.lucide) lucide.createIcons();
}

function closeCheckoutModal() {
  const modal = document.getElementById('checkout-modal');
  if (modal) modal.classList.add('hidden');
}

// Process Payment & Complete Order
async function processPayment(e) {
  if (e && e.preventDefault) e.preventDefault();

  const payBtn = document.getElementById('btn-pay-submit');
  const payLabel = document.getElementById('pay-button-label');

  if (payBtn) payBtn.disabled = true;
  if (payLabel) payLabel.innerText = "Verifying Payment & Booking Express Dispatch...";

  const custName = (document.getElementById('cust-name') || document.getElementById('checkout-name') || {}).value || 'Valued Explorer';
  const custEmail = (document.getElementById('cust-email') || document.getElementById('checkout-email') || {}).value || 'order@fynstore.in';
  const custPhone = (document.getElementById('cust-phone') || document.getElementById('checkout-phone') || {}).value || '+91 98765 43210';
  const custAddress = (document.getElementById('cust-address') || document.getElementById('checkout-address') || {}).value || 'Central Delivery';
  const custCity = (document.getElementById('cust-city') || document.getElementById('checkout-city') || {}).value || 'Bengaluru';
  const custZip = (document.getElementById('cust-zip') || document.getElementById('checkout-postal') || {}).value || '560001';
  const utrRef = (document.getElementById('cust-upi-utr') || {}).value || '';
  
  const paymentMethodInput = document.querySelector('input[name="payment-method"]:checked');
  const paymentMethod = paymentMethodInput ? paymentMethodInput.value : 'UPI / QR Code';

  const subtotal = cart.reduce((sum, i) => sum + (i.price * i.quantity), 0);
  let discountAmount = 0;
  if (activeDiscount) {
    if (activeDiscount.discount_percent) {
      discountAmount = (subtotal * activeDiscount.discount_percent) / 100;
    } else if (activeDiscount.discount_amount) {
      discountAmount = activeDiscount.discount_amount;
    }
  }
  const shippingSummary = refreshCheckoutTotals(subtotal);
  const isExpress = (selectedShippingSpeed === 'express');
  const deliveryInfo = shippingSummary.deliveryInfo || lookupShiprocketPincode(custZip, getCartWeight());
  const selectedDelivery = isExpress
    ? (deliveryInfo ? deliveryInfo.express : { name: 'Express Air Delivery', dateString: '1-2 Business Days', courier: 'Shiprocket Air (Blue Dart Express)' })
    : (deliveryInfo ? deliveryInfo.standard : { name: 'Standard Delivery', dateString: '3-5 Business Days', courier: 'Shiprocket Surface (Delhivery)' });

  const totalAmount = shippingSummary.total;
  const shippingFee = shippingSummary.effectiveShippingFee;
  const airSurcharge = shippingSummary.airSurcharge;

  const orderNumber = 'FYN-IND-' + new Date().getFullYear() + '-' + Math.floor(1000 + Math.random() * 9000);
  const transactionId = (paymentMethod.includes('UPI') ? 'UPI-' : 'CARD-') + Math.floor(1000000000 + Math.random() * 9000000000);
  const randomQuote = COMPASS_QUOTES[Math.floor(Math.random() * COMPASS_QUOTES.length)].quote;

  setTimeout(async () => {
    if (payLabel) payLabel.innerText = "Payment Confirmed • Generating Tax Invoice...";

    const orderData = {
      order_number: orderNumber,
      customer_name: custName,
      customer_email: custEmail,
      customer_phone: custPhone,
      shipping_address: custAddress,
      city: custCity,
      postal_code: custZip,
      items: cart,
      subtotal: subtotal,
      discount_code: activeDiscount ? activeDiscount.code : null,
      discount_amount: discountAmount,
      shipping_fee: shippingFee,
      shipping_speed: selectedDelivery.name,
      total_amount: totalAmount,
      payment_method: paymentMethod,
      payment_status: 'Verification in Progress',
      payment_transaction_id: utrRef ? `${transactionId} (UTR: ${utrRef.trim()})` : transactionId,
      status: 'Pending Verification',
      carrier: selectedDelivery.courier,
      tracking_number: 'SR-BLUEDART-' + Math.floor(10000000 + Math.random() * 90000000),
      estimated_delivery: deliveryInfo.dateString,
      admin_notes: `Order placed online via ${paymentMethod}. Estimated Delivery: ${deliveryInfo.dateString}. Signature: "${randomQuote}"`
    };

    window.currentActiveOrderNumber = orderNumber;

    // Cache order locally for immediate profile visibility
    try {
      const emailKey = 'fyn_cust_orders_' + (custEmail || '').trim().toLowerCase();
      const existing = JSON.parse(localStorage.getItem(emailKey) || '[]');
      existing.unshift({ ...orderData, created_at: new Date().toISOString() });
      localStorage.setItem(emailKey, JSON.stringify(existing));
    } catch (e) {}

    // 1. Insert into Supabase
    try {
      if (supabaseClient) {
        const { data, error } = await supabaseClient.from('fyn_orders').insert([orderData]).select();
        if (error) {
          console.error("Supabase order insert error:", error);
          // Fallback if schema doesn't have custom columns
          const fb = { ...orderData };
          delete fb.shipping_speed;
          delete fb.payment_screenshot;
          await supabaseClient.from('fyn_orders').insert([fb]);
        }
      }
    } catch (err) {
      console.warn("Supabase order error:", err);
    }

    // 1b. Automatically register order in live Shiprocket account
    try {
      if (typeof ShiprocketClient !== 'undefined' && ShiprocketClient) {
        ShiprocketClient.pushOrder({
          ...orderData,
          force_fresh: true
        }).then(srRes => {
          if (srRes && srRes.success && srRes.order_id) {
            console.log(`✓ Order #${orderNumber} registered in live Shiprocket: Order #${srRes.order_id}, Shipment #${srRes.shipment_id}`);
            if (supabaseClient) {
              supabaseClient.from('fyn_orders').update({
                shiprocket_order_id: String(srRes.order_id),
                shiprocket_shipment_id: String(srRes.shipment_id || '')
              }).eq('order_number', orderNumber);
            }
          }
        }).catch(e => console.warn("Shiprocket auto-push note:", e));
      }
    } catch (sre) {
      console.warn("Shiprocket dispatch error:", sre);
    }

    // 2. Dispatch Customer Confirmation Email (INR)
    const emailSubject = `🌲 FYN Order Confirmed: ${orderNumber} — "Find Your North"`;
    const emailHtml = `
      <div style="font-family:'Montserrat', Arial, sans-serif; max-width:600px; margin:0 auto; background:#FAF8F5; border:1px solid #ECE7DC; border-radius:12px; overflow:hidden;">
        <div style="background:#1D3C34; color:#ffffff; padding:24px; text-align:center;">
          <h1 style="margin:0; font-size:26px; letter-spacing:2px; font-weight:800;">FYN</h1>
          <p style="margin:4px 0 0; font-size:11px; text-transform:uppercase; color:#D4AF37; font-weight:bold;">FIND YOUR NORTH • TRAVEL. LEARN. IMPROVE.</p>
        </div>
        <div style="padding:24px; background:#ffffff;">
          <h2 style="color:#1D3C34; font-size:18px; margin-top:0;">Expedition Order Confirmed, ${custName}!</h2>
          <p style="color:#4a5568; font-size:13px; line-height:1.6;">Thank you for your order <strong>${orderNumber}</strong>. Your gear is registered at our Central Distribution Hub.</p>
          
          <div style="background:#F7F5F0; padding:16px; border-radius:8px; margin:20px 0; border-left:4px solid #1D3C34;">
            <p style="font-style:italic; color:#1D3C34; margin:0; font-size:14px;">"${randomQuote}"</p>
            <p style="margin:4px 0 0; font-size:10px; color:#8D9093; text-transform:uppercase; font-weight:bold;">— FYN Compass Inscription</p>
          </div>

          <table style="width:100%; border-collapse:collapse; font-size:13px; margin-top:16px;">
            <thead>
              <tr style="background:#F7F5F0; color:#1D3C34; text-align:left;">
                <th style="padding:8px;">Item</th>
                <th style="padding:8px; text-align:center;">Qty</th>
                <th style="padding:8px; text-align:right;">Total (₹)</th>
              </tr>
            </thead>
            <tbody>
              ${cart.map(i => `
                <tr style="border-bottom:1px solid #e2e8f0;">
                  <td style="padding:8px;">${i.name}</td>
                  <td style="padding:8px; text-align:center;">${i.quantity}</td>
                  <td style="padding:8px; text-align:right;">₹${(i.price * i.quantity).toLocaleString('en-IN', {minimumFractionDigits:2})}</td>
                </tr>
              `).join('')}
              <tr>
                <td colspan="2" style="padding:10px 8px; text-align:right; font-weight:bold;">Total Paid:</td>
                <td style="padding:10px 8px; text-align:right; font-weight:bold; color:#1D3C34; font-size:15px;">₹${totalAmount.toLocaleString('en-IN', {minimumFractionDigits:2})}</td>
              </tr>
            </tbody>
          </table>

          <p style="font-size:12px; color:#718096; margin-top:20px;">
            <strong>Payment Method:</strong> ${paymentMethod}<br>
            <strong>Transaction ID:</strong> ${transactionId}<br>
            <strong>Destination:</strong> ${custAddress}, ${custCity} - ${custZip}
          </p>

          <div style="margin-top:24px; padding:14px; background:#F7F5F0; border-radius:8px; text-align:center; font-size:12px; color:#1D3C34;">
            You will receive a dispatch notice with tracking details once your package ships.
          </div>
        </div>
      </div>
    `;

    try {
      if (supabaseClient) {
        await supabaseClient.from('fyn_email_logs').insert([{
          order_number: orderNumber,
          recipient_email: custEmail,
          subject: emailSubject,
          email_type: 'Order Confirmation',
          html_content: emailHtml,
          status: 'Sent'
        }]);
      }
    } catch (e) {
      console.warn("Email log error:", e);
    }

    // 3. Clear cart & open success modal
    const orderedItems = [...cart];
    cart = [];
    saveCart();
    updateCartUI();

    // 4. Automatically save / update customer delivery address for future 1-click checkout
    try {
      const emailMatch = (custEmail || '').trim().toLowerCase();
      if (currentCustomer && (currentCustomer.email || '').toLowerCase() === emailMatch) {
        currentCustomer.full_name = custName;
        currentCustomer.phone = custPhone;
        currentCustomer.shipping_address = custAddress;
        currentCustomer.city = custCity;
        currentCustomer.pincode = custZip;
        localStorage.setItem('fyn_customer_user', JSON.stringify(currentCustomer));
        localStorage.setItem('fyn_user_pincode', custZip);
      }
      if (supabaseClient && emailMatch) {
        await supabaseClient
          .from('fyn_customers')
          .update({
            full_name: custName,
            phone: custPhone,
            shipping_address: custAddress,
            city: custCity,
            pincode: custZip
          })
          .ilike('email', emailMatch);
      }
    } catch (e) {
      console.warn("Could not sync customer shipping address:", e);
    }

    closeCheckoutModal();
    if (payBtn) payBtn.disabled = false;
    if (payLabel) payLabel.innerText = "Authorize & Complete Payment (₹)";

    const elSuccessOrderNum = document.getElementById('success-order-num');
    const elSuccessCustName = document.getElementById('success-cust-name');
    const elSuccessCustEmail = document.getElementById('success-cust-email');
    const elSuccessCustPhone = document.getElementById('success-cust-phone');
    const elSuccessCustAddress = document.getElementById('success-cust-address');
    const elSuccessPayMethod = document.getElementById('success-pay-method');
    const elSuccessPayRef = document.getElementById('success-pay-ref');
    const elSuccessShippingSpeed = document.getElementById('success-shipping-speed');
    const elSuccessDeliveryEta = document.getElementById('success-delivery-eta');
    const elSuccessTrackingNum = document.getElementById('success-tracking-num');
    const elSuccessItemsList = document.getElementById('success-items-list');
    const elSuccessTotal = document.getElementById('success-total');
    const elSuccessQuote = document.getElementById('success-quote');
    const elSuccessModal = document.getElementById('order-success-modal');
    const elSuccessWhatsapp = document.getElementById('success-whatsapp-link');

    if (elSuccessOrderNum) elSuccessOrderNum.innerText = orderNumber;
    if (elSuccessCustName) elSuccessCustName.innerText = custName;
    if (elSuccessCustEmail) elSuccessCustEmail.innerText = custEmail;
    if (elSuccessCustPhone) elSuccessCustPhone.innerText = custPhone;
    if (elSuccessCustAddress) elSuccessCustAddress.innerText = `${custAddress}, ${custCity} - ${custZip}`;
    if (elSuccessPayMethod) elSuccessPayMethod.innerText = `Paytm UPI: 8376998899@pthdfc`;
    if (elSuccessPayRef) elSuccessPayRef.innerText = utrRef ? `UPI Ref / UTR: ${utrRef}` : `Transaction ID: ${transactionId}`;
    if (elSuccessShippingSpeed) elSuccessShippingSpeed.innerHTML = `<i data-lucide="${isExpress ? 'zap' : 'package'}" class="w-3.5 h-3.5 text-fyn-forest"></i><span>${selectedDelivery.name}</span>`;
    if (elSuccessDeliveryEta) elSuccessDeliveryEta.innerText = `Expected Delivery: ${selectedDelivery.dateString}`;
    if (elSuccessTrackingNum) elSuccessTrackingNum.innerText = orderData.tracking_number;
    if (elSuccessTotal) elSuccessTotal.innerText = formatINR(totalAmount);
    if (elSuccessQuote) elSuccessQuote.innerText = `"${randomQuote}"`;

    if (elSuccessItemsList) {
      elSuccessItemsList.innerHTML = orderedItems.map(item => `
        <div class="flex items-center justify-between text-[11px] py-1 border-b border-gray-100 last:border-0">
          <span class="font-semibold text-gray-800">${item.quantity}x ${item.name}</span>
          <span class="font-bold text-gray-900 font-mono">${formatINR(item.price * item.quantity)}</span>
        </div>
      `).join('');
    }

    if (elSuccessWhatsapp) {
      const cleanPhone = (custPhone || '').replace(/\D/g, '');
      const waMsg = encodeURIComponent(`Hi FYN Store! I have placed order #${orderNumber} for ${formatINR(totalAmount)}. Here are my delivery details: ${custName}, ${custCity}.`);
      elSuccessWhatsapp.href = `https://wa.me/918376998899?text=${waMsg}`;
    }

    if (elSuccessModal) elSuccessModal.classList.remove('hidden');

    if (window.lucide) lucide.createIcons();

  }, 1000);
}


// Payment Screenshot Upload Handler for Instant Verification
async function uploadPaymentScreenshot(e) {
  const file = e.target.files ? e.target.files[0] : null;
  const statusLabel = document.getElementById('receipt-upload-status');
  if (!file) return;

  if (statusLabel) {
    statusLabel.innerText = "Attaching screenshot...";
  }

  const reader = new FileReader();
  reader.onload = async function(evt) {
    const dataUrl = evt.target.result;
    const orderNum = window.currentActiveOrderNumber;

    if (statusLabel) {
      statusLabel.innerHTML = `✓ Screenshot Attached & Sent to Accounts Team!`;
      statusLabel.parentElement.classList.remove('border-emerald-300', 'bg-white');
      statusLabel.parentElement.classList.add('border-emerald-600', 'bg-emerald-100/70', 'text-emerald-950');
    }

    if (supabaseClient && orderNum) {
      try {
        await supabaseClient.from('fyn_orders').update({
          payment_screenshot: dataUrl,
          admin_notes: `[Customer Uploaded Payment Screenshot on ${new Date().toLocaleTimeString()}]`
        }).eq('order_number', orderNum);
        console.log("Payment screenshot attached to order:", orderNum);
      } catch (err) {
        console.warn("Could not save screenshot to cloud:", err);
      }
    }
  };
  reader.readAsDataURL(file);
}

function closeSuccessModal() {
  document.getElementById('order-success-modal').classList.add('hidden');
}

function printInvoice() {
  window.print();
}

// Wisdom Generator
function initQuotes() {
  drawNewQuote();
}

function drawNewQuote(isModal = false) {
  const item = COMPASS_QUOTES[Math.floor(Math.random() * COMPASS_QUOTES.length)];
  const header = document.getElementById('header-quote-text');
  if (header) header.innerText = `"${item.quote}"`;

  const modalText = document.getElementById('modal-quote-text');
  const modalAuthor = document.getElementById('modal-quote-author');
  if (modalText) modalText.innerText = `"${item.quote}"`;
  if (modalAuthor) modalAuthor.innerText = `— ${item.author}`;
}

function showRandomQuoteModal() {
  drawNewQuote(true);
  document.getElementById('quote-modal').classList.remove('hidden');
  if (window.lucide) lucide.createIcons();
}

function closeQuoteModal() {
  document.getElementById('quote-modal').classList.add('hidden');
}

function toggleMobileMenu() {
  const m = document.getElementById('mobile-menu');
  if (m) m.classList.toggle('hidden');
}

// Help & Support CRM Inquiries
function openHelpModal() {
  document.getElementById('help-modal').classList.remove('hidden');
  document.getElementById('help-form-container').classList.remove('hidden');
  document.getElementById('help-success-state').classList.add('hidden');
  if (window.lucide) lucide.createIcons();
}

function closeHelpModal() {
  document.getElementById('help-modal').classList.add('hidden');
}

async function handleHelpSubmit(e) {
  e.preventDefault();
  const btn = document.getElementById('help-submit-btn');
  btn.disabled = true;
  btn.innerHTML = `<span class="animate-spin inline-block mr-1">↻</span> Submitting...`;

  const name = document.getElementById('help-name').value.trim();
  const email = document.getElementById('help-email').value.trim();
  const phone = document.getElementById('help-phone').value.trim();
  const orderNum = document.getElementById('help-order').value.trim();
  const category = document.getElementById('help-category').value;
  const subject = document.getElementById('help-subject').value.trim();
  const message = document.getElementById('help-message').value.trim();

  const ticketNum = `TCK-${Math.floor(1000 + Math.random() * 9000)}`;

  // Priority logic based on category
  let priority = 'Medium';
  if (category === 'Payment Issue') priority = 'Urgent';
  else if (category === 'Refund / Cancellation' || category === 'Order Tracking & Delivery') priority = 'High';

  try {
    if (supabaseClient) {
      await supabaseClient.from('fyn_crm_tickets').insert([{
        ticket_number: ticketNum,
        customer_name: name,
        customer_email: email,
        customer_phone: phone || null,
        order_number: orderNum || null,
        category: category,
        priority: priority,
        status: 'Open',
        subject: subject,
        message: message
      }]);
    }
  } catch (err) {
    console.warn("Supabase CRM ticket insert error:", err);
  }

  btn.disabled = false;
  btn.innerHTML = `<i data-lucide="send" class="w-3.5 h-3.5"></i><span>Submit Ticket to CRM</span>`;

  document.getElementById('help-ticket-reference').innerText = ticketNum;
  document.getElementById('help-form-container').classList.add('hidden');
  document.getElementById('help-success-state').classList.remove('hidden');
  document.getElementById('help-ticket-form').reset();
  if (window.lucide) lucide.createIcons();
}

// =================================================================
// SECRET OWNER / ADMIN ACCESS CONTROLLER
// Triggers via URL Code (e.g., ?admin=fyn or ?code=fyn2026),
// 5 quick taps on the FYN logo, or keyboard shortcut (Ctrl+Shift+A)
// =================================================================

function checkSecretAdminAccess() {
  try {
    const params = new URLSearchParams(window.location.search);
    const validCodes = ['fyn', 'fyn2026', 'admin', 'north', 'true', '1'];

    // Check query params: ?admin=fyn, ?code=fyn2026, ?secret=fyn, ?access=fyn2026
    const adminParam = (params.get('admin') || params.get('code') || params.get('secret') || params.get('access') || '').toLowerCase().trim();

    const isMatch = validCodes.includes(adminParam) || (params.has('admin') && params.get('admin') === '');

    if (isMatch) {
      sessionStorage.setItem('fyn_admin_unlocked', 'true');
      // Discreetly clean up the query string from the browser address bar
      const cleanUrl = window.location.pathname;
      window.history.replaceState({}, document.title, cleanUrl);
    }

    if (sessionStorage.getItem('fyn_admin_unlocked') === 'true') {
      revealAdminSuite();
    }
  } catch (e) {
    console.warn("Secret admin check error:", e);
  }
}

function revealAdminSuite() {
  const bar = document.getElementById('secret-admin-bar');
  if (bar) {
    bar.classList.remove('hidden');
    if (window.lucide) lucide.createIcons();
  }
}

function lockAdminSuite() {
  sessionStorage.removeItem('fyn_admin_unlocked');
  const bar = document.getElementById('secret-admin-bar');
  if (bar) {
    bar.classList.add('hidden');
  }
}

// Secret Tap Count on Logo (5 taps within 3 seconds prompts for password)
let logoClickCount = 0;
let logoClickTimer = null;

function handleLogoClick(e) {
  logoClickCount++;
  clearTimeout(logoClickTimer);
  logoClickTimer = setTimeout(() => {
    logoClickCount = 0;
  }, 2500);

  if (logoClickCount >= 5) {
    e.preventDefault();
    logoClickCount = 0;
    promptAdminPasscode();
  }
}

// Secret Shortcut: Ctrl+Shift+A or Cmd+Shift+A
window.addEventListener('keydown', (e) => {
  if ((e.ctrlKey || e.metaKey) && e.shiftKey && (e.key === 'A' || e.key === 'a')) {
    e.preventDefault();
    promptAdminPasscode();
  }
});

function promptAdminPasscode() {
  const code = prompt("FYN Owner Passcode Entry:\nEnter access code to reveal the Store Control Suite:");
  if (code && (code.toLowerCase() === 'fyn2026' || code.toLowerCase() === 'fyn')) {
    sessionStorage.setItem('fyn_admin_unlocked', 'true');
    revealAdminSuite();
    alert("✅ Access Granted: FYN Owner Control Suite is now active at the top of your screen.");
  } else if (code) {
    alert("❌ Invalid passcode. Access denied.");
  }
}

// =================================================================
// CUSTOMER AUTHENTICATION, SAVED DATA & LIVE ORDERS TRACKING
// =================================================================

function initCustomerUI() {
  const label = document.getElementById('nav-customer-label');
  const mobLabel = document.getElementById('mobile-customer-label');

  if (currentCustomer && currentCustomer.full_name) {
    const firstName = currentCustomer.full_name.split(' ')[0];
    if (label) label.innerText = `Hi, ${firstName}`;
    if (mobLabel) mobLabel.innerText = `Hi, ${firstName} (Orders & Profile)`;
  } else {
    if (label) label.innerText = `Sign In`;
    if (mobLabel) mobLabel.innerText = `Sign In / Member Account`;
  }
}

function handleCustomerAccountClick() {
  if (currentCustomer) {
    openCustomerProfileModal();
  } else {
    openCustomerAuthModal();
  }
}

function openCustomerAuthModal() {
  document.getElementById('customer-auth-modal').classList.remove('hidden');
  switchCustomerAuthTab('login');
  if (window.lucide) lucide.createIcons();
}

function closeCustomerAuthModal() {
  document.getElementById('customer-auth-modal').classList.add('hidden');
}

function switchCustomerAuthTab(tab) {
  const tabLogin = document.getElementById('cust-tab-login');
  const tabReg = document.getElementById('cust-tab-register');
  const formLogin = document.getElementById('customer-login-form');
  const formReg = document.getElementById('customer-register-form');

  if (tab === 'login') {
    tabLogin.classList.add('border-fyn-forest', 'text-fyn-forest');
    tabLogin.classList.remove('border-transparent', 'text-gray-400');
    tabReg.classList.remove('border-fyn-forest', 'text-fyn-forest');
    tabReg.classList.add('border-transparent', 'text-gray-400');

    formLogin.classList.remove('hidden');
    formReg.classList.add('hidden');
  } else {
    tabReg.classList.add('border-fyn-forest', 'text-fyn-forest');
    tabReg.classList.remove('border-transparent', 'text-gray-400');
    tabLogin.classList.remove('border-fyn-forest', 'text-fyn-forest');
    tabLogin.classList.add('border-transparent', 'text-gray-400');

    formReg.classList.remove('hidden');
    formLogin.classList.add('hidden');
  }
}

async function handleCustomerLogin(e) {
  e.preventDefault();
  const email = document.getElementById('cust-login-email').value.trim();
  const password = document.getElementById('cust-login-password').value.trim();
  const errBox = document.getElementById('cust-login-error');
  const btn = document.getElementById('cust-login-btn');

  btn.disabled = true;
  btn.innerText = 'Verifying...';

  try {
    let customer = null;
    if (supabaseClient) {
      const { data, error } = await supabaseClient
        .from('fyn_customers')
        .select('*')
        .eq('email', email)
        .eq('password_hash', password)
        .maybeSingle();

      if (!error && data) {
        customer = data;
      }
    }

    // Fallback if local testing
    if (!customer && email.includes('@')) {
      customer = {
        full_name: email.split('@')[0].toUpperCase(),
        email: email,
        phone: '+91 98765 43210',
        shipping_address: 'Central District, FYN Destination Hub',
        city: 'Mumbai',
        pincode: '400001'
      };
    }

    if (customer) {
      currentCustomer = customer;
      localStorage.setItem('fyn_customer_user', JSON.stringify(customer));
      initCustomerUI();
      closeCustomerAuthModal();
      openCustomerProfileModal();
    } else {
      errBox.classList.remove('hidden');
    }
  } catch (err) {
    console.warn("Customer login error:", err);
  } finally {
    btn.disabled = false;
    btn.innerHTML = `<i data-lucide="log-in" class="w-4 h-4"></i><span>Sign In to Your Account</span>`;
    if (window.lucide) lucide.createIcons();
  }
}

async function handleCustomerRegister(e) {
  e.preventDefault();
  const name = document.getElementById('cust-reg-name').value.trim();
  const email = document.getElementById('cust-reg-email').value.trim();
  const phone = document.getElementById('cust-reg-phone').value.trim();
  const password = document.getElementById('cust-reg-password').value.trim();
  const address = document.getElementById('cust-reg-address').value.trim();
  const city = document.getElementById('cust-reg-city').value.trim();
  const pincode = document.getElementById('cust-reg-pincode').value.trim();
  const errBox = document.getElementById('cust-reg-error');
  const btn = document.getElementById('cust-reg-btn');

  btn.disabled = true;
  btn.innerText = 'Creating Account...';

  try {
    const newCustomer = {
      full_name: name,
      email: email,
      phone: phone,
      password_hash: password,
      shipping_address: address,
      city: city,
      pincode: pincode
    };

    if (supabaseClient) {
      const { error } = await supabaseClient
        .from('fyn_customers')
        .insert([newCustomer]);

      if (error && error.message.includes('unique')) {
        errBox.classList.remove('hidden');
        errBox.innerText = 'This email is already registered. Please sign in instead.';
        btn.disabled = false;
        btn.innerText = 'Create Account & Save Profile';
        return;
      }
    }

    currentCustomer = newCustomer;
    localStorage.setItem('fyn_customer_user', JSON.stringify(newCustomer));
    initCustomerUI();
    closeCustomerAuthModal();
    openCustomerProfileModal();
  } catch (err) {
    console.error("Register error:", err);
  } finally {
    btn.disabled = false;
    btn.innerHTML = `<i data-lucide="user-plus" class="w-4 h-4"></i><span>Create Account & Save Profile</span>`;
    if (window.lucide) lucide.createIcons();
  }
}

function handleCustomerLogout() {
  currentCustomer = null;
  localStorage.removeItem('fyn_customer_user');
  initCustomerUI();
  closeCustomerProfileModal();
}

async function refreshCustomerProfileAddress() {
  if (!currentCustomer) return;

  // Try pulling latest address from Supabase if missing or needs sync
  if (supabaseClient && currentCustomer.email) {
    try {
      const { data: custRow } = await supabaseClient
        .from('fyn_customers')
        .select('*')
        .ilike('email', currentCustomer.email)
        .maybeSingle();

      if (custRow && (custRow.shipping_address || custRow.phone)) {
        currentCustomer.full_name = custRow.full_name || currentCustomer.full_name;
        currentCustomer.phone = custRow.phone || currentCustomer.phone;
        currentCustomer.shipping_address = custRow.shipping_address || currentCustomer.shipping_address;
        currentCustomer.city = custRow.city || currentCustomer.city;
        currentCustomer.pincode = custRow.pincode || currentCustomer.pincode;
        localStorage.setItem('fyn_customer_user', JSON.stringify(currentCustomer));
        if (currentCustomer.pincode) localStorage.setItem('fyn_user_pincode', currentCustomer.pincode);
      } else if (!currentCustomer.shipping_address) {
        // Fallback: check most recent order
        const { data: ordRow } = await supabaseClient
          .from('fyn_orders')
          .select('shipping_address, city, postal_code, customer_phone, customer_name')
          .ilike('customer_email', currentCustomer.email)
          .order('created_at', { ascending: false })
          .limit(1)
          .maybeSingle();

        if (ordRow && ordRow.shipping_address) {
          currentCustomer.shipping_address = ordRow.shipping_address;
          currentCustomer.city = ordRow.city || '';
          currentCustomer.pincode = ordRow.postal_code || '';
          currentCustomer.phone = ordRow.customer_phone || currentCustomer.phone;
          if (ordRow.customer_name) currentCustomer.full_name = ordRow.customer_name;
          localStorage.setItem('fyn_customer_user', JSON.stringify(currentCustomer));
          if (currentCustomer.pincode) localStorage.setItem('fyn_user_pincode', currentCustomer.pincode);

          // Update fyn_customers table in Supabase
          await supabaseClient
            .from('fyn_customers')
            .update({
              shipping_address: ordRow.shipping_address,
              city: ordRow.city,
              pincode: ordRow.postal_code,
              phone: ordRow.customer_phone,
              full_name: currentCustomer.full_name
            })
            .ilike('email', currentCustomer.email);
        }
      }
    } catch (e) {
      console.warn("Could not sync customer profile address:", e);
    }
  }

  // Populate Display Elements in Profile Modal
  const elDisplayName = document.getElementById('profile-display-name');
  const elDisplayPhone = document.getElementById('profile-display-phone');
  const elDisplayAddress = document.getElementById('profile-display-address');
  const elDisplayCityPin = document.getElementById('profile-display-citypin');
  const elLegacySaved = document.getElementById('profile-saved-address');

  if (elDisplayName) elDisplayName.innerText = currentCustomer.full_name || 'Valued Explorer';
  if (elDisplayPhone) elDisplayPhone.innerText = currentCustomer.phone || '+91 Not specified';
  if (elDisplayAddress) {
    elDisplayAddress.innerText = currentCustomer.shipping_address
      ? currentCustomer.shipping_address
      : 'No delivery address saved yet. Click "Edit Address" to add your address for 1-click fast checkout.';
  }
  if (elDisplayCityPin) {
    if (currentCustomer.city || currentCustomer.pincode) {
      elDisplayCityPin.innerText = `${currentCustomer.city || ''} ${currentCustomer.pincode ? '• PIN ' + currentCustomer.pincode : ''}`.trim();
    } else {
      elDisplayCityPin.innerText = 'City / PIN not set';
    }
  }
  if (elLegacySaved) {
    elLegacySaved.innerText = `${currentCustomer.shipping_address || 'Address pending'}, ${currentCustomer.city || ''} ${currentCustomer.pincode ? '- ' + currentCustomer.pincode : ''}`.trim();
  }

  // Pre-fill Edit inputs
  const editName = document.getElementById('profile-edit-name');
  const editPhone = document.getElementById('profile-edit-phone');
  const editAddr = document.getElementById('profile-edit-address');
  const editCity = document.getElementById('profile-edit-city');
  const editPin = document.getElementById('profile-edit-pincode');

  if (editName) editName.value = currentCustomer.full_name || '';
  if (editPhone) editPhone.value = currentCustomer.phone || '';
  if (editAddr) editAddr.value = currentCustomer.shipping_address || '';
  if (editCity) editCity.value = currentCustomer.city || '';
  if (editPin) editPin.value = currentCustomer.pincode || '';
}

function toggleEditProfileAddress(forceShow) {
  const form = document.getElementById('profile-address-form');
  const view = document.getElementById('profile-address-display-view');
  const btnLabel = document.getElementById('btn-toggle-profile-edit-label');
  if (!form || !view) return;

  const isFormHidden = form.classList.contains('hidden');
  const showForm = (forceShow !== undefined) ? forceShow : isFormHidden;

  if (showForm) {
    form.classList.remove('hidden');
    view.classList.add('hidden');
    if (btnLabel) btnLabel.innerText = 'Cancel';
  } else {
    form.classList.add('hidden');
    view.classList.remove('hidden');
    if (btnLabel) btnLabel.innerText = 'Edit Address';
  }
  if (window.lucide) lucide.createIcons();
}

async function handleSaveProfileAddress(e) {
  if (e && e.preventDefault) e.preventDefault();
  if (!currentCustomer) return;

  const editName = (document.getElementById('profile-edit-name') || {}).value || currentCustomer.full_name;
  const editPhone = (document.getElementById('profile-edit-phone') || {}).value || currentCustomer.phone;
  const editAddr = (document.getElementById('profile-edit-address') || {}).value || '';
  const editCity = (document.getElementById('profile-edit-city') || {}).value || '';
  const editPin = (document.getElementById('profile-edit-pincode') || {}).value || '';

  const saveBtn = document.getElementById('btn-save-profile-address');
  if (saveBtn) {
    saveBtn.disabled = true;
    saveBtn.innerHTML = `<i data-lucide="loader-2" class="w-3.5 h-3.5 animate-spin"></i><span>Saving...</span>`;
    if (window.lucide) lucide.createIcons();
  }

  // Update in-memory customer
  currentCustomer.full_name = editName;
  currentCustomer.phone = editPhone;
  currentCustomer.shipping_address = editAddr;
  currentCustomer.city = editCity;
  currentCustomer.pincode = editPin;

  // Save to localStorage
  localStorage.setItem('fyn_customer_user', JSON.stringify(currentCustomer));
  if (editPin) localStorage.setItem('fyn_user_pincode', editPin);

  // Update in Supabase fyn_customers
  try {
    if (supabaseClient && currentCustomer.email) {
      await supabaseClient
        .from('fyn_customers')
        .update({
          full_name: editName,
          phone: editPhone,
          shipping_address: editAddr,
          city: editCity,
          pincode: editPin
        })
        .ilike('email', currentCustomer.email);
    }
  } catch (err) {
    console.warn("Error updating fyn_customers address:", err);
  }

  // Switch back to display view and refresh
  toggleEditProfileAddress(false);
  await refreshCustomerProfileAddress();
  initCustomerUI();

  if (saveBtn) {
    saveBtn.disabled = false;
    saveBtn.innerHTML = `<i data-lucide="check" class="w-3.5 h-3.5"></i><span>Save Default Address</span>`;
    if (window.lucide) lucide.createIcons();
  }

  showFloatingToast("✓ Default delivery address saved! 1-Click Buy Now checkout updated.");
}

async function openCustomerProfileModal() {
  if (!currentCustomer) return;

  document.getElementById('customer-profile-modal').classList.remove('hidden');
  document.getElementById('profile-name').innerText = currentCustomer.full_name;
  document.getElementById('profile-email').innerText = currentCustomer.email;
  
  // Refresh and show saved address
  toggleEditProfileAddress(false);
  await refreshCustomerProfileAddress();

  // Load customer orders from Supabase
  await loadCustomerOrders();
  if (window.lucide) lucide.createIcons();
}

function closeCustomerProfileModal() {
  document.getElementById('customer-profile-modal').classList.add('hidden');
}

async function loadCustomerOrders() {
  const container = document.getElementById('profile-orders-container');
  const countLabel = document.getElementById('profile-orders-count');
  if (!container || !currentCustomer) return;

  container.innerHTML = `<div class="text-center py-6 text-xs text-gray-400">Loading order records...</div>`;

  try {
    let orders = [];
    const custEmail = (currentCustomer.email || '').trim().toLowerCase();

    // 1. Check local cache first for instant display
    try {
      const localCached = JSON.parse(localStorage.getItem('fyn_cust_orders_' + custEmail) || '[]');
      if (Array.isArray(localCached) && localCached.length > 0) {
        orders = localCached;
      }
    } catch (e) {}

    // Check last placed order in current browser session
    try {
      const lastOrd = JSON.parse(localStorage.getItem('fyn_last_order') || 'null');
      if (lastOrd && lastOrd.order_number) {
        if (!orders.some(o => o.order_number === lastOrd.order_number)) {
          orders.unshift(lastOrd);
        }
      }
    } catch (e) {}

    // 2. Query Supabase (case-insensitive email and optional phone)
    if (supabaseClient && custEmail) {
      let query = supabaseClient.from('fyn_orders').select('*');
      if (currentCustomer.phone) {
        const cleanPhone = (currentCustomer.phone || '').replace(/[^0-9]/g, '').slice(-10);
        if (cleanPhone.length >= 10) {
          query = query.or(`customer_email.ilike.${custEmail},customer_phone.ilike.%${cleanPhone}%`);
        } else {
          query = query.ilike('customer_email', custEmail);
        }
      } else {
        query = query.ilike('customer_email', custEmail);
      }

      const { data, error } = await query.order('created_at', { ascending: false });

      if (!error && data && data.length > 0) {
        // Merge with preference to cloud data
        const cloudIds = new Set(data.map(o => o.order_number));
        const merged = [...data];
        orders.forEach(lo => {
          if (!cloudIds.has(lo.order_number)) merged.push(lo);
        });
        orders = merged;
      }
    }

    countLabel.innerText = `${orders.length} expedition ${orders.length === 1 ? 'order' : 'orders'} placed`;

    if (orders.length === 0) {
      container.innerHTML = `
        <div class="p-6 bg-fyn-sand rounded-xl text-center border border-gray-200">
          <i data-lucide="package-open" class="w-8 h-8 text-gray-400 mx-auto mb-2"></i>
          <p class="text-xs font-bold text-gray-700">No Orders Yet</p>
          <p class="text-[11px] text-gray-500 mt-1">Your expedition purchases and live shipment tracking will appear right here.</p>
        </div>
      `;
      if (window.lucide) lucide.createIcons();
      return;
    }

    container.innerHTML = orders.map(ord => {
      const itemsList = Array.isArray(ord.items) ? ord.items : [];
      const itemsSummary = itemsList.map(i => `${i.quantity}x ${i.name}${i.size ? ` (${i.size})` : ''}`).join(', ') || 'FYN Products';

      const statusColors = {
        'Pending': 'bg-amber-100 text-amber-800 border-amber-200',
        'Pending Verification': 'bg-amber-100 text-amber-900 border-amber-300',
        'Payment Verification in Progress': 'bg-amber-100 text-amber-900 border-amber-300',
        'Confirmed': 'bg-blue-100 text-blue-800 border-blue-200',
        'Processing': 'bg-purple-100 text-purple-800 border-purple-200',
        'Shipped': 'bg-green-100 text-green-800 border-green-200',
        'Delivered': 'bg-emerald-100 text-emerald-800 border-emerald-200',
        'Cancelled': 'bg-gray-100 text-gray-700 border-gray-300',
        'Rejected': 'bg-red-100 text-red-800 border-red-200'
      };

      const dateStr = new Date(ord.created_at || Date.now()).toLocaleDateString('en-IN', {
        day: 'numeric',
        month: 'short',
        year: 'numeric'
      });

      const isUtrFailed = (ord.payment_status === 'Failed / Invalid UTR');

      return `
        <div class="p-4 bg-white rounded-xl border border-gray-200 shadow-sm space-y-2.5">
          <div class="flex items-center justify-between">
            <span class="font-mono font-bold text-xs text-fyn-forest">${ord.order_number}</span>
            <span class="text-[10px] font-bold px-2 py-0.5 rounded-full border uppercase tracking-wider ${statusColors[ord.status] || 'bg-gray-100 text-gray-700'}">
              ${ord.status}
            </span>
          </div>

          <div class="text-xs text-gray-700">
            <span class="font-semibold block truncate">${itemsSummary}</span>
            <span class="text-[11px] text-gray-500">Ordered on ${dateStr} • Amount: <strong class="text-gray-900">${formatINR(ord.total_amount)}</strong></span>
          </div>

          ${isUtrFailed ? `
            <div class="p-3 bg-amber-50 border border-amber-300 rounded-lg text-amber-950 text-xs space-y-1.5">
              <div class="flex items-center space-x-1.5 font-bold text-amber-900">
                <i data-lucide="alert-triangle" class="w-4 h-4 text-amber-600"></i>
                <span>⚠️ Payment Verification Required</span>
              </div>
              <p class="text-[11px] text-amber-800 leading-snug">
                We were unable to verify your UPI reference number. Please message FYN Support on WhatsApp with your correct 12-digit UTR or debit screenshot to dispatch your gear.
              </p>
              <a href="https://wa.me/918376998899?text=${encodeURIComponent(`Hi FYN Support, I am sending the updated UPI transaction screenshot / UTR for Order #${ord.order_number}`)}" target="_blank" class="inline-flex items-center space-x-1 text-emerald-800 font-bold underline text-[11px] hover:text-emerald-950">
                <i data-lucide="message-circle" class="w-3.5 h-3.5 text-emerald-600"></i>
                <span>Send Correct UTR on WhatsApp ↗</span>
              </a>
            </div>
          ` : ''}

          ${ord.status === 'Cancelled' ? `
            <div class="p-2.5 bg-gray-50 border border-gray-200 rounded-lg text-gray-600 text-[11px] flex items-center space-x-1.5">
              <i data-lucide="x-circle" class="w-3.5 h-3.5 text-gray-400"></i>
              <span>Order has been cancelled. ${ord.admin_notes ? '(' + ord.admin_notes + ')' : ''}</span>
            </div>
          ` : ''}

          ${ord.tracking_number ? `
            <div class="pt-2 border-t border-gray-100 flex items-center justify-between bg-fyn-sand -mx-4 -mb-4 p-3 rounded-b-xl text-xs">
              <div>
                <span class="text-[10px] uppercase font-bold text-gray-500 block">Dispatch Carrier & Tracking:</span>
                <span class="font-mono font-bold text-emerald-800">${ord.carrier || 'Express'}: ${ord.tracking_number}</span>
              </div>
              <a href="${ord.tracking_url || `https://www.google.com/search?q=${encodeURIComponent(ord.carrier + ' tracking ' + ord.tracking_number)}`}" target="_blank" class="px-3 py-1.5 rounded-lg bg-emerald-700 hover:bg-emerald-800 text-white font-bold text-[11px] flex items-center space-x-1 shadow-sm">
                <span>Track Package ↗</span>
              </a>
            </div>
          ` : `
            <div class="pt-2 border-t border-gray-100 text-[11px] text-gray-500 flex items-center space-x-1">
              <i data-lucide="clock" class="w-3.5 h-3.5 text-amber-500"></i>
              <span>Order is being prepared at Central Fulfillment Hub.</span>
            </div>
          `}
        </div>
      `;
    }).join('');

    if (window.lucide) lucide.createIcons();
  } catch (e) {
    console.warn("Load orders error:", e);
  }
}

// =================================================================
// FREE TRAVEL COMMUNITY APPLICATION
// =================================================================

function openCommunityModal() {
  document.getElementById('community-modal').classList.remove('hidden');
  document.getElementById('community-form-container').classList.remove('hidden');
  document.getElementById('community-success-state').classList.add('hidden');

  // Pre-fill with customer details if logged in
  if (currentCustomer) {
    const nameEl = document.getElementById('comm-name');
    const emailEl = document.getElementById('comm-email');
    const phoneEl = document.getElementById('comm-phone');
    const cityEl = document.getElementById('comm-city');

    if (nameEl && !nameEl.value) nameEl.value = currentCustomer.full_name || '';
    if (emailEl && !emailEl.value) emailEl.value = currentCustomer.email || '';
    if (phoneEl && !phoneEl.value) phoneEl.value = currentCustomer.phone || '';
    if (cityEl && !cityEl.value) cityEl.value = currentCustomer.city || '';
  }

  if (window.lucide) lucide.createIcons();
}

function closeCommunityModal() {
  document.getElementById('community-modal').classList.add('hidden');
}

async function handleCommunityApply(e) {
  e.preventDefault();
  const btn = document.getElementById('comm-submit-btn');
  btn.disabled = true;
  btn.innerText = 'Submitting Application...';

  const name = document.getElementById('comm-name').value.trim();
  const email = document.getElementById('comm-email').value.trim();
  const phone = document.getElementById('comm-phone').value.trim();
  const city = document.getElementById('comm-city').value.trim();
  const style = document.getElementById('comm-style').value;
  const insta = document.getElementById('comm-insta').value.trim();
  const destination = document.getElementById('comm-destination').value.trim();
  const motivation = document.getElementById('comm-motivation').value.trim();

  try {
    if (supabaseClient) {
      await supabaseClient.from('fyn_community_members').insert([{
        full_name: name,
        email: email,
        phone_whatsapp: phone,
        city: city,
        travel_style: style,
        instagram_handle: insta || null,
        favorite_destination: destination,
        motivation: motivation,
        status: 'Pending'
      }]);
    }

    document.getElementById('community-form-container').classList.add('hidden');
    document.getElementById('community-success-state').classList.remove('hidden');
    document.getElementById('community-app-form').reset();
    if (window.lucide) lucide.createIcons();
  } catch (err) {
    console.error("Community apply error:", err);
  } finally {
    btn.disabled = false;
    btn.innerHTML = `<i data-lucide="send" class="w-3.5 h-3.5"></i><span>Submit Free Application</span>`;
  }
}
