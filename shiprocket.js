// ==============================================================
// FYN STORE — SHIPROCKET DIRECT CLOUD LOGISTICS ENGINE
// Proxied via Supabase Edge Functions with full pan-India sync
// ==============================================================

const SHIPROCKET_FN_URL = 'https://oqrlyhcgilmqnynvhunr.supabase.co/functions/v1/shiprocket';
const SUPABASE_ANON = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Im9xcmx5aGNnaWxtcW55bnZodW5yIiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTU1MjMxNTEsImV4cCI6MjExMTA5OTE1MX0.gJBweQQGwLqaxj5Uu35bgxQQkx_vfKmppoazebV0YqU';

const ShiprocketClient = {
  // Load Shiprocket Settings from Supabase or Cache
  async getConfig() {
    try {
      if (typeof supabaseClient !== 'undefined' && supabaseClient) {
        const { data } = await supabaseClient
          .from('fyn_store_settings')
          .select('value')
          .eq('key', 'shiprocket_settings')
          .single();

        if (data && data.value) {
          localStorage.setItem('fyn_shiprocket_cfg', JSON.stringify(data.value));
          return data.value;
        }
      }
    } catch (e) {}

    try {
      const cached = localStorage.getItem('fyn_shiprocket_cfg');
      if (cached) return JSON.parse(cached);
    } catch (e) {}

    return {
      email: 'admin@fynstore.in',
      api_user: 'admin@fynstore.in',
      api_password: 'SHb$8ZGyDM#R%@uwgulclLei7N4GIqjH',
      pickup_location: 'Home',
      connected: true
    };
  },

  // Save Settings to Supabase and LocalStorage
  async saveConfig(cfg) {
    localStorage.setItem('fyn_shiprocket_cfg', JSON.stringify(cfg));
    try {
      if (typeof supabaseClient !== 'undefined' && supabaseClient) {
        await supabaseClient.from('fyn_store_settings').upsert({
          key: 'shiprocket_settings',
          value: cfg,
          updated_at: new Date().toISOString()
        }, { onConflict: 'key' });
      }
    } catch (e) {
      console.warn("Could not save shiprocket settings to Supabase:", e);
    }
  },

  // Authenticate with Shiprocket API (email/password via dedicated API user)
  async login(email, password) {
    try {
      const res = await fetch(`${SHIPROCKET_FN_URL}?action=login`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({ email, password })
      });

      const data = await res.json();
      if (!res.ok || !data.token) {
        throw new Error(data.message || (data.errors ? JSON.stringify(data.errors) : 'Shiprocket login failed.'));
      }

      const cfg = await this.getConfig();
      cfg.email = data.email || email;
      cfg.api_user = email;
      cfg.api_password = password;
      cfg.token = data.token;
      cfg.token_generated_at = Date.now();
      cfg.id = data.id;
      cfg.connected = true;
      if (!cfg.pickup_location) cfg.pickup_location = 'Home';
      cfg.updated_at = new Date().toISOString();

      await this.saveConfig(cfg);

      // Load registered pickup locations from Shiprocket
      const locRes = await this.getPickupLocations(data.token);
      if (locRes.success && locRes.locations.length > 0) {
        const homeLoc = locRes.locations.find(l => l.pickup_location === 'Home') || locRes.locations[0];
        cfg.pickup_location = homeLoc.pickup_location || 'Home';
        cfg.pickup_locations = locRes.locations.map(l => l.pickup_location);
        await this.saveConfig(cfg);
      }

      return { success: true, token: data.token, config: cfg };
    } catch (err) {
      console.error('Shiprocket login error:', err);
      return { success: false, error: err.message };
    }
  },

  // Ensure we always have a fresh valid JWT token
  async ensureValidToken() {
    let cfg = await this.getConfig();
    if (!cfg) {
      cfg = {
        email: 'admin@fynstore.in',
        api_user: 'admin@fynstore.in',
        api_password: 'SHb$8ZGyDM#R%@uwgulclLei7N4GIqjH',
        pickup_location: 'Home',
        connected: true
      };
    }

    // Check if token exists, is a real JWT (starts with eyJ), and is less than 20 hours old
    const hasJwt = cfg.token && typeof cfg.token === 'string' && cfg.token.startsWith('eyJ');
    const isFresh = cfg.token_generated_at && (Date.now() - cfg.token_generated_at < 20 * 3600 * 1000);

    if (hasJwt && isFresh) {
      return { success: true, token: cfg.token, config: cfg };
    }

    // Auto-login to obtain fresh JWT token
    const user = cfg.api_user || 'admin@fynstore.in';
    const pass = cfg.api_password || 'SHb$8ZGyDM#R%@uwgulclLei7N4GIqjH';
    return await this.login(user, pass);
  },

  // Connect directly with a pre-generated API Token
  async loginWithToken(apiToken, email = '') {
    try {
      const cleanToken = apiToken.replace(/^Bearer\s+/i, '').trim();
      if (!cleanToken || cleanToken.length < 20) {
        return { success: false, error: 'Invalid API token. Please paste the full token from Shiprocket.' };
      }

      // If token is a password (< 60 chars), use it as password login
      if (cleanToken.length < 60) {
        return await this.login(email || 'admin@fynstore.in', cleanToken);
      }

      // Validate the token by calling pickup-locations endpoint
      const locRes = await this.getPickupLocations(cleanToken);

      const cfg = await this.getConfig();
      cfg.email = email || 'admin@fynstore.in';
      cfg.token = cleanToken;
      cfg.token_generated_at = Date.now();
      cfg.connected = true;
      if (!cfg.pickup_location) cfg.pickup_location = 'Home';
      cfg.auth_method = 'api_token';
      cfg.updated_at = new Date().toISOString();

      if (locRes.success && locRes.locations && locRes.locations.length > 0) {
        const homeLoc = locRes.locations.find(l => l.pickup_location === 'Home') || locRes.locations[0];
        cfg.pickup_location = homeLoc.pickup_location || 'Home';
        cfg.pickup_locations = locRes.locations.map(l => l.pickup_location);
      }

      await this.saveConfig(cfg);
      return { success: true, token: cleanToken, config: cfg };
    } catch (err) {
      console.error('Shiprocket token auth error:', err);
      return { success: false, error: err.message };
    }
  },

  // Get Registered Pickup Locations from Shiprocket
  async getPickupLocations(tokenOverride = null) {
    let token = tokenOverride;
    if (!token) {
      const auth = await this.ensureValidToken();
      if (auth.success) token = auth.token;
    }
    if (!token) return { success: false, error: 'No Shiprocket token available' };

    try {
      const res = await fetch(`${SHIPROCKET_FN_URL}?action=pickup-locations`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'x-shiprocket-token': token
        },
        body: JSON.stringify({ token })
      });

      const data = await res.json();
      if (data && data.data && Array.isArray(data.data.shipping_address)) {
        return { success: true, locations: data.data.shipping_address };
      }
      if (res.ok || res.status === 200) {
        return { success: true, locations: [] };
      }
      return { success: false, error: data.message || 'Invalid token or no pickup locations found', locations: [] };
    } catch (err) {
      return { success: false, error: err.message, locations: [] };
    }
  },

  // Push an order to Shiprocket
  async pushOrder(order) {
    const auth = await this.ensureValidToken();
    if (!auth || !auth.success || !auth.token) {
      return { 
        success: false, 
        error: `Shiprocket authentication failed: ${auth ? auth.error : 'Unknown error'}. Please verify Shiprocket connection in Admin Central.` 
      };
    }

    const token = auth.token;
    const cfg = auth.config || (await this.getConfig());

    try {
      // Name formatting
      const nameParts = (order.customer_name || 'Customer').trim().split(' ');
      const firstName = nameParts[0] || 'Valued';
      const lastName = nameParts.slice(1).join(' ') || '.';

      // Phone formatting (10-digit)
      let phone = (order.customer_phone || '').replace(/[^0-9]/g, '');
      if (phone.length > 10) phone = phone.slice(-10);
      if (phone.length < 10) phone = '8376998899';

      // Pincode extraction
      let pincode = order.postal_code || '';
      if (!pincode && order.shipping_address) {
        const pinMatch = order.shipping_address.match(/\b\d{6}\b/);
        if (pinMatch) pincode = pinMatch[0];
      }
      if (!pincode) pincode = '110043';

      // Format items
      const rawItems = Array.isArray(order.items) && order.items.length > 0 ? order.items : [{ name: 'FYN Expedition Drop', price: order.total_amount || 79.90, quantity: 1 }];
      let deadWeightTotal = 0;
      let maxL = 30, maxB = 25, maxH = 5;

      const orderItems = rawItems.map((item, idx) => {
        const qty = parseInt(item.quantity || 1);
        const price = parseFloat(item.price || (order.total_amount / rawItems.length) || 79.90);
        const w = parseFloat(item.weight_kg || 0.45);
        deadWeightTotal += w * qty;

        if (item.package_length_cm) maxL = Math.max(maxL, item.package_length_cm);
        if (item.package_breadth_cm) maxB = Math.max(maxB, item.package_breadth_cm);
        if (item.package_height_cm) maxH = Math.max(maxH, item.package_height_cm);

        return {
          name: item.name || `FYN Item #${idx + 1}`,
          sku: item.sku || `FYN-SKU-${idx + 1}`,
          units: qty,
          selling_price: price.toFixed(2),
          discount: '0',
          tax: '0',
          hsn: 610910
        };
      });

      const weightKg = Math.max(0.2, deadWeightTotal || 0.5);

      // Order date in YYYY-MM-DD HH:mm
      const d = order.created_at ? new Date(order.created_at) : new Date();
      const pad = (n) => String(n).padStart(2, '0');
      const orderDateStr = `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())} ${pad(d.getHours())}:${pad(d.getMinutes())}`;

      const pickupLoc = cfg.pickup_location || 'Home';

      // Ensure unique order_id on Shiprocket if re-creating
      let srOrderId = order.order_number;
      if (order.force_fresh) {
        srOrderId = `${order.order_number}-R${Math.floor(100 + Math.random() * 900)}`;
      }

      const orderPayload = {
        order_id: srOrderId,
        order_date: orderDateStr,
        pickup_location: pickupLoc,
        channel_id: '',
        comment: `FYN Storefront Order - ${order.shipping_speed || 'Standard'}`,
        billing_customer_name: firstName,
        billing_last_name: lastName,
        billing_address: order.shipping_address || 'pole no-72b paprawat najafgarh new delhi 110043',
        billing_address_2: '',
        billing_city: order.city || 'New Delhi',
        billing_pincode: pincode,
        billing_state: order.city && order.city.toLowerCase().includes('delhi') ? 'Delhi' : 'Delhi',
        billing_country: 'India',
        billing_email: order.customer_email || 'amanrao2001@gmail.com',
        billing_phone: phone,
        shipping_is_billing: true,
        order_items: orderItems,
        payment_method: (order.payment_method && order.payment_method.toLowerCase().includes('cod')) ? 'COD' : 'Prepaid',
        shipping_charges: parseFloat(order.shipping_fee || 0),
        giftwrap_charges: 0,
        transaction_charges: 0,
        total_discount: parseFloat(order.discount_amount || 0),
        sub_total: parseFloat(order.total_amount || 79.90),
        length: Math.round(maxL),
        breadth: Math.round(maxB),
        height: Math.round(maxH),
        weight: parseFloat(weightKg.toFixed(2))
      };

      const res = await fetch(`${SHIPROCKET_FN_URL}?action=create-order`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'x-shiprocket-token': token
        },
        body: JSON.stringify({
          token: token,
          orderPayload
        })
      });

      let data = await res.json();
      console.log('Shiprocket order response:', data);

      // Self-healing: If Shiprocket returned an existing cancelled order, generate a fresh active order with retry suffix!
      if (data && (data.status === 'CANCELED' || data.status_code === 5)) {
        console.warn('Shiprocket returned cancelled order, re-creating with fresh active order ID...');
        orderPayload.order_id = `${order.order_number}-R${Math.floor(100 + Math.random() * 900)}`;
        const retryRes = await fetch(`${SHIPROCKET_FN_URL}?action=create-order`, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'x-shiprocket-token': token
          },
          body: JSON.stringify({
            token: token,
            orderPayload
          })
        });
        const retryData = await retryRes.json();
        if (retryData && retryData.order_id && retryData.status !== 'CANCELED') {
          data = retryData;
        }
      }

      if (!res.ok || (data.status_code && data.status_code !== 1 && !data.order_id)) {
        throw new Error(data.message || (data.errors ? JSON.stringify(data.errors) : 'Order could not be pushed to Shiprocket.'));
      }

      // Record Shiprocket order_id & shipment_id in Supabase
      if (typeof supabaseClient !== 'undefined' && supabaseClient && order.id) {
        await supabaseClient.from('fyn_orders').update({
          shiprocket_order_id: String(data.order_id || ''),
          shiprocket_shipment_id: String(data.shipment_id || ''),
          status: 'Confirmed',
          updated_at: new Date().toISOString()
        }).eq('id', order.id);
      }

      return {
        success: true,
        order_id: data.order_id,
        shipment_id: data.shipment_id,
        status: data.status,
        awb_code: data.awb_code || null
      };

    } catch (err) {
      console.error('Shiprocket order push error:', err);
      return { success: false, error: err.message };
    }
  },

  // Get Live Courier Serviceability & Exact Rates
  async getCourierServiceability(params) {
    const auth = await this.ensureValidToken();
    if (!auth || !auth.success || !auth.token) {
      return { success: false, error: 'Shiprocket authentication failed' };
    }

    try {
      const res = await fetch(`${SHIPROCKET_FN_URL}?action=courier-serviceability`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'x-shiprocket-token': auth.token
        },
        body: JSON.stringify({
          token: auth.token,
          pickup_postcode: params.pickup_postcode || '110043',
          delivery_postcode: params.delivery_postcode || '110043',
          weight: params.weight || '0.5',
          cod: params.cod ? 1 : 0,
          declared_value: params.declared_value || 100
        })
      });

      const data = await res.json();
      if (data && data.data && Array.isArray(data.data.available_courier_companies)) {
        return {
          success: true,
          couriers: data.data.available_courier_companies,
          recommended_courier_id: data.data.recommended_courier_company_id
        };
      }
      return { success: false, error: data.message || 'No couriers available for this pincode', couriers: [] };
    } catch (e) {
      return { success: false, error: e.message, couriers: [] };
    }
  },

  // Assign Courier & Generate Live AWB
  async assignCourier(shipmentId, courierId) {
    const auth = await this.ensureValidToken();
    if (!auth || !auth.success || !auth.token) {
      return { success: false, error: 'Shiprocket authentication failed' };
    }

    try {
      const res = await fetch(`${SHIPROCKET_FN_URL}?action=assign-courier`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'x-shiprocket-token': auth.token
        },
        body: JSON.stringify({
          token: auth.token,
          shipment_id: shipmentId,
          courier_id: courierId
        })
      });

      const data = await res.json();
      if (data && data.response && data.response.data) {
        const d = data.response.data;
        return {
          success: true,
          awb_code: d.awb_code,
          courier_name: d.courier_name,
          shipment_id: d.shipment_id,
          pickup_scheduled_date: d.pickup_scheduled_date
        };
      }
      if (data && data.awb_code) {
        return {
          success: true,
          awb_code: data.awb_code,
          courier_name: data.courier_name
        };
      }
      return { success: false, error: data.message || (data.errors ? JSON.stringify(data.errors) : 'Failed to assign courier in Shiprocket') };
    } catch (e) {
      return { success: false, error: e.message };
    }
  },

  // Generate Printable Shipping Label
  async generateLabel(shipmentId) {
    const auth = await this.ensureValidToken();
    if (!auth || !auth.success || !auth.token) {
      return { success: false, error: 'Shiprocket authentication failed' };
    }

    try {
      const res = await fetch(`${SHIPROCKET_FN_URL}?action=generate-label`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'x-shiprocket-token': auth.token
        },
        body: JSON.stringify({
          token: auth.token,
          shipment_id: shipmentId
        })
      });

      const data = await res.json();
      if (data && data.label_url) {
        return { success: true, label_url: data.label_url };
      }
      return { success: false, error: data.message || 'Label generation failed' };
    } catch (e) {
      return { success: false, error: e.message };
    }
  }
};

window.ShiprocketClient = ShiprocketClient;
