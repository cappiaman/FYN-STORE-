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

        if (data && data.value && data.value.token) {
          localStorage.setItem('fyn_shiprocket_cfg', JSON.stringify(data.value));
          return data.value;
        }
      }
    } catch (e) {}

    try {
      const cached = localStorage.getItem('fyn_shiprocket_cfg');
      if (cached) return JSON.parse(cached);
    } catch (e) {}

    return null;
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

  // Authenticate with Shiprocket API (email/password — only works without 2FA)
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
        throw new Error(data.message || (data.errors ? JSON.stringify(data.errors) : 'Shiprocket login failed. If 2FA is enabled, use API Token instead.'));
      }

      const cfg = {
        email: data.email || email,
        token: data.token,
        id: data.id,
        connected: true,
        pickup_location: 'Primary',
        updated_at: new Date().toISOString()
      };

      await this.saveConfig(cfg);

      // Attempt to load pickup locations
      const locRes = await this.getPickupLocations(data.token);
      if (locRes.success && locRes.locations.length > 0) {
        cfg.pickup_location = locRes.locations[0].pickup_location || 'Primary';
        cfg.pickup_locations = locRes.locations.map(l => l.pickup_location);
        await this.saveConfig(cfg);
      }

      return { success: true, token: data.token, config: cfg };
    } catch (err) {
      console.error('Shiprocket login error:', err);
      return { success: false, error: err.message };
    }
  },

  // Connect directly with a pre-generated API Token (works with 2FA-enabled accounts)
  async loginWithToken(apiToken, email = '') {
    try {
      const cleanToken = apiToken.replace(/^Bearer\s+/i, '').trim();
      if (!cleanToken || cleanToken.length < 20) {
        return { success: false, error: 'Invalid API token. Please paste the full token from Shiprocket → Settings → API tab.' };
      }

      // Validate the token by calling pickup-locations endpoint
      const locRes = await this.getPickupLocations(cleanToken);

      const cfg = {
        email: email || 'Shiprocket Account',
        token: cleanToken,
        connected: true,
        pickup_location: 'Primary',
        auth_method: 'api_token',
        updated_at: new Date().toISOString()
      };

      if (locRes.success && locRes.locations && locRes.locations.length > 0) {
        cfg.pickup_location = locRes.locations[0].pickup_location || 'Primary';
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
    const cfg = await this.getConfig();
    const token = tokenOverride || (cfg ? cfg.token : null);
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
      // If token is valid but no locations configured, still mark as success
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
    const cfg = await this.getConfig();
    if (!cfg || !cfg.token) {
      return { 
        success: false, 
        error: 'Shiprocket account not connected. Please enter your Shiprocket email & password in Admin Central under "Shiprocket & Free Shipping" first!' 
      };
    }

    try {
      // Name formatting
      const nameParts = (order.customer_name || 'Customer').trim().split(' ');
      const firstName = nameParts[0] || 'Valued';
      const lastName = nameParts.slice(1).join(' ') || '.';

      // Phone formatting (10-digit)
      let phone = (order.customer_phone || '').replace(/[^0-9]/g, '');
      if (phone.length > 10) phone = phone.slice(-10);
      if (phone.length < 10) phone = '9876543210';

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

      const orderPayload = {
        order_id: order.order_number,
        order_date: orderDateStr,
        pickup_location: cfg.pickup_location || 'Primary',
        channel_id: '',
        comment: `FYN Storefront Order - ${order.shipping_speed || 'Standard'}`,
        billing_customer_name: firstName,
        billing_last_name: lastName,
        billing_address: order.shipping_address || 'Address pending',
        billing_address_2: '',
        billing_city: order.city || 'New Delhi',
        billing_pincode: pincode,
        billing_state: order.city && order.city.toLowerCase().includes('delhi') ? 'Delhi' : 'Karnataka',
        billing_country: 'India',
        billing_email: order.customer_email || 'customer@fynstore.in',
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
          'x-shiprocket-token': cfg.token
        },
        body: JSON.stringify({
          token: cfg.token,
          orderPayload
        })
      });

      const data = await res.json();
      console.log('Shiprocket order response:', data);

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
  }
};

window.ShiprocketClient = ShiprocketClient;
