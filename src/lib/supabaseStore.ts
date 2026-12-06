import {
  AuditLogEntry,
  DeliveryDB,
  MenuItem,
  Order,
  Restaurant,
  User,
} from '../types/delivery';
import { saveDatabase, seedDatabase } from './deliveryStore';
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

function toUserRow(u: User): AppUserRow {
  return {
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
}

function fromUserRow(r: AppUserRow): User {
  return {
    id: r.id,
    user: r.login_id,
    pw: r.pw_hash,
    role: r.role,
    name: r.name,
    email: r.email,
    phone: r.phone,
    address: r.address ?? undefined,
    active: r.active,
    restaurantId: r.restaurant_id ?? undefined,
    lastLoginAt: r.last_login_at ?? undefined,
    loginCount: r.login_count ?? 0,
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
    name: r.name,
    cuisine: r.cuisine,
    city: r.city,
    area: r.area,
    deliveryTimeMins: r.delivery_time_mins,
    rating: Number(r.rating),
    minOrder: r.min_order,
    deliveryFee: r.delivery_fee,
    isOpen: r.is_open,
    bannerUrl: r.banner_url || '',
    description: r.description,
  };
}

function toMenuItemRow(m: MenuItem): MenuItemRow {
  return {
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
}

function fromMenuItemRow(r: MenuItemRow): MenuItem {
  return {
    id: r.id,
    restaurantId: r.restaurant_id,
    name: r.name,
    category: r.category,
    description: r.description,
    price: r.price,
    isVeg: r.is_veg,
    isAvailable: r.is_available,
    prepTimeMins: r.prep_time_mins,
    spiceLevel: r.spice_level,
    imageUrl: r.image_url ?? undefined,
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
    customerName: r.customer_name,
    customerPhone: r.customer_phone,
    deliveryAddress: r.delivery_address,
    restaurantId: r.restaurant_id,
    restaurantName: r.restaurant_name,
    items: r.items,
    subtotal: r.subtotal,
    deliveryFee: r.delivery_fee,
    tax: r.tax,
    total: r.total,
    paymentMethod: r.payment_method,
    status: r.status,
    notes: r.notes ?? undefined,
    placedAt: r.placed_at,
  };
}

export async function seedSupabaseDatabase(db: DeliveryDB): Promise<boolean> {
  const sb = await getSupabaseClient();
  if (!sb) return false;
  try {
    const uRes = await sb
      .from('app_users')
      .upsert(db.users.map(toUserRow), { onConflict: 'id', ignoreDuplicates: true });
    if (uRes.error) return false;

    const rRes = await sb
      .from('restaurants')
      .upsert(db.restaurants.map(toRestaurantRow), {
        onConflict: 'id',
        ignoreDuplicates: true,
      });
    if (rRes.error) return false;

    await Promise.all([
      sb
        .from('menu_items')
        .upsert(db.menuItems.map(toMenuItemRow), {
          onConflict: 'id',
          ignoreDuplicates: true,
        }),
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

    if (
      usersRes.error ||
      restRes.error ||
      menuRes.error ||
      ordersRes.error ||
      logRes.error
    ) {
      return null;
    }

    const userRows = (usersRes.data || []) as AppUserRow[];
    if (userRows.length === 0) {
      const seeded = seedDatabase();
      await seedSupabaseDatabase(seeded);
      saveDatabase(seeded);
      return seeded;
    }

    const nextDb: DeliveryDB = {
      users: userRows.map(fromUserRow),
      restaurants: ((restRes.data || []) as RestaurantRow[]).map(fromRestaurantRow),
      menuItems: ((menuRes.data || []) as MenuItemRow[]).map(fromMenuItemRow),
      orders: ((ordersRes.data || []) as OrderRow[]).map(fromOrderRow),
      log: (logRes.data || []) as AuditLogRow[],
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
    await sb.from('app_users').upsert(toUserRow(params.user), { onConflict: 'id' });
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

export async function syncMenuItemToSupabase(params: {
  item: MenuItem;
  audit?: AuditLogEntry;
}): Promise<void> {
  const sb = await getSupabaseClient();
  if (!sb) return;
  try {
    await Promise.all([
      sb.from('menu_items').upsert(toMenuItemRow(params.item), { onConflict: 'id' }),
      params.audit ? sb.from('audit_logs').insert(params.audit) : Promise.resolve(),
    ]);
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
