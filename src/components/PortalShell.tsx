import { useState, type FormEvent } from 'react';
import {
  CheckCircle2,
  Clock,
  XCircle,
  Truck,
  ChefHat,
  Sun,
  Moon,
  LogOut,
  Plus,
  Minus,
  Trash2,
  ShoppingBag,
  Leaf,
  RefreshCw,
} from 'lucide-react';
import {
  CartItem,
  DeliveryDB,
  NewMenuItemInput,
  Order,
  OrderStatus,
  PaymentMethod,
  Role,
  SessionUser,
  SpiceLevel,
  SupabaseLoginEvent,
} from '../types/delivery';
import { HERO_BANNER_IMAGE, formatInr } from '../lib/deliveryStore';

interface PortalShellProps {
  db: DeliveryDB;
  me: SessionUser;
  tab: string;
  dark: boolean;
  supabaseEvents: SupabaseLoginEvent[];
  onChangeTab: (tab: string) => void;
  onToggleTheme: () => void;
  onLogout: () => void;
  onPlaceOrder: (params: {
    restaurantId: string;
    cartItems: CartItem[];
    deliveryAddress: string;
    paymentMethod: PaymentMethod;
    notes?: string;
  }) => boolean;
  onUpdateOrderStatus: (orderId: string, status: OrderStatus) => void;
  onAddMenuItem: (input: NewMenuItemInput) => boolean;
  onToggleMenuItem: (itemId: string) => void;
  onDeleteMenuItem: (itemId: string) => void;
  onToggleRestaurant: (restaurantId: string, isOpen: boolean) => void;
  onToggleUser: (userId: string) => void;
  onRefreshSupabaseEvents: () => void;
  onResetDemo: () => void;
  onShowOrder: (order: Order) => void;
}

const NAV: Record<Role, Array<[string, string]>> = {
  CUSTOMER: [
    ['home', 'Order food'],
    ['orders', 'My orders'],
  ],
  OWNER: [
    ['home', 'Kitchen overview'],
    ['listings', 'Food listings'],
    ['orders', 'Incoming orders'],
  ],
  ADMIN: [
    ['home', 'Operations'],
    ['users', 'User logins'],
    ['restaurants', 'Kitchens'],
    ['audit', 'Audit log'],
  ],
};

function StatusLabel({ status }: { status: string }) {
  if (status === 'Delivered' || status === 'Active' || status === 'Open' || status === 'Available') {
    return (
      <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#0a7a45] dark:text-[#4ade80]">
        <CheckCircle2 className="h-3.5 w-3.5 shrink-0" />
        {status}
      </span>
    );
  }
  if (status === 'Preparing') {
    return (
      <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#9a5b00] dark:text-[#f5bd5c]">
        <ChefHat className="h-3.5 w-3.5 shrink-0" />
        {status}
      </span>
    );
  }
  if (status === 'Out for Delivery') {
    return (
      <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#0f6b4b] dark:text-[#34d399]">
        <Truck className="h-3.5 w-3.5 shrink-0" />
        {status}
      </span>
    );
  }
  if (status === 'Placed') {
    return (
      <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#9a5b00] dark:text-[#f5bd5c]">
        <Clock className="h-3.5 w-3.5 shrink-0" />
        {status}
      </span>
    );
  }
  return (
    <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#a62619] dark:text-[#ff948a]">
      <XCircle className="h-3.5 w-3.5 shrink-0" />
      {status}
    </span>
  );
}

function StatCard({ label, value }: { label: string; value: string | number }) {
  return (
    <div className="rounded-xl border border-[#e2e6e1] bg-white px-5 py-4 dark:border-[#25302c] dark:bg-[#141a18]">
      <div className="text-xs font-medium text-[#4e5953] dark:text-[#9eb0a6]">
        {label}
      </div>
      <div className="font-display font-mono-tabular mt-1 text-2xl font-semibold text-[#141715] dark:text-[#edf2ef]">
        {value}
      </div>
    </div>
  );
}

export function PortalShell({
  db,
  me,
  tab,
  dark,
  supabaseEvents,
  onChangeTab,
  onToggleTheme,
  onLogout,
  onPlaceOrder,
  onUpdateOrderStatus,
  onAddMenuItem,
  onToggleMenuItem,
  onDeleteMenuItem,
  onToggleRestaurant,
  onToggleUser,
  onRefreshSupabaseEvents,
  onResetDemo,
  onShowOrder,
}: PortalShellProps) {
  // Customer ordering state
  const [selectedRestId, setSelectedRestId] = useState<string>(
    db.restaurants[0]?.id || 'REST-101'
  );
  const [vegFilter, setVegFilter] = useState(false);
  const [dishSearch, setDishSearch] = useState('');
  const [cart, setCart] = useState<CartItem[]>([]);
  const [deliveryAddress, setDeliveryAddress] = useState(me.address || '');
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>('UPI');
  const [orderNotes, setOrderNotes] = useState('');

  // Restaurant owner new food listing form state
  const ownerRestaurant =
    db.restaurants.find(
      (r) => r.id === me.restaurantId || r.ownerId === me.id
    ) || db.restaurants[0];

  const [dishName, setDishName] = useState('');
  const [dishCategory, setDishCategory] = useState('Mains');
  const [dishPrice, setDishPrice] = useState('295');
  const [dishPrepTime, setDishPrepTime] = useState('15');
  const [dishSpice, setDishSpice] = useState<SpiceLevel>('Mild');
  const [dishVeg, setDishVeg] = useState(true);
  const [dishDesc, setDishDesc] = useState('');

  // Admin user filter state
  const [roleFilter, setRoleFilter] = useState<'ALL' | Role>('ALL');
  const [userSearch, setUserSearch] = useState('');

  const navItems = NAV[me.role] || [];
  const activeTab = navItems.some(([k]) => k === tab) ? tab : 'home';

  // Customer helpers
  const activeRestaurant =
    db.restaurants.find((r) => r.id === selectedRestId) || db.restaurants[0];
  const restaurantDishes = db.menuItems.filter(
    (m) =>
      m.restaurantId === activeRestaurant?.id &&
      (!vegFilter || m.isVeg) &&
      (!dishSearch.trim() ||
        m.name.toLowerCase().includes(dishSearch.toLowerCase()) ||
        m.category.toLowerCase().includes(dishSearch.toLowerCase()))
  );

  const addToCart = (itemId: string) => {
    const item = db.menuItems.find((m) => m.id === itemId);
    if (!item || !item.isAvailable) return;

    setCart((prev) => {
      // Keep cart scoped to one kitchen at a time
      const differentRest =
        prev.length > 0 && prev[0].restaurantId !== item.restaurantId;
      const base = differentRest ? [] : prev;
      const existing = base.find((c) => c.menuItemId === item.id);
      if (existing) {
        return base.map((c) =>
          c.menuItemId === item.id ? { ...c, qty: c.qty + 1 } : c
        );
      }
      return [
        ...base,
        {
          menuItemId: item.id,
          restaurantId: item.restaurantId,
          name: item.name,
          price: item.price,
          qty: 1,
          isVeg: item.isVeg,
        },
      ];
    });
  };

  const updateCartQty = (itemId: string, delta: number) => {
    setCart((prev) =>
      prev
        .map((c) => (c.menuItemId === itemId ? { ...c, qty: c.qty + delta } : c))
        .filter((c) => c.qty > 0)
    );
  };

  const cartRestaurant =
    cart.length > 0
      ? db.restaurants.find((r) => r.id === cart[0].restaurantId)
      : activeRestaurant;
  const cartSubtotal = cart.reduce((sum, c) => sum + c.price * c.qty, 0);
  const cartDeliveryFee = cart.length > 0 ? cartRestaurant?.deliveryFee ?? 35 : 0;
  const cartTax = Math.round(cartSubtotal * 0.05);
  const cartTotal = cartSubtotal + cartDeliveryFee + cartTax;

  const handleCheckout = (e: FormEvent) => {
    e.preventDefault();
    if (!cartRestaurant) return;
    const ok = onPlaceOrder({
      restaurantId: cartRestaurant.id,
      cartItems: cart,
      deliveryAddress,
      paymentMethod,
      notes: orderNotes,
    });
    if (ok) {
      setCart([]);
      setOrderNotes('');
    }
  };

  const handleAddDishSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!ownerRestaurant) return;
    const ok = onAddMenuItem({
      restaurantId: ownerRestaurant.id,
      name: dishName,
      category: dishCategory,
      description: dishDesc,
      price: dishPrice,
      isVeg: dishVeg,
      prepTimeMins: dishPrepTime,
      spiceLevel: dishSpice,
    });
    if (ok) {
      setDishName('');
      setDishDesc('');
      setDishPrice('295');
    }
  };

  const myOrders = db.orders.filter((o) => o.customerId === me.id);
  const ownerMenuItems = ownerRestaurant
    ? db.menuItems.filter((m) => m.restaurantId === ownerRestaurant.id)
    : [];
  const ownerOrders = ownerRestaurant
    ? db.orders.filter((o) => o.restaurantId === ownerRestaurant.id)
    : [];
  const ownerRevenue = ownerOrders
    .filter((o) => o.status !== 'Cancelled')
    .reduce((sum, o) => sum + o.total, 0);

  const filteredUsers = db.users.filter((u) => {
    const roleMatch = roleFilter === 'ALL' || u.role === roleFilter;
    const q = userSearch.trim().toLowerCase();
    const textMatch =
      !q ||
      u.name.toLowerCase().includes(q) ||
      u.email.toLowerCase().includes(q) ||
      u.user.toLowerCase().includes(q) ||
      u.phone.toLowerCase().includes(q);
    return roleMatch && textMatch;
  });

  const totalPlatformRevenue = db.orders
    .filter((o) => o.status !== 'Cancelled')
    .reduce((sum, o) => sum + o.total, 0);

  return (
    <div className="min-h-screen">
      {/* Portal Top Bar */}
      <header className="no-print sticky top-0 z-20 border-b border-[#e2e6e1] bg-white/90 backdrop-blur-md dark:border-[#25302c] dark:bg-[#111715]/90">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-6 px-6 py-3.5">
          <div className="flex items-center gap-3 shrink-0">
            <span className="font-display text-lg font-semibold tracking-tight text-[#141715] whitespace-nowrap dark:text-[#edf2ef]">
              CraveLane
            </span>
            <span className="text-xs font-medium text-[#4e5953] whitespace-nowrap dark:text-[#9eb0a6]">
              ·{' '}
              {me.role === 'CUSTOMER'
                ? 'Customer'
                : me.role === 'OWNER'
                  ? 'Restaurant Owner'
                  : 'Admin'}
            </span>
          </div>

          <nav
            aria-label="Portal navigation"
            className="hidden items-center gap-1 md:flex"
          >
            {navItems.map(([key, label]) => (
              <button
                key={key}
                type="button"
                onClick={() => onChangeTab(key)}
                className={`rounded-lg px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                  activeTab === key
                    ? 'bg-[#0f6b4b] text-white dark:bg-[#34d399] dark:text-[#091510]'
                    : 'text-[#4e5953] hover:bg-[#eef1ee] hover:text-[#141715] dark:text-[#9eb0a6] dark:hover:bg-[#1e2824] dark:hover:text-[#edf2ef]'
                }`}
              >
                {label}
              </button>
            ))}
          </nav>

          <div className="flex items-center gap-2.5 shrink-0">
            <span className="hidden max-w-[140px] truncate text-xs font-medium text-[#4e5953] sm:inline dark:text-[#9eb0a6]">
              {me.name}
            </span>
            <button
              type="button"
              onClick={onToggleTheme}
              aria-label="Toggle color theme"
              className="rounded-lg border border-[#d6ddd8] p-2 text-[#4e5953] transition-colors hover:text-[#141715] dark:border-[#283530] dark:text-[#9eb0a6] dark:hover:text-[#edf2ef]"
            >
              {dark ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
            </button>
            <button
              type="button"
              onClick={onLogout}
              className="inline-flex items-center gap-1.5 rounded-lg border border-[#d6ddd8] px-3 py-1.5 text-xs font-medium text-[#141715] transition-colors hover:bg-[#eef1ee] whitespace-nowrap shrink-0 dark:border-[#283530] dark:text-[#edf2ef] dark:hover:bg-[#1e2824]"
            >
              <LogOut className="h-3.5 w-3.5" />
              Sign out
            </button>
          </div>
        </div>

        {/* Mobile Nav Strip */}
        <div className="flex gap-1 overflow-x-auto border-t border-[#e2e6e1] px-4 py-2 md:hidden dark:border-[#25302c]">
          {navItems.map(([key, label]) => (
            <button
              key={key}
              type="button"
              onClick={() => onChangeTab(key)}
              className={`rounded-lg px-3 py-1.5 text-xs font-medium whitespace-nowrap shrink-0 ${
                activeTab === key
                  ? 'bg-[#0f6b4b] text-white dark:bg-[#34d399] dark:text-[#091510]'
                  : 'text-[#4e5953] dark:text-[#9eb0a6]'
              }`}
            >
              {label}
            </button>
          ))}
        </div>
      </header>

      <main className="mx-auto max-w-6xl px-6 py-8">
        {/* ================= CUSTOMER PORTAL ================= */}
        {me.role === 'CUSTOMER' && activeTab === 'home' && (
          <div className="grid items-start gap-8 lg:grid-cols-12">
            <div className="grid gap-6 lg:col-span-8">
              <div>
                <h1 className="font-display text-2xl font-semibold text-[#141715] dark:text-[#edf2ef]">
                  Order from local kitchens
                </h1>
                <p className="mt-1 text-sm text-[#4e5953] dark:text-[#9eb0a6]">
                  Choose a restaurant, build your cart, and track delivery in real time.
                </p>
              </div>

              {/* Restaurant selector cards */}
              <div className="grid gap-3 sm:grid-cols-2">
                {db.restaurants.map((rest) => {
                  const selected = activeRestaurant?.id === rest.id;
                  return (
                    <button
                      key={rest.id}
                      type="button"
                      onClick={() => setSelectedRestId(rest.id)}
                      className={`flex items-center gap-3 rounded-xl border p-3 text-left transition-colors ${
                        selected
                          ? 'border-[#0f6b4b] bg-[#f2f8f5] dark:border-[#34d399] dark:bg-[#13241d]'
                          : 'border-[#e2e6e1] bg-white hover:border-[#b9c5be] dark:border-[#25302c] dark:bg-[#141a18]'
                      }`}
                    >
                      <img
                        src={rest.bannerUrl || HERO_BANNER_IMAGE}
                        alt={rest.name}
                        referrerPolicy="no-referrer"
                        onError={(e) => {
                          e.currentTarget.src = HERO_BANNER_IMAGE;
                        }}
                        className="h-14 w-16 rounded-lg object-cover shrink-0 bg-[#e8ece8]"
                      />
                      <div className="min-w-0">
                        <div className="flex items-center gap-2">
                          <span className="truncate font-display text-sm font-semibold text-[#141715] dark:text-[#edf2ef]">
                            {rest.name}
                          </span>
                          {!rest.isOpen && (
                            <span className="text-xs font-medium text-[#a62619] dark:text-[#ff948a]">
                              Closed
                            </span>
                          )}
                        </div>
                        <div className="truncate text-xs text-[#4e5953] dark:text-[#9eb0a6]">
                          {rest.cuisine} · {rest.area}
                        </div>
                        <div className="font-mono-tabular mt-0.5 text-xs text-[#4e5953] dark:text-[#9eb0a6]">
                          {rest.deliveryTimeMins} min · Min {formatInr(rest.minOrder)}
                        </div>
                      </div>
                    </button>
                  );
                })}
              </div>

              {/* Dish Filter Bar */}
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#e2e6e1] pb-4 dark:border-[#25302c]">
                <div>
                  <h2 className="font-display text-lg font-semibold text-[#141715] dark:text-[#edf2ef]">
                    {activeRestaurant?.name} Menu
                  </h2>
                  <p className="text-xs text-[#4e5953] dark:text-[#9eb0a6]">
                    {activeRestaurant?.description}
                  </p>
                </div>

                <div className="flex items-center gap-2">
                  <input
                    type="search"
                    value={dishSearch}
                    onChange={(e) => setDishSearch(e.target.value)}
                    placeholder="Filter dishes"
                    className="rounded-lg border border-[#d6ddd8] bg-white px-3 py-1.5 text-xs text-[#141715] dark:border-[#283530] dark:bg-[#141a18] dark:text-[#edf2ef]"
                  />
                  <button
                    type="button"
                    onClick={() => setVegFilter((v) => !v)}
                    className={`inline-flex items-center gap-1 rounded-lg border px-3 py-1.5 text-xs font-medium whitespace-nowrap shrink-0 ${
                      vegFilter
                        ? 'border-[#0f6b4b] bg-[#0f6b4b] text-white dark:border-[#34d399] dark:bg-[#34d399] dark:text-[#091510]'
                        : 'border-[#d6ddd8] bg-white text-[#141715] dark:border-[#283530] dark:bg-[#141a18] dark:text-[#edf2ef]'
                    }`}
                  >
                    <Leaf className="h-3.5 w-3.5" />
                    Veg
                  </button>
                </div>
              </div>

              {/* Dishes List */}
              <div className="grid gap-3">
                {restaurantDishes.map((dish) => {
                  const inCart = cart.find((c) => c.menuItemId === dish.id);
                  return (
                    <div
                      key={dish.id}
                      className="flex items-start justify-between gap-4 rounded-xl border border-[#e2e6e1] bg-white p-4 dark:border-[#25302c] dark:bg-[#141a18]"
                    >
                      <div className="min-w-0">
                        <div className="flex flex-wrap items-center gap-2 text-xs text-[#4e5953] dark:text-[#9eb0a6]">
                          <span className="font-semibold text-[#0f6b4b] dark:text-[#34d399]">
                            {dish.isVeg ? 'Veg' : 'Non-Veg'}
                          </span>
                          <span aria-hidden="true">·</span>
                          <span>{dish.category}</span>
                          <span aria-hidden="true">·</span>
                          <span>Spice: {dish.spiceLevel}</span>
                          <span aria-hidden="true">·</span>
                          <span>{dish.prepTimeMins} min</span>
                        </div>
                        <h3 className="mt-1 text-base font-semibold text-[#141715] dark:text-[#edf2ef]">
                          {dish.name}
                        </h3>
                        <p className="mt-1 text-xs leading-relaxed text-[#4e5953] dark:text-[#9eb0a6]">
                          {dish.description}
                        </p>
                      </div>

                      <div className="flex flex-col items-end gap-2 shrink-0">
                        <span className="font-mono-tabular text-sm font-semibold text-[#141715] dark:text-[#edf2ef]">
                          {formatInr(dish.price)}
                        </span>

                        {!dish.isAvailable || !activeRestaurant?.isOpen ? (
                          <span className="text-xs font-medium text-[#a62619] dark:text-[#ff948a]">
                            Unavailable
                          </span>
                        ) : inCart ? (
                          <div className="inline-flex items-center gap-2 rounded-lg border border-[#0f6b4b] px-2 py-1 dark:border-[#34d399]">
                            <button
                              type="button"
                              aria-label={`Decrease ${dish.name}`}
                              onClick={() => updateCartQty(dish.id, -1)}
                              className="p-0.5 text-[#0f6b4b] dark:text-[#34d399]"
                            >
                              <Minus className="h-3.5 w-3.5" />
                            </button>
                            <span className="font-mono-tabular min-w-[16px] text-center text-xs font-semibold">
                              {inCart.qty}
                            </span>
                            <button
                              type="button"
                              aria-label={`Increase ${dish.name}`}
                              onClick={() => updateCartQty(dish.id, 1)}
                              className="p-0.5 text-[#0f6b4b] dark:text-[#34d399]"
                            >
                              <Plus className="h-3.5 w-3.5" />
                            </button>
                          </div>
                        ) : (
                          <button
                            type="button"
                            onClick={() => addToCart(dish.id)}
                            className="inline-flex items-center gap-1 rounded-lg bg-[#0f6b4b] px-3.5 py-1.5 text-xs font-medium text-white transition-colors hover:bg-[#0b543b] whitespace-nowrap shrink-0 dark:bg-[#34d399] dark:text-[#091510]"
                          >
                            <Plus className="h-3.5 w-3.5" />
                            Add
                          </button>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Sticky Cart & Checkout Panel */}
            <aside className="lg:sticky lg:top-20 lg:col-span-4">
              <form
                onSubmit={handleCheckout}
                className="rounded-2xl border border-[#e2e6e1] bg-white p-5 dark:border-[#25302c] dark:bg-[#141a18]"
              >
                <div className="flex items-center justify-between border-b border-[#e2e6e1] pb-3 dark:border-[#25302c]">
                  <div className="flex items-center gap-2">
                    <ShoppingBag className="h-4 w-4 text-[#0f6b4b] dark:text-[#34d399]" />
                    <h2 className="font-display text-lg font-semibold text-[#141715] dark:text-[#edf2ef]">
                      Your order bag
                    </h2>
                  </div>
                  <span className="font-mono-tabular text-xs text-[#4e5953] dark:text-[#9eb0a6]">
                    {cart.reduce((s, c) => s + c.qty, 0)} items
                  </span>
                </div>

                {cart.length === 0 ? (
                  <p className="py-8 text-center text-xs text-[#4e5953] dark:text-[#9eb0a6]">
                    Add dishes from a kitchen menu to begin checkout.
                  </p>
                ) : (
                  <>
                    <p className="mt-3 text-xs font-medium text-[#0f6b4b] dark:text-[#34d399]">
                      Ordering from {cartRestaurant?.name}
                    </p>

                    <div className="mt-3 grid gap-2.5 border-b border-[#e2e6e1] pb-4 dark:border-[#25302c]">
                      {cart.map((item) => (
                        <div
                          key={item.menuItemId}
                          className="flex items-center justify-between gap-2 text-xs"
                        >
                          <div className="min-w-0">
                            <div className="truncate font-medium text-[#141715] dark:text-[#edf2ef]">
                              {item.name}
                            </div>
                            <div className="font-mono-tabular text-[#4e5953] dark:text-[#9eb0a6]">
                              {formatInr(item.price)} each
                            </div>
                          </div>
                          <div className="flex items-center gap-2 shrink-0">
                            <button
                              type="button"
                              onClick={() => updateCartQty(item.menuItemId, -1)}
                              className="rounded border border-[#d6ddd8] p-1 dark:border-[#283530]"
                            >
                              <Minus className="h-3 w-3" />
                            </button>
                            <span className="font-mono-tabular w-4 text-center font-medium">
                              {item.qty}
                            </span>
                            <button
                              type="button"
                              onClick={() => updateCartQty(item.menuItemId, 1)}
                              className="rounded border border-[#d6ddd8] p-1 dark:border-[#283530]"
                            >
                              <Plus className="h-3 w-3" />
                            </button>
                          </div>
                        </div>
                      ))}
                    </div>

                    <div className="mt-4 grid gap-3">
                      <div>
                        <label className="mb-1 block text-xs font-medium text-[#4e5953] dark:text-[#9eb0a6]">
                          Delivery address
                        </label>
                        <textarea
                          rows={2}
                          required
                          value={deliveryAddress}
                          onChange={(e) => setDeliveryAddress(e.target.value)}
                          placeholder="Street, apartment, landmark"
                          className="w-full rounded-lg border border-[#d6ddd8] bg-[#f7f7f5] px-3 py-2 text-xs text-[#141715] dark:border-[#283530] dark:bg-[#18211e] dark:text-[#edf2ef]"
                        />
                      </div>

                      <div>
                        <label className="mb-1 block text-xs font-medium text-[#4e5953] dark:text-[#9eb0a6]">
                          Payment method
                        </label>
                        <select
                          value={paymentMethod}
                          onChange={(e) =>
                            setPaymentMethod(e.target.value as PaymentMethod)
                          }
                          className="w-full rounded-lg border border-[#d6ddd8] bg-[#f7f7f5] px-3 py-2 text-xs text-[#141715] dark:border-[#283530] dark:bg-[#18211e] dark:text-[#edf2ef]"
                        >
                          <option value="UPI">UPI</option>
                          <option value="Card">Credit / Debit Card</option>
                          <option value="Cash on Delivery">Cash on Delivery</option>
                        </select>
                      </div>

                      <div>
                        <label className="mb-1 block text-xs font-medium text-[#4e5953] dark:text-[#9eb0a6]">
                          Kitchen or rider notes (optional)
                        </label>
                        <input
                          type="text"
                          value={orderNotes}
                          onChange={(e) => setOrderNotes(e.target.value)}
                          placeholder="e.g. Ring bell twice"
                          className="w-full rounded-lg border border-[#d6ddd8] bg-[#f7f7f5] px-3 py-2 text-xs text-[#141715] dark:border-[#283530] dark:bg-[#18211e] dark:text-[#edf2ef]"
                        />
                      </div>
                    </div>

                    <div className="mt-4 grid gap-1.5 border-t border-[#e2e6e1] pt-3 text-xs dark:border-[#25302c]">
                      <div className="flex justify-between text-[#4e5953] dark:text-[#9eb0a6]">
                        <span>Subtotal</span>
                        <span className="font-mono-tabular">{formatInr(cartSubtotal)}</span>
                      </div>
                      <div className="flex justify-between text-[#4e5953] dark:text-[#9eb0a6]">
                        <span>Delivery fee</span>
                        <span className="font-mono-tabular">
                          {formatInr(cartDeliveryFee)}
                        </span>
                      </div>
                      <div className="flex justify-between text-[#4e5953] dark:text-[#9eb0a6]">
                        <span>GST (5%)</span>
                        <span className="font-mono-tabular">{formatInr(cartTax)}</span>
                      </div>
                      <div className="mt-1 flex justify-between border-t border-[#e2e6e1] pt-2 text-sm font-semibold text-[#141715] dark:border-[#25302c] dark:text-[#edf2ef]">
                        <span>Total</span>
                        <span className="font-mono-tabular">{formatInr(cartTotal)}</span>
                      </div>
                    </div>

                    <button
                      type="submit"
                      className="mt-4 w-full rounded-lg bg-[#0f6b4b] px-4 py-2.5 text-sm font-medium text-white transition-colors hover:bg-[#0b543b] dark:bg-[#34d399] dark:text-[#091510]"
                    >
                      Place order · {formatInr(cartTotal)}
                    </button>
                  </>
                )}
              </form>
            </aside>
          </div>
        )}

        {me.role === 'CUSTOMER' && activeTab === 'orders' && (
          <div className="grid gap-6">
            <div>
              <h1 className="font-display text-2xl font-semibold text-[#141715] dark:text-[#edf2ef]">
                Your orders
              </h1>
              <p className="mt-1 text-sm text-[#4e5953] dark:text-[#9eb0a6]">
                Track kitchen preparation, rider dispatch, and download receipts.
              </p>
            </div>

            {myOrders.length === 0 ? (
              <div className="rounded-xl border border-[#e2e6e1] bg-white p-8 text-center dark:border-[#25302c] dark:bg-[#141a18]">
                <p className="text-sm text-[#4e5953] dark:text-[#9eb0a6]">
                  You have not placed any orders yet.
                </p>
                <button
                  type="button"
                  onClick={() => onChangeTab('home')}
                  className="mt-4 rounded-lg bg-[#0f6b4b] px-4 py-2 text-xs font-medium text-white dark:bg-[#34d399] dark:text-[#091510]"
                >
                  Browse kitchens
                </button>
              </div>
            ) : (
              <div className="grid gap-4">
                {myOrders.map((order) => (
                  <div
                    key={order.id}
                    className="rounded-xl border border-[#e2e6e1] bg-white p-5 dark:border-[#25302c] dark:bg-[#141a18]"
                  >
                    <div className="flex flex-wrap items-start justify-between gap-4">
                      <div>
                        <div className="flex items-center gap-3">
                          <span className="font-mono-tabular text-xs font-semibold text-[#4e5953] dark:text-[#9eb0a6]">
                            {order.id}
                          </span>
                          <StatusLabel status={order.status} />
                        </div>
                        <h3 className="font-display mt-1 text-lg font-semibold text-[#141715] dark:text-[#edf2ef]">
                          {order.restaurantName}
                        </h3>
                        <p className="mt-0.5 text-xs text-[#4e5953] dark:text-[#9eb0a6]">
                          {new Date(order.placedAt).toLocaleString()} · {order.paymentMethod}
                        </p>
                      </div>

                      <div className="flex items-center gap-3">
                        <span className="font-mono-tabular text-base font-semibold text-[#141715] dark:text-[#edf2ef]">
                          {formatInr(order.total)}
                        </span>
                        <button
                          type="button"
                          onClick={() => onShowOrder(order)}
                          className="rounded-lg border border-[#d6ddd8] px-3 py-1.5 text-xs font-medium text-[#141715] hover:bg-[#eef1ee] whitespace-nowrap shrink-0 dark:border-[#283530] dark:text-[#edf2ef] dark:hover:bg-[#1e2824]"
                        >
                          Receipt
                        </button>
                        {order.status === 'Placed' && (
                          <button
                            type="button"
                            onClick={() => onUpdateOrderStatus(order.id, 'Cancelled')}
                            className="rounded-lg border border-[#f5c2bd] px-3 py-1.5 text-xs font-medium text-[#a62619] hover:bg-[#fde8e6] whitespace-nowrap shrink-0 dark:border-[#5b231e] dark:text-[#ff948a]"
                          >
                            Cancel
                          </button>
                        )}
                      </div>
                    </div>

                    <div className="mt-3 border-t border-[#e2e6e1] pt-3 text-xs text-[#4e5953] dark:border-[#25302c] dark:text-[#9eb0a6]">
                      {order.items.map((i) => `${i.qty} × ${i.name}`).join(' · ')}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* ================= RESTAURANT OWNER PORTAL ================= */}
        {me.role === 'OWNER' && !ownerRestaurant && (
          <div className="rounded-xl border border-[#e2e6e1] bg-white p-8 text-center dark:border-[#25302c] dark:bg-[#141a18]">
            <h2 className="font-display text-lg font-semibold text-[#141715] dark:text-[#edf2ef]">
              No kitchen linked to this owner account
            </h2>
            <p className="mt-1 text-sm text-[#4e5953] dark:text-[#9eb0a6]">
              Sign out and register a new kitchen partner account, or restore baseline data from Admin.
            </p>
          </div>
        )}

        {me.role === 'OWNER' && activeTab === 'home' && ownerRestaurant && (
          <div className="grid gap-6">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div>
                <p className="text-xs font-medium text-[#4e5953] dark:text-[#9eb0a6]">
                  {ownerRestaurant.cuisine} · {ownerRestaurant.area}
                </p>
                <h1 className="font-display text-2xl font-semibold text-[#141715] dark:text-[#edf2ef]">
                  {ownerRestaurant.name}
                </h1>
              </div>

              <div className="flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={() =>
                    onToggleRestaurant(ownerRestaurant.id, !ownerRestaurant.isOpen)
                  }
                  className={`rounded-lg px-4 py-2 text-xs font-medium whitespace-nowrap shrink-0 ${
                    ownerRestaurant.isOpen
                      ? 'bg-[#0f6b4b] text-white dark:bg-[#34d399] dark:text-[#091510]'
                      : 'bg-[#a62619] text-white'
                  }`}
                >
                  {ownerRestaurant.isOpen ? 'Kitchen Open (Click to Close)' : 'Kitchen Closed (Click to Open)'}
                </button>
                <button
                  type="button"
                  onClick={() => onChangeTab('listings')}
                  className="rounded-lg border border-[#d6ddd8] bg-white px-4 py-2 text-xs font-medium text-[#141715] hover:bg-[#eef1ee] whitespace-nowrap shrink-0 dark:border-[#283530] dark:bg-[#141a18] dark:text-[#edf2ef]"
                >
                  + Add food listing
                </button>
              </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              <StatCard label="Listed dishes" value={ownerMenuItems.length} />
              <StatCard
                label="Active orders"
                value={
                  ownerOrders.filter(
                    (o) => o.status !== 'Delivered' && o.status !== 'Cancelled'
                  ).length
                }
              />
              <StatCard
                label="Delivered orders"
                value={ownerOrders.filter((o) => o.status === 'Delivered').length}
              />
              <StatCard label="Kitchen revenue" value={formatInr(ownerRevenue)} />
            </div>

            <div className="rounded-2xl border border-[#e2e6e1] bg-white p-5 dark:border-[#25302c] dark:bg-[#141a18]">
              <div className="flex items-center justify-between pb-3">
                <h2 className="font-display text-lg font-semibold text-[#141715] dark:text-[#edf2ef]">
                  Recent orders for {ownerRestaurant.name}
                </h2>
                <button
                  type="button"
                  onClick={() => onChangeTab('orders')}
                  className="text-xs font-medium text-[#0f6b4b] hover:underline dark:text-[#34d399]"
                >
                  Manage queue
                </button>
              </div>

              {ownerOrders.length === 0 ? (
                <p className="py-6 text-sm text-[#4e5953] dark:text-[#9eb0a6]">
                  No orders received yet.
                </p>
              ) : (
                <div className="overflow-x-auto">
                  <table className="w-full text-left text-xs">
                    <thead>
                      <tr className="border-b border-[#e2e6e1] text-[#4e5953] dark:border-[#25302c] dark:text-[#9eb0a6]">
                        <th className="pb-2.5 font-medium">Order</th>
                        <th className="pb-2.5 font-medium">Customer</th>
                        <th className="pb-2.5 font-medium">Items</th>
                        <th className="pb-2.5 font-medium">Amount</th>
                        <th className="pb-2.5 font-medium">Status</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[#eef1ee] dark:divide-[#1f2925]">
                      {ownerOrders.slice(0, 6).map((o) => (
                        <tr key={o.id}>
                          <td className="font-mono-tabular py-3 font-medium">{o.id}</td>
                          <td className="py-3">{o.customerName}</td>
                          <td className="py-3 text-[#4e5953] dark:text-[#9eb0a6]">
                            {o.items.map((i) => `${i.qty}× ${i.name}`).join(', ')}
                          </td>
                          <td className="font-mono-tabular py-3 font-medium">
                            {formatInr(o.total)}
                          </td>
                          <td className="py-3">
                            <StatusLabel status={o.status} />
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          </div>
        )}

        {me.role === 'OWNER' && activeTab === 'listings' && ownerRestaurant && (
          <div className="grid items-start gap-8 lg:grid-cols-12">
            <form
              onSubmit={handleAddDishSubmit}
              className="grid gap-4 rounded-2xl border border-[#e2e6e1] bg-white p-6 lg:col-span-5 dark:border-[#25302c] dark:bg-[#141a18]"
            >
              <div>
                <h2 className="font-display text-xl font-semibold text-[#141715] dark:text-[#edf2ef]">
                  Add food listing
                </h2>
                <p className="mt-1 text-xs text-[#4e5953] dark:text-[#9eb0a6]">
                  Publish a new dish directly to {ownerRestaurant.name}.
                </p>
              </div>

              <div>
                <label className="mb-1 block text-xs font-medium text-[#4e5953] dark:text-[#9eb0a6]">
                  Dish name
                </label>
                <input
                  type="text"
                  required
                  value={dishName}
                  onChange={(e) => setDishName(e.target.value)}
                  placeholder="e.g. Hyderabadi Chicken Biryani"
                  className="w-full rounded-lg border border-[#d6ddd8] bg-[#f7f7f5] px-3 py-2 text-sm text-[#141715] dark:border-[#283530] dark:bg-[#18211e] dark:text-[#edf2ef]"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="mb-1 block text-xs font-medium text-[#4e5953] dark:text-[#9eb0a6]">
                    Category
                  </label>
                  <input
                    type="text"
                    required
                    value={dishCategory}
                    onChange={(e) => setDishCategory(e.target.value)}
                    placeholder="Mains, Starters, Pizza"
                    className="w-full rounded-lg border border-[#d6ddd8] bg-[#f7f7f5] px-3 py-2 text-sm text-[#141715] dark:border-[#283530] dark:bg-[#18211e] dark:text-[#edf2ef]"
                  />
                </div>
                <div>
                  <label className="mb-1 block text-xs font-medium text-[#4e5953] dark:text-[#9eb0a6]">
                    Price (₹)
                  </label>
                  <input
                    type="number"
                    min={1}
                    max={25000}
                    required
                    value={dishPrice}
                    onChange={(e) => setDishPrice(e.target.value)}
                    className="w-full rounded-lg border border-[#d6ddd8] bg-[#f7f7f5] px-3 py-2 text-sm text-[#141715] dark:border-[#283530] dark:bg-[#18211e] dark:text-[#edf2ef]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-3 gap-3">
                <div>
                  <label className="mb-1 block text-xs font-medium text-[#4e5953] dark:text-[#9eb0a6]">
                    Prep (min)
                  </label>
                  <input
                    type="number"
                    min={3}
                    max={120}
                    required
                    value={dishPrepTime}
                    onChange={(e) => setDishPrepTime(e.target.value)}
                    className="w-full rounded-lg border border-[#d6ddd8] bg-[#f7f7f5] px-3 py-2 text-sm text-[#141715] dark:border-[#283530] dark:bg-[#18211e] dark:text-[#edf2ef]"
                  />
                </div>
                <div>
                  <label className="mb-1 block text-xs font-medium text-[#4e5953] dark:text-[#9eb0a6]">
                    Spice
                  </label>
                  <select
                    value={dishSpice}
                    onChange={(e) => setDishSpice(e.target.value as SpiceLevel)}
                    className="w-full rounded-lg border border-[#d6ddd8] bg-[#f7f7f5] px-3 py-2 text-sm text-[#141715] dark:border-[#283530] dark:bg-[#18211e] dark:text-[#edf2ef]"
                  >
                    <option value="None">None</option>
                    <option value="Mild">Mild</option>
                    <option value="Medium">Medium</option>
                    <option value="Hot">Hot</option>
                  </select>
                </div>
                <div>
                  <label className="mb-1 block text-xs font-medium text-[#4e5953] dark:text-[#9eb0a6]">
                    Dietary
                  </label>
                  <select
                    value={dishVeg ? 'veg' : 'nonveg'}
                    onChange={(e) => setDishVeg(e.target.value === 'veg')}
                    className="w-full rounded-lg border border-[#d6ddd8] bg-[#f7f7f5] px-3 py-2 text-sm text-[#141715] dark:border-[#283530] dark:bg-[#18211e] dark:text-[#edf2ef]"
                  >
                    <option value="veg">Veg</option>
                    <option value="nonveg">Non-Veg</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="mb-1 block text-xs font-medium text-[#4e5953] dark:text-[#9eb0a6]">
                  Description
                </label>
                <textarea
                  rows={3}
                  required
                  value={dishDesc}
                  onChange={(e) => setDishDesc(e.target.value)}
                  placeholder="Describe ingredients, cooking method, and accompaniments"
                  className="w-full rounded-lg border border-[#d6ddd8] bg-[#f7f7f5] px-3 py-2 text-sm text-[#141715] dark:border-[#283530] dark:bg-[#18211e] dark:text-[#edf2ef]"
                />
              </div>

              <button
                type="submit"
                className="w-full rounded-lg bg-[#0f6b4b] px-4 py-2.5 text-sm font-medium text-white transition-colors hover:bg-[#0b543b] dark:bg-[#34d399] dark:text-[#091510]"
              >
                Publish dish to menu
              </button>
            </form>

            <div className="grid gap-4 lg:col-span-7">
              <div className="flex items-center justify-between">
                <h2 className="font-display text-xl font-semibold text-[#141715] dark:text-[#edf2ef]">
                  Current menu ({ownerMenuItems.length})
                </h2>
              </div>

              {ownerMenuItems.map((item) => (
                <div
                  key={item.id}
                  className="flex items-start justify-between gap-4 rounded-xl border border-[#e2e6e1] bg-white p-4 dark:border-[#25302c] dark:bg-[#141a18]"
                >
                  <div className="min-w-0">
                    <div className="flex flex-wrap items-center gap-2 text-xs text-[#4e5953] dark:text-[#9eb0a6]">
                      <span className="font-semibold text-[#0f6b4b] dark:text-[#34d399]">
                        {item.isVeg ? 'Veg' : 'Non-Veg'}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span>{item.category}</span>
                      <span aria-hidden="true">·</span>
                      <span>{item.prepTimeMins} min</span>
                      <span aria-hidden="true">·</span>
                      <StatusLabel status={item.isAvailable ? 'Available' : 'Sold out'} />
                    </div>
                    <h3 className="mt-1 text-base font-semibold text-[#141715] dark:text-[#edf2ef]">
                      {item.name}
                    </h3>
                    <p className="mt-1 text-xs text-[#4e5953] dark:text-[#9eb0a6]">
                      {item.description}
                    </p>
                  </div>

                  <div className="flex flex-col items-end gap-2 shrink-0">
                    <span className="font-mono-tabular text-sm font-semibold text-[#141715] dark:text-[#edf2ef]">
                      {formatInr(item.price)}
                    </span>
                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => onToggleMenuItem(item.id)}
                        className="rounded-lg border border-[#d6ddd8] px-2.5 py-1 text-xs font-medium text-[#141715] hover:bg-[#eef1ee] whitespace-nowrap shrink-0 dark:border-[#283530] dark:text-[#edf2ef]"
                      >
                        {item.isAvailable ? 'Mark sold out' : 'Mark available'}
                      </button>
                      <button
                        type="button"
                        aria-label={`Delete ${item.name}`}
                        onClick={() => onDeleteMenuItem(item.id)}
                        className="rounded-lg border border-[#f5c2bd] p-1.5 text-[#a62619] hover:bg-[#fde8e6] dark:border-[#5b231e] dark:text-[#ff948a]"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {me.role === 'OWNER' && activeTab === 'orders' && ownerRestaurant && (
          <div className="grid gap-5">
            <div>
              <h1 className="font-display text-2xl font-semibold text-[#141715] dark:text-[#edf2ef]">
                Incoming kitchen orders
              </h1>
              <p className="mt-1 text-sm text-[#4e5953] dark:text-[#9eb0a6]">
                Advance orders from preparation through delivery handoff.
              </p>
            </div>

            {ownerOrders.map((order) => (
              <div
                key={order.id}
                className="rounded-xl border border-[#e2e6e1] bg-white p-5 dark:border-[#25302c] dark:bg-[#141a18]"
              >
                <div className="flex flex-wrap items-start justify-between gap-4">
                  <div>
                    <div className="flex items-center gap-3">
                      <span className="font-mono-tabular text-xs font-semibold">
                        {order.id}
                      </span>
                      <StatusLabel status={order.status} />
                    </div>
                    <h3 className="mt-1 text-base font-semibold text-[#141715] dark:text-[#edf2ef]">
                      {order.customerName} · {order.customerPhone}
                    </h3>
                    <p className="mt-0.5 text-xs text-[#4e5953] dark:text-[#9eb0a6]">
                      Deliver to: {order.deliveryAddress}
                    </p>
                  </div>

                  <div className="flex flex-wrap items-center gap-2">
                    <span className="font-mono-tabular mr-2 text-sm font-semibold">
                      {formatInr(order.total)}
                    </span>
                    {order.status === 'Placed' && (
                      <button
                        type="button"
                        onClick={() => onUpdateOrderStatus(order.id, 'Preparing')}
                        className="rounded-lg bg-[#0f6b4b] px-3 py-1.5 text-xs font-medium text-white whitespace-nowrap shrink-0 dark:bg-[#34d399] dark:text-[#091510]"
                      >
                        Start preparing
                      </button>
                    )}
                    {order.status === 'Preparing' && (
                      <button
                        type="button"
                        onClick={() =>
                          onUpdateOrderStatus(order.id, 'Out for Delivery')
                        }
                        className="rounded-lg bg-[#0f6b4b] px-3 py-1.5 text-xs font-medium text-white whitespace-nowrap shrink-0 dark:bg-[#34d399] dark:text-[#091510]"
                      >
                        Dispatch rider
                      </button>
                    )}
                    {order.status === 'Out for Delivery' && (
                      <button
                        type="button"
                        onClick={() => onUpdateOrderStatus(order.id, 'Delivered')}
                        className="rounded-lg bg-[#0f6b4b] px-3 py-1.5 text-xs font-medium text-white whitespace-nowrap shrink-0 dark:bg-[#34d399] dark:text-[#091510]"
                      >
                        Mark delivered
                      </button>
                    )}
                    <button
                      type="button"
                      onClick={() => onShowOrder(order)}
                      className="rounded-lg border border-[#d6ddd8] px-3 py-1.5 text-xs font-medium whitespace-nowrap shrink-0 dark:border-[#283530]"
                    >
                      Receipt
                    </button>
                  </div>
                </div>

                <div className="mt-3 border-t border-[#e2e6e1] pt-3 text-xs text-[#4e5953] dark:border-[#25302c] dark:text-[#9eb0a6]">
                  {order.items.map((i) => `${i.qty} × ${i.name}`).join(' · ')}
                  {order.notes ? ` — Note: ${order.notes}` : ''}
                </div>
              </div>
            ))}
          </div>
        )}

        {/* ================= ADMIN PORTAL ================= */}
        {me.role === 'ADMIN' && activeTab === 'home' && (
          <div className="grid gap-6">
            <div>
              <h1 className="font-display text-2xl font-semibold text-[#141715] dark:text-[#edf2ef]">
                Platform operations overview
              </h1>
              <p className="mt-1 text-sm text-[#4e5953] dark:text-[#9eb0a6]">
                Monitor registered user logins, restaurant partners, and order volume.
              </p>
            </div>

            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              <StatCard label="Registered users" value={db.users.length} />
              <StatCard label="Partner kitchens" value={db.restaurants.length} />
              <StatCard label="Total food listings" value={db.menuItems.length} />
              <StatCard
                label="Platform GMV"
                value={formatInr(totalPlatformRevenue)}
              />
            </div>

            <div className="rounded-2xl border border-[#e2e6e1] bg-white p-5 dark:border-[#25302c] dark:bg-[#141a18]">
              <h2 className="font-display mb-4 text-lg font-semibold text-[#141715] dark:text-[#edf2ef]">
                All platform orders
              </h2>
              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs">
                  <thead>
                    <tr className="border-b border-[#e2e6e1] text-[#4e5953] dark:border-[#25302c] dark:text-[#9eb0a6]">
                      <th className="pb-2.5 font-medium">Order</th>
                      <th className="pb-2.5 font-medium">Customer</th>
                      <th className="pb-2.5 font-medium">Restaurant</th>
                      <th className="pb-2.5 font-medium">Total</th>
                      <th className="pb-2.5 font-medium">Status</th>
                      <th className="pb-2.5 text-right font-medium">Action</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#eef1ee] dark:divide-[#1f2925]">
                    {db.orders.map((o) => (
                      <tr key={o.id}>
                        <td className="font-mono-tabular py-3 font-medium">{o.id}</td>
                        <td className="py-3">{o.customerName}</td>
                        <td className="py-3">{o.restaurantName}</td>
                        <td className="font-mono-tabular py-3 font-medium">
                          {formatInr(o.total)}
                        </td>
                        <td className="py-3">
                          <StatusLabel status={o.status} />
                        </td>
                        <td className="py-3 text-right">
                          <button
                            type="button"
                            onClick={() => onShowOrder(o)}
                            className="text-xs font-medium text-[#0f6b4b] hover:underline dark:text-[#34d399]"
                          >
                            View receipt
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {me.role === 'ADMIN' && activeTab === 'users' && (
          <div className="grid gap-6">
            <div className="flex flex-wrap items-end justify-between gap-4">
              <div>
                <h1 className="font-display text-2xl font-semibold text-[#141715] dark:text-[#edf2ef]">
                  User logins &amp; account access
                </h1>
                <p className="mt-1 text-sm text-[#4e5953] dark:text-[#9eb0a6]">
                  Access customer, restaurant owner, and admin accounts stored in the database.
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                <input
                  type="search"
                  value={userSearch}
                  onChange={(e) => setUserSearch(e.target.value)}
                  placeholder="Search user, email, phone"
                  className="rounded-lg border border-[#d6ddd8] bg-white px-3 py-1.5 text-xs text-[#141715] dark:border-[#283530] dark:bg-[#141a18] dark:text-[#edf2ef]"
                />
                {(['ALL', 'CUSTOMER', 'OWNER', 'ADMIN'] as const).map((r) => (
                  <button
                    key={r}
                    type="button"
                    onClick={() => setRoleFilter(r)}
                    className={`rounded-lg px-3 py-1.5 text-xs font-medium whitespace-nowrap shrink-0 ${
                      roleFilter === r
                        ? 'bg-[#0f6b4b] text-white dark:bg-[#34d399] dark:text-[#091510]'
                        : 'border border-[#d6ddd8] bg-white text-[#4e5953] dark:border-[#283530] dark:bg-[#141a18] dark:text-[#9eb0a6]'
                    }`}
                  >
                    {r === 'ALL' ? 'All roles' : r}
                  </button>
                ))}
              </div>
            </div>

            <div className="rounded-2xl border border-[#e2e6e1] bg-white p-5 dark:border-[#25302c] dark:bg-[#141a18]">
              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs">
                  <thead>
                    <tr className="border-b border-[#e2e6e1] text-[#4e5953] dark:border-[#25302c] dark:text-[#9eb0a6]">
                      <th className="pb-2.5 font-medium">User</th>
                      <th className="pb-2.5 font-medium">Login ID / Email</th>
                      <th className="pb-2.5 font-medium">Phone</th>
                      <th className="pb-2.5 font-medium">Role</th>
                      <th className="pb-2.5 font-medium">Logins</th>
                      <th className="pb-2.5 font-medium">Last login</th>
                      <th className="pb-2.5 font-medium">Status</th>
                      <th className="pb-2.5 text-right font-medium">Control</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#eef1ee] dark:divide-[#1f2925]">
                    {filteredUsers.map((u) => {
                      const rest = u.restaurantId
                        ? db.restaurants.find((r) => r.id === u.restaurantId)
                        : null;
                      return (
                        <tr key={u.id}>
                          <td className="py-3 font-medium text-[#141715] dark:text-[#edf2ef]">
                            <div>{u.name}</div>
                            {rest && (
                              <div className="text-[11px] text-[#4e5953] dark:text-[#9eb0a6]">
                                Kitchen: {rest.name}
                              </div>
                            )}
                          </td>
                          <td className="py-3">
                            <div>{u.user}</div>
                            {u.email !== u.user && (
                              <div className="text-[11px] text-[#4e5953] dark:text-[#9eb0a6]">
                                {u.email}
                              </div>
                            )}
                          </td>
                          <td className="font-mono-tabular py-3">{u.phone}</td>
                          <td className="py-3 font-medium">{u.role}</td>
                          <td className="font-mono-tabular py-3">{u.loginCount}</td>
                          <td className="py-3 text-[#4e5953] dark:text-[#9eb0a6]">
                            {u.lastLoginAt
                              ? new Date(u.lastLoginAt).toLocaleString()
                              : 'Never'}
                          </td>
                          <td className="py-3">
                            <StatusLabel status={u.active ? 'Active' : 'Suspended'} />
                          </td>
                          <td className="py-3 text-right">
                            {u.id !== me.id ? (
                              <button
                                type="button"
                                onClick={() => onToggleUser(u.id)}
                                className="rounded-lg border border-[#d6ddd8] px-2.5 py-1 text-xs font-medium hover:bg-[#eef1ee] whitespace-nowrap shrink-0 dark:border-[#283530] dark:hover:bg-[#1e2824]"
                              >
                                {u.active ? 'Suspend' : 'Activate'}
                              </button>
                            ) : (
                              <span className="text-[#4e5953] dark:text-[#9eb0a6]">
                                Current
                              </span>
                            )}
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </div>

            {/* Supabase Auth Login Events Feed */}
            <div className="rounded-2xl border border-[#e2e6e1] bg-white p-5 dark:border-[#25302c] dark:bg-[#141a18]">
              <div className="flex items-center justify-between pb-3">
                <div>
                  <h2 className="font-display text-lg font-semibold text-[#141715] dark:text-[#edf2ef]">
                    Supabase authentication login events
                  </h2>
                  <p className="text-xs text-[#4e5953] dark:text-[#9eb0a6]">
                    Live rows from `public.login_events` when Supabase Auth is active.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={onRefreshSupabaseEvents}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-[#d6ddd8] px-3 py-1.5 text-xs font-medium hover:bg-[#eef1ee] whitespace-nowrap shrink-0 dark:border-[#283530]"
                >
                  <RefreshCw className="h-3.5 w-3.5" />
                  Refresh
                </button>
              </div>

              {supabaseEvents.length === 0 ? (
                <p className="py-4 text-xs text-[#4e5953] dark:text-[#9eb0a6]">
                  No remote Supabase Auth login events returned for the current session. Local portal login counts above remain fully tracked.
                </p>
              ) : (
                <div className="overflow-x-auto">
                  <table className="w-full text-left text-xs">
                    <thead>
                      <tr className="border-b border-[#e2e6e1] text-[#4e5953] dark:border-[#25302c] dark:text-[#9eb0a6]">
                        <th className="pb-2 font-medium">Email</th>
                        <th className="pb-2 font-medium">Role</th>
                        <th className="pb-2 font-medium">Time</th>
                        <th className="pb-2 font-medium">Client</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[#eef1ee] dark:divide-[#1f2925]">
                      {supabaseEvents.map((ev) => (
                        <tr key={ev.id}>
                          <td className="py-2.5">{ev.email}</td>
                          <td className="py-2.5">{ev.role}</td>
                          <td className="py-2.5">
                            {new Date(ev.logged_in_at).toLocaleString()}
                          </td>
                          <td className="max-w-xs truncate py-2.5 text-[#4e5953] dark:text-[#9eb0a6]">
                            {ev.user_agent}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          </div>
        )}

        {me.role === 'ADMIN' && activeTab === 'restaurants' && (
          <div className="grid gap-6">
            <div>
              <h1 className="font-display text-2xl font-semibold text-[#141715] dark:text-[#edf2ef]">
                Restaurants &amp; food listings
              </h1>
              <p className="mt-1 text-sm text-[#4e5953] dark:text-[#9eb0a6]">
                Inspect all partner kitchens, active status, and dish counts.
              </p>
            </div>

            <div className="grid gap-4 md:grid-cols-2">
              {db.restaurants.map((rest) => {
                const owner = db.users.find((u) => u.id === rest.ownerId);
                const dishes = db.menuItems.filter(
                  (m) => m.restaurantId === rest.id
                );
                return (
                  <div
                    key={rest.id}
                    className="rounded-xl border border-[#e2e6e1] bg-white p-5 dark:border-[#25302c] dark:bg-[#141a18]"
                  >
                    <div className="flex items-start justify-between gap-4">
                      <div>
                        <h3 className="font-display text-lg font-semibold text-[#141715] dark:text-[#edf2ef]">
                          {rest.name}
                        </h3>
                        <p className="text-xs text-[#4e5953] dark:text-[#9eb0a6]">
                          {rest.cuisine} · {rest.area} · Owner: {owner?.name || 'Unknown'}
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() => onToggleRestaurant(rest.id, !rest.isOpen)}
                        className="rounded-lg border border-[#d6ddd8] px-3 py-1.5 text-xs font-medium whitespace-nowrap shrink-0 dark:border-[#283530]"
                      >
                        {rest.isOpen ? 'Close kitchen' : 'Open kitchen'}
                      </button>
                    </div>

                    <div className="mt-3 flex items-center gap-3 text-xs text-[#4e5953] dark:text-[#9eb0a6]">
                      <StatusLabel status={rest.isOpen ? 'Open' : 'Closed'} />
                      <span aria-hidden="true">·</span>
                      <span className="font-mono-tabular">{dishes.length} dishes</span>
                      <span aria-hidden="true">·</span>
                      <span className="font-mono-tabular">
                        Min {formatInr(rest.minOrder)}
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {me.role === 'ADMIN' && activeTab === 'audit' && (
          <div className="grid gap-6">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div>
                <h1 className="font-display text-2xl font-semibold text-[#141715] dark:text-[#edf2ef]">
                  System audit log
                </h1>
                <p className="mt-1 text-sm text-[#4e5953] dark:text-[#9eb0a6]">
                  Chronological record of logins, registrations, menu changes, and orders.
                </p>
              </div>
              <button
                type="button"
                onClick={onResetDemo}
                className="rounded-lg border border-[#d6ddd8] bg-white px-4 py-2 text-xs font-medium text-[#141715] hover:bg-[#eef1ee] whitespace-nowrap shrink-0 dark:border-[#283530] dark:bg-[#141a18] dark:text-[#edf2ef]"
              >
                Reset baseline data
              </button>
            </div>

            <div className="rounded-2xl border border-[#e2e6e1] bg-white p-5 dark:border-[#25302c] dark:bg-[#141a18]">
              <div className="divide-y divide-[#eef1ee] dark:divide-[#1f2925]">
                {db.log.map((entry) => (
                  <div
                    key={entry.id}
                    className="flex flex-wrap items-center justify-between gap-2 py-3 text-xs"
                  >
                    <div>
                      <span className="font-mono-tabular font-semibold text-[#0f6b4b] dark:text-[#34d399]">
                        {entry.act}
                      </span>{' '}
                      <span className="font-medium text-[#141715] dark:text-[#edf2ef]">
                        {entry.who}
                      </span>{' '}
                      <span className="text-[#4e5953] dark:text-[#9eb0a6]">
                        ({entry.role}) — {entry.det}
                      </span>
                    </div>
                    <span className="font-mono-tabular text-[#4e5953] dark:text-[#9eb0a6]">
                      {new Date(entry.ts).toLocaleString()}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}
