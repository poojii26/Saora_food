// import {
//   AuditLogEntry,
//   DeliveryDB,
//   MenuItem,
//   Order,
//   Restaurant,
//   User,
// } from '../types/delivery';
// import {
//   HERO_BANNER_IMAGE,
//   RESTAURANT_IMAGES,
//   reconcileSeededDemoUsers,
//   saveDatabase,
//   seedDatabase,
// } from './deliveryStore';
// import { getSupabaseClient } from './supabaseClient';

// interface AppUserRow {
//   id: string;
//   login_id: string;
//   pw_hash: string;
//   role: User['role'];
//   name: string;
//   email: string;
//   phone: string;
//   address: string | null;
//   active: boolean;
//   restaurant_id: string | null;
//   last_login_at: string | null;
//   login_count: number;
// }

// interface RestaurantRow {
//   id: string;
//   owner_id: string;
//   name: string;
//   cuisine: string;
//   city: string;
//   area: string;
//   delivery_time_mins: number;
//   rating: number;
//   min_order: number;
//   delivery_fee: number;
//   is_open: boolean;
//   banner_url: string | null;
//   description: string;
// }

// interface MenuItemRow {
//   id: string;
//   restaurant_id: string;
//   name: string;
//   category: string;
//   description: string;
//   price: number;
//   is_veg: boolean;
//   is_available: boolean;
//   prep_time_mins: number;
//   spice_level: MenuItem['spiceLevel'];
//   image_url: string | null;
// }

// interface OrderRow {
//   id: string;
//   customer_id: string;
//   customer_name: string;
//   customer_phone: string;
//   delivery_address: string;
//   restaurant_id: string;
//   restaurant_name: string;
//   items: Order['items'];
//   subtotal: number;
//   delivery_fee: number;
//   tax: number;
//   total: number;
//   payment_method: Order['paymentMethod'];
//   status: Order['status'];
//   notes: string | null;
//   placed_at: string;
// }

// interface AuditLogRow {
//   id: string;
//   ts: string;
//   role: AuditLogEntry['role'];
//   who: string;
//   act: string;
//   det: string;
// }

// function toUserRow(u: User): AppUserRow {
//   return {
//     id: u.id,
//     login_id: u.user,
//     pw_hash: u.pw,
//     role: u.role,
//     name: u.name,
//     email: u.email,
//     phone: u.phone,
//     address: u.address ?? null,
//     active: u.active,
//     restaurant_id: u.restaurantId ?? null,
//     last_login_at: u.lastLoginAt ?? null,
//     login_count: u.loginCount ?? 0,
//   };
// }

// function fromUserRow(r: AppUserRow): User {
//   return {
//     id: r.id,
//     user: r.login_id || r.email || r.id,
//     pw: r.pw_hash || '',
//     role: r.role || 'CUSTOMER',
//     name: r.name || 'User',
//     email: r.email || '',
//     phone: r.phone || '',
//     address: r.address ?? undefined,
//     active: r.active ?? true,
//     restaurantId: r.restaurant_id ?? undefined,
//     lastLoginAt: r.last_login_at ?? undefined,
//     loginCount: Number(r.login_count) || 0,
//   };
// }

// function toRestaurantRow(r: Restaurant): RestaurantRow {
//   return {
//     id: r.id,
//     owner_id: r.ownerId,
//     name: r.name,
//     cuisine: r.cuisine,
//     city: r.city,
//     area: r.area,
//     delivery_time_mins: r.deliveryTimeMins,
//     rating: r.rating,
//     min_order: r.minOrder,
//     delivery_fee: r.deliveryFee,
//     is_open: r.isOpen,
//     banner_url: r.bannerUrl,
//     description: r.description,
//   };
// }

// function fromRestaurantRow(r: RestaurantRow): Restaurant {
//   return {
//     id: r.id,
//     ownerId: r.owner_id,
//     name: r.name || 'Kitchen',
//     cuisine: r.cuisine || 'Local Kitchen',
//     city: r.city || 'Bengaluru',
//     area: r.area || 'Central',
//     deliveryTimeMins: Number(r.delivery_time_mins) || 30,
//     rating: Number(r.rating) || 4.5,
//     minOrder: Number(r.min_order) || 149,
//     deliveryFee: Number(r.delivery_fee) || 35,
//     isOpen: r.is_open ?? true,
//     bannerUrl:
//       r.banner_url || RESTAURANT_IMAGES[r.id] || HERO_BANNER_IMAGE,
//     description: r.description || 'Freshly prepared neighborhood kitchen.',
//   };
// }

// function toMenuItemRow(m: MenuItem): MenuItemRow {
//   return {
//     id: m.id,
//     restaurant_id: m.restaurantId,
//     name: m.name,
//     category: m.category,
//     description: m.description,
//     price: m.price,
//     is_veg: m.isVeg,
//     is_available: m.isAvailable,
//     prep_time_mins: m.prepTimeMins,
//     spice_level: m.spiceLevel,
//     image_url: m.imageUrl ?? null,
//   };
// }

// function fromMenuItemRow(r: MenuItemRow): MenuItem {
//   return {
//     id: r.id,
//     restaurantId: r.restaurant_id,
//     name: r.name || 'Dish',
//     category: r.category || 'Mains',
//     description: r.description || '',
//     price: Number(r.price) || 199,
//     isVeg: r.is_veg ?? true,
//     isAvailable: r.is_available ?? true,
//     prepTimeMins: Number(r.prep_time_mins) || 15,
//     spiceLevel: r.spice_level || 'Mild',
//     imageUrl: r.image_url ?? undefined,
//   };
// }

// function toOrderRow(o: Order): OrderRow {
//   return {
//     id: o.id,
//     customer_id: o.customerId,
//     customer_name: o.customerName,
//     customer_phone: o.customerPhone,
//     delivery_address: o.deliveryAddress,
//     restaurant_id: o.restaurantId,
//     restaurant_name: o.restaurantName,
//     items: o.items,
//     subtotal: o.subtotal,
//     delivery_fee: o.deliveryFee,
//     tax: o.tax,
//     total: o.total,
//     payment_method: o.paymentMethod,
//     status: o.status,
//     notes: o.notes ?? null,
//     placed_at: o.placedAt,
//   };
// }

// function fromOrderRow(r: OrderRow): Order {
//   return {
//     id: r.id,
//     customerId: r.customer_id,
//     customerName: r.customer_name || 'Customer',
//     customerPhone: r.customer_phone || '',
//     deliveryAddress: r.delivery_address || '',
//     restaurantId: r.restaurant_id,
//     restaurantName: r.restaurant_name || 'Kitchen',
//     items: Array.isArray(r.items) ? r.items : [],
//     subtotal: Number(r.subtotal) || 0,
//     deliveryFee: Number(r.delivery_fee) || 0,
//     tax: Number(r.tax) || 0,
//     total: Number(r.total) || 0,
//     paymentMethod: r.payment_method || 'UPI',
//     status: r.status || 'Placed',
//     notes: r.notes ?? undefined,
//     placedAt: r.placed_at || new Date().toISOString(),
//   };
// }

// export async function seedSupabaseDatabase(db: DeliveryDB): Promise<boolean> {
//   const sb = await getSupabaseClient();
//   if (!sb) return false;
//   try {
//     const uRes = await sb
//       .from('app_users')
//       .upsert(db.users.map(toUserRow), { onConflict: 'id', ignoreDuplicates: true });
//     if (uRes.error) return false;

//     const rRes = await sb
//       .from('restaurants')
//       .upsert(db.restaurants.map(toRestaurantRow), {
//         onConflict: 'id',
//         ignoreDuplicates: true,
//       });
//     if (rRes.error) return false;

//     await Promise.all([
//       sb
//         .from('menu_items')
//         .upsert(db.menuItems.map(toMenuItemRow), {
//           onConflict: 'id',
//           ignoreDuplicates: true,
//         }),
//       sb
//         .from('orders')
//         .upsert(db.orders.map(toOrderRow), {
//           onConflict: 'id',
//           ignoreDuplicates: true,
//         }),
//       sb
//         .from('audit_logs')
//         .upsert(db.log, { onConflict: 'id', ignoreDuplicates: true }),
//     ]);
//     return true;
//   } catch {
//     return false;
//   }
// }

// export async function loadDeliveryDBFromSupabase(): Promise<DeliveryDB | null> {
//   const sb = await getSupabaseClient();
//   if (!sb) return null;

//   try {
//     const [usersRes, restRes, menuRes, ordersRes, logRes] = await Promise.all([
//       sb.from('app_users').select('*'),
//       sb.from('restaurants').select('*').order('created_at', { ascending: true }),
//       sb.from('menu_items').select('*').order('created_at', { ascending: false }),
//       sb.from('orders').select('*').order('created_at', { ascending: false }),
//       sb
//         .from('audit_logs')
//         .select('*')
//         .order('created_at', { ascending: false })
//         .limit(120),
//     ]);

//     if (usersRes.error && restRes.error && menuRes.error) {
//       return null;
//     }

//     const seeded = seedDatabase();
//     const userRows = !usersRes.error ? ((usersRes.data || []) as AppUserRow[]) : [];
//     const restRows = !restRes.error ? ((restRes.data || []) as RestaurantRow[]) : [];
//     const menuRows = !menuRes.error ? ((menuRes.data || []) as MenuItemRow[]) : [];

//     if (userRows.length === 0 || restRows.length === 0 || menuRows.length === 0) {
//       await seedSupabaseDatabase(seeded);
//     }

//     const rawUsers =
//       userRows.length > 0 ? userRows.map(fromUserRow) : seeded.users;
//     const reconciled = reconcileSeededDemoUsers(rawUsers, seeded.users);

//     if (reconciled.changed && userRows.length > 0) {
//       const seededIds = new Set(seeded.users.map((u) => u.id));
//       const driftedRows = reconciled.users
//         .filter((u) => seededIds.has(u.id))
//         .map(toUserRow);
//       if (driftedRows.length > 0) {
//         void sb.from('app_users').upsert(driftedRows, { onConflict: 'id' });
//       }
//     }

//     const restaurants =
//       restRows.length > 0 ? restRows.map(fromRestaurantRow) : seeded.restaurants;
//     const menuItems =
//       menuRows.length > 0 ? menuRows.map(fromMenuItemRow) : seeded.menuItems;

//     const nextDb: DeliveryDB = {
//       users: reconciled.users,
//       restaurants,
//       menuItems,
//       orders:
//         !ordersRes.error && (ordersRes.data || []).length > 0
//           ? ((ordersRes.data || []) as OrderRow[]).map(fromOrderRow)
//           : seeded.orders,
//       log:
//         !logRes.error && (logRes.data || []).length > 0
//           ? ((logRes.data || []) as AuditLogRow[])
//           : seeded.log,
//     };

//     saveDatabase(nextDb);
//     return nextDb;
//   } catch {
//     return null;
//   }
// }

// export async function syncAuditEntryToSupabase(
//   entry: AuditLogEntry
// ): Promise<void> {
//   const sb = await getSupabaseClient();
//   if (!sb) return;
//   try {
//     await sb.from('audit_logs').insert(entry);
//   } catch {
//     // Non-blocking
//   }
// }

// export async function syncUserLoginToSupabase(params: {
//   userId: string;
//   lastLoginAt: string;
//   loginCount: number;
//   audit?: AuditLogEntry;
// }): Promise<void> {
//   const sb = await getSupabaseClient();
//   if (!sb) return;
//   try {
//     await Promise.all([
//       sb
//         .from('app_users')
//         .update({
//           last_login_at: params.lastLoginAt,
//           login_count: params.loginCount,
//         })
//         .eq('id', params.userId),
//       params.audit ? sb.from('audit_logs').insert(params.audit) : Promise.resolve(),
//     ]);
//   } catch {
//     // Non-blocking
//   }
// }

// export async function syncUserRegistrationToSupabase(params: {
//   user: User;
//   restaurant?: Restaurant;
//   audit?: AuditLogEntry;
// }): Promise<void> {
//   const sb = await getSupabaseClient();
//   if (!sb) return;
//   try {
//     await sb.from('app_users').upsert(toUserRow(params.user), { onConflict: 'id' });
//     if (params.restaurant) {
//       await sb
//         .from('restaurants')
//         .upsert(toRestaurantRow(params.restaurant), { onConflict: 'id' });
//     }
//     if (params.audit) {
//       await sb.from('audit_logs').insert(params.audit);
//     }
//   } catch {
//     // Non-blocking
//   }
// }

// export async function syncMenuItemToSupabase(params: {
//   item: MenuItem;
//   audit?: AuditLogEntry;
// }): Promise<void> {
//   const sb = await getSupabaseClient();
//   if (!sb) return;
//   try {
//     await Promise.all([
//       sb.from('menu_items').upsert(toMenuItemRow(params.item), { onConflict: 'id' }),
//       params.audit ? sb.from('audit_logs').insert(params.audit) : Promise.resolve(),
//     ]);
//   } catch {
//     // Non-blocking
//   }
// }

// export async function deleteMenuItemFromSupabase(params: {
//   itemId: string;
//   audit?: AuditLogEntry;
// }): Promise<void> {
//   const sb = await getSupabaseClient();
//   if (!sb) return;
//   try {
//     await Promise.all([
//       sb.from('menu_items').delete().eq('id', params.itemId),
//       params.audit ? sb.from('audit_logs').insert(params.audit) : Promise.resolve(),
//     ]);
//   } catch {
//     // Non-blocking
//   }
// }

// export async function syncRestaurantStatusToSupabase(params: {
//   restaurantId: string;
//   isOpen: boolean;
//   audit?: AuditLogEntry;
// }): Promise<void> {
//   const sb = await getSupabaseClient();
//   if (!sb) return;
//   try {
//     await Promise.all([
//       sb
//         .from('restaurants')
//         .update({ is_open: params.isOpen })
//         .eq('id', params.restaurantId),
//       params.audit ? sb.from('audit_logs').insert(params.audit) : Promise.resolve(),
//     ]);
//   } catch {
//     // Non-blocking
//   }
// }

// export async function syncOrderToSupabase(params: {
//   order: Order;
//   audit?: AuditLogEntry;
// }): Promise<void> {
//   const sb = await getSupabaseClient();
//   if (!sb) return;
//   try {
//     await Promise.all([
//       sb.from('orders').upsert(toOrderRow(params.order), { onConflict: 'id' }),
//       params.audit ? sb.from('audit_logs').insert(params.audit) : Promise.resolve(),
//     ]);
//   } catch {
//     // Non-blocking
//   }
// }

// export async function syncUserStatusToSupabase(params: {
//   userId: string;
//   active: boolean;
//   audit?: AuditLogEntry;
// }): Promise<void> {
//   const sb = await getSupabaseClient();
//   if (!sb) return;
//   try {
//     await Promise.all([
//       sb
//         .from('app_users')
//         .update({ active: params.active })
//         .eq('id', params.userId),
//       params.audit ? sb.from('audit_logs').insert(params.audit) : Promise.resolve(),
//     ]);
//   } catch {
//     // Non-blocking
//   }
// }

// export async function resetDeliveryDBInSupabase(db: DeliveryDB): Promise<void> {
//   const sb = await getSupabaseClient();
//   if (!sb) return;
//   try {
//     await Promise.all([
//       sb.from('audit_logs').delete().neq('id', ''),
//       sb.from('orders').delete().neq('id', ''),
//       sb.from('menu_items').delete().neq('id', ''),
//       sb.from('restaurants').delete().neq('id', ''),
//       sb.from('app_users').delete().neq('id', ''),
//     ]);
//     await seedSupabaseDatabase(db);
//   } catch {
//     // Non-blocking
//   }
// }

import {
  AuditLogEntry,
  CustomerHealthProfile,
  DeliveryDB,
  MenuItem,
  Order,
  Restaurant,
  User,
} from '../types/delivery';
import {
  HERO_BANNER_IMAGE,
  RESTAURANT_IMAGES,
  hydrateMenuItemsWithDefaults,
  loadDatabase,
  reconcileSeededDemoUsers,
  saveDatabase,
  seedDatabase,
} from './deliveryStore';
import { getSupabaseClient } from './supabaseClient';

interface AppUserRow {
  id: string;
  login_id: string;
  pw_hash: string;
  role: User['role'];
  name: string;
  email: string;
  phone: string;
  address: string | null;
  active: boolean;
  restaurant_id: string | null;
  health_profile?: CustomerHealthProfile | null;
  last_login_at: string | null;
  login_count: number;
}

interface RestaurantRow {
  id: string;
  owner_id: string;
  name: string;
  cuisine: string;
  city: string;
  area: string;
  delivery_time_mins: number;
  rating: number;
  min_order: number;
  delivery_fee: number;
  is_open: boolean;
  banner_url: string | null;
  description: string;
}

interface MenuItemRow {
  id: string;
  restaurant_id: string;
  name: string;
  category: string;
  description: string;
  price: number;
  is_veg: boolean;
  is_available: boolean;
  prep_time_mins: number;
  spice_level: MenuItem['spiceLevel'];
  image_url: string | null;
  allergens?: string[] | null;
  dietary_tags?: string[] | null;
  health_tags?: string[] | null;
  calories?: number | null;
}

interface OrderRow {
  id: string;
  customer_id: string;
  customer_name: string;
  customer_phone: string;
  delivery_address: string;
  restaurant_id: string;
  restaurant_name: string;
  items: Order['items'];
  subtotal: number;
  delivery_fee: number;
  tax: number;
  total: number;
  payment_method: Order['paymentMethod'];
  status: Order['status'];
  notes: string | null;
  placed_at: string;
}

interface AuditLogRow {
  id: string;
  ts: string;
  role: AuditLogEntry['role'];
  who: string;
  act: string;
  det: string;
}

function toUserRow(u: User, includeHealth = true): AppUserRow {
  const row: AppUserRow = {
    id: u.id,
    login_id: u.user,
    pw_hash: u.pw,
    role: u.role,
    name: u.name,
    email: u.email,
    phone: u.phone,
    address: u.address ?? null,
    active: u.active,
    restaurant_id: u.restaurantId ?? null,
    last_login_at: u.lastLoginAt ?? null,
    login_count: u.loginCount ?? 0,
  };
  if (includeHealth && u.healthProfile) {
    row.health_profile = u.healthProfile;
  }
  return row;
}

function fromUserRow(r: AppUserRow): User {
  return {
    id: r.id,
    user: r.login_id || r.email || r.id,
    pw: r.pw_hash || '',
    role: r.role || 'CUSTOMER',
    name: r.name || 'User',
    email: r.email || '',
    phone: r.phone || '',
    address: r.address ?? undefined,
    active: r.active ?? true,
    restaurantId: r.restaurant_id ?? undefined,
    healthProfile: r.health_profile ?? undefined,
    lastLoginAt: r.last_login_at ?? undefined,
    loginCount: Number(r.login_count) || 0,
  };
}

function toRestaurantRow(r: Restaurant): RestaurantRow {
  return {
    id: r.id,
    owner_id: r.ownerId,
    name: r.name,
    cuisine: r.cuisine,
    city: r.city,
    area: r.area,
    delivery_time_mins: r.deliveryTimeMins,
    rating: r.rating,
    min_order: r.minOrder,
    delivery_fee: r.deliveryFee,
    is_open: r.isOpen,
    banner_url: r.bannerUrl,
    description: r.description,
  };
}

function fromRestaurantRow(r: RestaurantRow): Restaurant {
  return {
    id: r.id,
    ownerId: r.owner_id,
    name: r.name || 'Kitchen',
    cuisine: r.cuisine || 'Local Kitchen',
    city: r.city || 'Bengaluru',
    area: r.area || 'Central',
    deliveryTimeMins: Number(r.delivery_time_mins) || 30,
    rating: Number(r.rating) || 4.5,
    minOrder: Number(r.min_order) || 149,
    deliveryFee: Number(r.delivery_fee) || 35,
    isOpen: r.is_open ?? true,
    bannerUrl:
      r.banner_url || RESTAURANT_IMAGES[r.id] || HERO_BANNER_IMAGE,
    description: r.description || 'Freshly prepared neighborhood kitchen.',
  };
}

function toMenuItemRow(m: MenuItem, includeDietary = true): MenuItemRow {
  const row: MenuItemRow = {
    id: m.id,
    restaurant_id: m.restaurantId,
    name: m.name,
    category: m.category,
    description: m.description,
    price: m.price,
    is_veg: m.isVeg,
    is_available: m.isAvailable,
    prep_time_mins: m.prepTimeMins,
    spice_level: m.spiceLevel,
    image_url: m.imageUrl ?? null,
  };
  if (includeDietary) {
    row.allergens = m.allergens ?? [];
    row.dietary_tags = m.dietaryTags ?? [];
    row.health_tags = m.healthTags ?? [];
    row.calories = m.calories ?? null;
  }
  return row;
}

function fromMenuItemRow(r: MenuItemRow): MenuItem {
  return {
    id: r.id,
    restaurantId: r.restaurant_id,
    name: r.name || 'Dish',
    category: r.category || 'Mains',
    description: r.description || '',
    price: Number(r.price) || 199,
    isVeg: r.is_veg ?? true,
    isAvailable: r.is_available ?? true,
    prepTimeMins: Number(r.prep_time_mins) || 15,
    spiceLevel: r.spice_level || 'Mild',
    imageUrl: r.image_url ?? undefined,
    allergens: Array.isArray(r.allergens) ? r.allergens : undefined,
    dietaryTags: Array.isArray(r.dietary_tags) ? r.dietary_tags : undefined,
    healthTags: Array.isArray(r.health_tags) ? r.health_tags : undefined,
    calories: r.calories !== null && r.calories !== undefined ? Number(r.calories) : undefined,
  };
}

function toOrderRow(o: Order): OrderRow {
  return {
    id: o.id,
    customer_id: o.customerId,
    customer_name: o.customerName,
    customer_phone: o.customerPhone,
    delivery_address: o.deliveryAddress,
    restaurant_id: o.restaurantId,
    restaurant_name: o.restaurantName,
    items: o.items,
    subtotal: o.subtotal,
    delivery_fee: o.deliveryFee,
    tax: o.tax,
    total: o.total,
    payment_method: o.paymentMethod,
    status: o.status,
    notes: o.notes ?? null,
    placed_at: o.placedAt,
  };
}

function fromOrderRow(r: OrderRow): Order {
  return {
    id: r.id,
    customerId: r.customer_id,
    customerName: r.customer_name || 'Customer',
    customerPhone: r.customer_phone || '',
    deliveryAddress: r.delivery_address || '',
    restaurantId: r.restaurant_id,
    restaurantName: r.restaurant_name || 'Kitchen',
    items: Array.isArray(r.items) ? r.items : [],
    subtotal: Number(r.subtotal) || 0,
    deliveryFee: Number(r.delivery_fee) || 0,
    tax: Number(r.tax) || 0,
    total: Number(r.total) || 0,
    paymentMethod: r.payment_method || 'UPI',
    status: r.status || 'Placed',
    notes: r.notes ?? undefined,
    placedAt: r.placed_at || new Date().toISOString(),
  };
}

export async function seedSupabaseDatabase(db: DeliveryDB): Promise<boolean> {
  const sb = await getSupabaseClient();
  if (!sb) return false;
  try {
    let uRes = await sb
      .from('app_users')
      .upsert(db.users.map((u) => toUserRow(u, true)), {
        onConflict: 'id',
        ignoreDuplicates: true,
      });
    if (uRes.error) {
      uRes = await sb
        .from('app_users')
        .upsert(db.users.map((u) => toUserRow(u, false)), {
          onConflict: 'id',
          ignoreDuplicates: true,
        });
    }
    if (uRes.error) return false;

    const rRes = await sb
      .from('restaurants')
      .upsert(db.restaurants.map(toRestaurantRow), {
        onConflict: 'id',
        ignoreDuplicates: true,
      });
    if (rRes.error) return false;

    const mRes = await sb
      .from('menu_items')
      .upsert(db.menuItems.map((m) => toMenuItemRow(m, true)), {
        onConflict: 'id',
        ignoreDuplicates: true,
      });
    if (mRes.error) {
      await sb
        .from('menu_items')
        .upsert(db.menuItems.map((m) => toMenuItemRow(m, false)), {
          onConflict: 'id',
          ignoreDuplicates: true,
        });
    }

    await Promise.all([
      sb
        .from('orders')
        .upsert(db.orders.map(toOrderRow), {
          onConflict: 'id',
          ignoreDuplicates: true,
        }),
      sb
        .from('audit_logs')
        .upsert(db.log, { onConflict: 'id', ignoreDuplicates: true }),
    ]);
    return true;
  } catch {
    return false;
  }
}

export async function loadDeliveryDBFromSupabase(): Promise<DeliveryDB | null> {
  const sb = await getSupabaseClient();
  if (!sb) return null;

  try {
    const [usersRes, restRes, menuRes, ordersRes, logRes] = await Promise.all([
      sb.from('app_users').select('*'),
      sb.from('restaurants').select('*').order('created_at', { ascending: true }),
      sb.from('menu_items').select('*').order('created_at', { ascending: false }),
      sb.from('orders').select('*').order('created_at', { ascending: false }),
      sb
        .from('audit_logs')
        .select('*')
        .order('created_at', { ascending: false })
        .limit(120),
    ]);

    if (usersRes.error && restRes.error && menuRes.error) {
      return null;
    }

    const seeded = seedDatabase();
    const userRows = !usersRes.error ? ((usersRes.data || []) as AppUserRow[]) : [];
    const restRows = !restRes.error ? ((restRes.data || []) as RestaurantRow[]) : [];
    const menuRows = !menuRes.error ? ((menuRes.data || []) as MenuItemRow[]) : [];

    if (userRows.length === 0 || restRows.length === 0 || menuRows.length === 0) {
      await seedSupabaseDatabase(seeded);
    }

    const localDb = loadDatabase();
    const localUserMap = new Map(localDb.users.map((u) => [u.id, u]));
    const localMenuMap = new Map(localDb.menuItems.map((m) => [m.id, m]));

    const rawUsers =
      userRows.length > 0
        ? userRows.map((row) => {
            const remoteUser = fromUserRow(row);
            const localUser = localUserMap.get(remoteUser.id);
            return {
              ...remoteUser,
              healthProfile: remoteUser.healthProfile ?? localUser?.healthProfile,
            };
          })
        : seeded.users;
    const reconciled = reconcileSeededDemoUsers(rawUsers, seeded.users);

    if (reconciled.changed && userRows.length > 0) {
      const seededIds = new Set(seeded.users.map((u) => u.id));
      const driftedRows = reconciled.users
        .filter((u) => seededIds.has(u.id))
        .map((u) => toUserRow(u, false));
      if (driftedRows.length > 0) {
        void sb.from('app_users').upsert(driftedRows, { onConflict: 'id' });
      }
    }

    const restaurants =
      restRows.length > 0 ? restRows.map(fromRestaurantRow) : seeded.restaurants;
    const rawMenuItems =
      menuRows.length > 0
        ? menuRows.map((row) => {
            const remoteItem = fromMenuItemRow(row);
            const localItem = localMenuMap.get(remoteItem.id);
            return {
              ...remoteItem,
              allergens: remoteItem.allergens ?? localItem?.allergens,
              dietaryTags: remoteItem.dietaryTags ?? localItem?.dietaryTags,
              healthTags: remoteItem.healthTags ?? localItem?.healthTags,
              ingredients: remoteItem.ingredients ?? localItem?.ingredients,
              calories: remoteItem.calories ?? localItem?.calories,
            };
          })
        : seeded.menuItems;
    const hydratedMenu = hydrateMenuItemsWithDefaults(rawMenuItems, seeded.menuItems);

    const nextDb: DeliveryDB = {
      users: reconciled.users,
      restaurants,
      menuItems: hydratedMenu.items,
      orders:
        !ordersRes.error && (ordersRes.data || []).length > 0
          ? ((ordersRes.data || []) as OrderRow[]).map(fromOrderRow)
          : seeded.orders,
      log:
        !logRes.error && (logRes.data || []).length > 0
          ? ((logRes.data || []) as AuditLogRow[])
          : seeded.log,
    };

    saveDatabase(nextDb);
    return nextDb;
  } catch {
    return null;
  }
}

export async function syncAuditEntryToSupabase(
  entry: AuditLogEntry
): Promise<void> {
  const sb = await getSupabaseClient();
  if (!sb) return;
  try {
    await sb.from('audit_logs').insert(entry);
  } catch {
    // Non-blocking
  }
}

export async function syncUserLoginToSupabase(params: {
  userId: string;
  lastLoginAt: string;
  loginCount: number;
  audit?: AuditLogEntry;
}): Promise<void> {
  const sb = await getSupabaseClient();
  if (!sb) return;
  try {
    await Promise.all([
      sb
        .from('app_users')
        .update({
          last_login_at: params.lastLoginAt,
          login_count: params.loginCount,
        })
        .eq('id', params.userId),
      params.audit ? sb.from('audit_logs').insert(params.audit) : Promise.resolve(),
    ]);
  } catch {
    // Non-blocking
  }
}

export async function syncUserRegistrationToSupabase(params: {
  user: User;
  restaurant?: Restaurant;
  audit?: AuditLogEntry;
}): Promise<void> {
  const sb = await getSupabaseClient();
  if (!sb) return;
  try {
    const res = await sb
      .from('app_users')
      .upsert(toUserRow(params.user, true), { onConflict: 'id' });
    if (res.error) {
      await sb
        .from('app_users')
        .upsert(toUserRow(params.user, false), { onConflict: 'id' });
    }
    if (params.restaurant) {
      await sb
        .from('restaurants')
        .upsert(toRestaurantRow(params.restaurant), { onConflict: 'id' });
    }
    if (params.audit) {
      await sb.from('audit_logs').insert(params.audit);
    }
  } catch {
    // Non-blocking
  }
}

export async function syncCustomerProfileToSupabase(params: {
  user: User;
  audit?: AuditLogEntry;
}): Promise<void> {
  const sb = await getSupabaseClient();
  if (!sb) return;
  try {
    const res = await sb
      .from('app_users')
      .update({
        phone: params.user.phone,
        address: params.user.address ?? null,
        health_profile: params.user.healthProfile ?? null,
      })
      .eq('id', params.user.id);
    if (res.error) {
      await sb
        .from('app_users')
        .update({
          phone: params.user.phone,
          address: params.user.address ?? null,
        })
        .eq('id', params.user.id);
    }
    if (params.audit) {
      await sb.from('audit_logs').insert(params.audit);
    }
  } catch {
    // Non-blocking
  }
}

export async function syncMenuItemToSupabase(params: {
  item: MenuItem;
  audit?: AuditLogEntry;
}): Promise<void> {
  const sb = await getSupabaseClient();
  if (!sb) return;
  try {
    const res = await sb
      .from('menu_items')
      .upsert(toMenuItemRow(params.item, true), { onConflict: 'id' });
    if (res.error) {
      await sb
        .from('menu_items')
        .upsert(toMenuItemRow(params.item, false), { onConflict: 'id' });
    }
    if (params.audit) {
      await sb.from('audit_logs').insert(params.audit);
    }
  } catch {
    // Non-blocking
  }
}

export async function deleteMenuItemFromSupabase(params: {
  itemId: string;
  audit?: AuditLogEntry;
}): Promise<void> {
  const sb = await getSupabaseClient();
  if (!sb) return;
  try {
    await Promise.all([
      sb.from('menu_items').delete().eq('id', params.itemId),
      params.audit ? sb.from('audit_logs').insert(params.audit) : Promise.resolve(),
    ]);
  } catch {
    // Non-blocking
  }
}

export async function syncRestaurantStatusToSupabase(params: {
  restaurantId: string;
  isOpen: boolean;
  audit?: AuditLogEntry;
}): Promise<void> {
  const sb = await getSupabaseClient();
  if (!sb) return;
  try {
    await Promise.all([
      sb
        .from('restaurants')
        .update({ is_open: params.isOpen })
        .eq('id', params.restaurantId),
      params.audit ? sb.from('audit_logs').insert(params.audit) : Promise.resolve(),
    ]);
  } catch {
    // Non-blocking
  }
}

export async function syncOrderToSupabase(params: {
  order: Order;
  audit?: AuditLogEntry;
}): Promise<void> {
  const sb = await getSupabaseClient();
  if (!sb) return;
  try {
    await Promise.all([
      sb.from('orders').upsert(toOrderRow(params.order), { onConflict: 'id' }),
      params.audit ? sb.from('audit_logs').insert(params.audit) : Promise.resolve(),
    ]);
  } catch {
    // Non-blocking
  }
}

export async function syncUserStatusToSupabase(params: {
  userId: string;
  active: boolean;
  audit?: AuditLogEntry;
}): Promise<void> {
  const sb = await getSupabaseClient();
  if (!sb) return;
  try {
    await Promise.all([
      sb
        .from('app_users')
        .update({ active: params.active })
        .eq('id', params.userId),
      params.audit ? sb.from('audit_logs').insert(params.audit) : Promise.resolve(),
    ]);
  } catch {
    // Non-blocking
  }
}

export async function resetDeliveryDBInSupabase(db: DeliveryDB): Promise<void> {
  const sb = await getSupabaseClient();
  if (!sb) return;
  try {
    await Promise.all([
      sb.from('audit_logs').delete().neq('id', ''),
      sb.from('orders').delete().neq('id', ''),
      sb.from('menu_items').delete().neq('id', ''),
      sb.from('restaurants').delete().neq('id', ''),
      sb.from('app_users').delete().neq('id', ''),
    ]);
    await seedSupabaseDatabase(db);
  } catch {
    // Non-blocking
  }
}

