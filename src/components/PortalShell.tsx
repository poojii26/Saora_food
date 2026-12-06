// import { useState, type FormEvent } from 'react';
// import {
//   CheckCircle2,
//   Clock,
//   XCircle,
//   Truck,
//   ChefHat,
//   Sun,
//   Moon,
//   LogOut,
//   Plus,
//   Minus,
//   Trash2,
//   ShoppingBag,
//   Leaf,
//   RefreshCw,
//   MapPin,
// } from 'lucide-react';
// import {
//   CartItem,
//   DeliveryDB,
//   NewMenuItemInput,
//   Order,
//   OrderStatus,
//   PaymentMethod,
//   Role,
//   SessionUser,
//   SpiceLevel,
//   SupabaseLoginEvent,
// } from '../types/delivery';
// import { HERO_BANNER_IMAGE, formatInr } from '../lib/deliveryStore';

// interface PortalShellProps {
//   db: DeliveryDB;
//   me: SessionUser;
//   tab: string;
//   dark: boolean;
//   supabaseEvents: SupabaseLoginEvent[];
//   onChangeTab: (tab: string) => void;
//   onToggleTheme: () => void;
//   onLogout: () => void;
//   onPlaceOrder: (params: {
//     restaurantId: string;
//     cartItems: CartItem[];
//     deliveryAddress: string;
//     paymentMethod: PaymentMethod;
//     notes?: string;
//   }) => boolean;
//   onUpdateOrderStatus: (orderId: string, status: OrderStatus) => void;
//   onAddMenuItem: (input: NewMenuItemInput) => boolean;
//   onToggleMenuItem: (itemId: string) => void;
//   onDeleteMenuItem: (itemId: string) => void;
//   onToggleRestaurant: (restaurantId: string, isOpen: boolean) => void;
//   onToggleUser: (userId: string) => void;
//   onRefreshSupabaseEvents: () => void;
//   onResetDemo: () => void;
//   onShowOrder: (order: Order) => void;
// }

// const NAV: Record<Role, Array<[string, string]>> = {
//   CUSTOMER: [
//     ['home', 'Order food'],
//     ['orders', 'My orders'],
//   ],
//   OWNER: [
//     ['home', 'Kitchen overview'],
//     ['listings', 'Food listings'],
//     ['orders', 'Incoming orders'],
//   ],
//   ADMIN: [
//     ['home', 'Operations'],
//     ['users', 'User logins'],
//     ['restaurants', 'Kitchens'],
//     ['audit', 'Audit log'],
//   ],
// };

// function StatusLabel({ status }: { status: string }) {
//   if (
//     status === 'Delivered' ||
//     status === 'Active' ||
//     status === 'Open' ||
//     status === 'Available'
//   ) {
//     return (
//       <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#1E6B3A] dark:text-[#4ADE80]">
//         <CheckCircle2 className="h-3.5 w-3.5 shrink-0" />
//         {status}
//       </span>
//     );
//   }
//   if (status === 'Preparing') {
//     return (
//       <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#C2410C] dark:text-[#FB923C]">
//         <ChefHat className="h-3.5 w-3.5 shrink-0" />
//         {status}
//       </span>
//     );
//   }
//   if (status === 'Out for Delivery') {
//     return (
//       <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#1E6B3A] dark:text-[#4ADE80]">
//         <Truck className="h-3.5 w-3.5 shrink-0" />
//         {status}
//       </span>
//     );
//   }
//   if (status === 'Placed') {
//     return (
//       <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#C2410C] dark:text-[#FB923C]">
//         <Clock className="h-3.5 w-3.5 shrink-0" />
//         {status}
//       </span>
//     );
//   }
//   return (
//     <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#B91C1C] dark:text-[#FCA5A5]">
//       <XCircle className="h-3.5 w-3.5 shrink-0" />
//       {status}
//     </span>
//   );
// }

// function StatCard({ label, value }: { label: string; value: string | number }) {
//   return (
//     <div className="rounded-2xl border border-[#E3DED3] bg-white px-5 py-4 dark:border-[#263B2D] dark:bg-[#142119]">
//       <div className="text-xs font-medium text-[#617364] dark:text-[#A7B8AA]">
//         {label}
//       </div>
//       <div className="font-display font-mono-tabular mt-1 text-2xl font-bold text-[#18261B] dark:text-[#F4F5EF]">
//         {value}
//       </div>
//     </div>
//   );
// }

// export function PortalShell({
//   db,
//   me,
//   tab,
//   dark,
//   supabaseEvents,
//   onChangeTab,
//   onToggleTheme,
//   onLogout,
//   onPlaceOrder,
//   onUpdateOrderStatus,
//   onAddMenuItem,
//   onToggleMenuItem,
//   onDeleteMenuItem,
//   onToggleRestaurant,
//   onToggleUser,
//   onRefreshSupabaseEvents,
//   onResetDemo,
//   onShowOrder,
// }: PortalShellProps) {
//   // Customer ordering state
//   const [selectedRestId, setSelectedRestId] = useState<string>(
//     db.restaurants[0]?.id || 'REST-101'
//   );
//   const [vegFilter, setVegFilter] = useState(false);
//   const [dishSearch, setDishSearch] = useState('');
//   const [cart, setCart] = useState<CartItem[]>([]);
//   const [deliveryAddress, setDeliveryAddress] = useState(me.address || '');
//   const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>('UPI');
//   const [orderNotes, setOrderNotes] = useState('');

//   // Restaurant owner new food listing form state
//   const ownerRestaurant =
//     db.restaurants.find(
//       (r) => r.id === me.restaurantId || r.ownerId === me.id
//     ) || db.restaurants[0];

//   const [dishName, setDishName] = useState('');
//   const [dishCategory, setDishCategory] = useState('Mains');
//   const [dishPrice, setDishPrice] = useState('295');
//   const [dishPrepTime, setDishPrepTime] = useState('15');
//   const [dishSpice, setDishSpice] = useState<SpiceLevel>('Mild');
//   const [dishVeg, setDishVeg] = useState(true);
//   const [dishDesc, setDishDesc] = useState('');

//   // Admin user filter state
//   const [roleFilter, setRoleFilter] = useState<'ALL' | Role>('ALL');
//   const [userSearch, setUserSearch] = useState('');

//   const navItems = NAV[me.role] || [];
//   const activeTab = navItems.some(([k]) => k === tab) ? tab : 'home';

//   const activeRestaurant =
//     db.restaurants.find((r) => r.id === selectedRestId) || db.restaurants[0];
//   const restaurantDishes = db.menuItems.filter(
//     (m) =>
//       m.restaurantId === activeRestaurant?.id &&
//       (!vegFilter || m.isVeg) &&
//       (!dishSearch.trim() ||
//         m.name.toLowerCase().includes(dishSearch.toLowerCase()) ||
//         m.category.toLowerCase().includes(dishSearch.toLowerCase()))
//   );

//   const addToCart = (itemId: string) => {
//     const item = db.menuItems.find((m) => m.id === itemId);
//     if (!item || !item.isAvailable) return;

//     setCart((prev) => {
//       const differentRest =
//         prev.length > 0 && prev[0].restaurantId !== item.restaurantId;
//       const base = differentRest ? [] : prev;
//       const existing = base.find((c) => c.menuItemId === item.id);
//       if (existing) {
//         return base.map((c) =>
//           c.menuItemId === item.id ? { ...c, qty: c.qty + 1 } : c
//         );
//       }
//       return [
//         ...base,
//         {
//           menuItemId: item.id,
//           restaurantId: item.restaurantId,
//           name: item.name,
//           price: item.price,
//           qty: 1,
//           isVeg: item.isVeg,
//         },
//       ];
//     });
//   };

//   const updateCartQty = (itemId: string, delta: number) => {
//     setCart((prev) =>
//       prev
//         .map((c) => (c.menuItemId === itemId ? { ...c, qty: c.qty + delta } : c))
//         .filter((c) => c.qty > 0)
//     );
//   };

//   const cartRestaurant =
//     cart.length > 0
//       ? db.restaurants.find((r) => r.id === cart[0].restaurantId)
//       : activeRestaurant;
//   const cartSubtotal = cart.reduce((sum, c) => sum + c.price * c.qty, 0);
//   const cartDeliveryFee = cart.length > 0 ? cartRestaurant?.deliveryFee ?? 35 : 0;
//   const cartTax = Math.round(cartSubtotal * 0.05);
//   const cartTotal = cartSubtotal + cartDeliveryFee + cartTax;

//   const handleCheckout = (e: FormEvent) => {
//     e.preventDefault();
//     if (!cartRestaurant) return;
//     const ok = onPlaceOrder({
//       restaurantId: cartRestaurant.id,
//       cartItems: cart,
//       deliveryAddress,
//       paymentMethod,
//       notes: orderNotes,
//     });
//     if (ok) {
//       setCart([]);
//       setOrderNotes('');
//     }
//   };

//   const handleAddDishSubmit = (e: FormEvent) => {
//     e.preventDefault();
//     if (!ownerRestaurant) return;
//     const ok = onAddMenuItem({
//       restaurantId: ownerRestaurant.id,
//       name: dishName,
//       category: dishCategory,
//       description: dishDesc,
//       price: dishPrice,
//       isVeg: dishVeg,
//       prepTimeMins: dishPrepTime,
//       spiceLevel: dishSpice,
//     });
//     if (ok) {
//       setDishName('');
//       setDishDesc('');
//       setDishPrice('295');
//     }
//   };

//   const myOrders = db.orders.filter((o) => o.customerId === me.id);
//   const ownerMenuItems = ownerRestaurant
//     ? db.menuItems.filter((m) => m.restaurantId === ownerRestaurant.id)
//     : [];
//   const ownerOrders = ownerRestaurant
//     ? db.orders.filter((o) => o.restaurantId === ownerRestaurant.id)
//     : [];
//   const ownerRevenue = ownerOrders
//     .filter((o) => o.status !== 'Cancelled')
//     .reduce((sum, o) => sum + o.total, 0);

//   const filteredUsers = db.users.filter((u) => {
//     const roleMatch = roleFilter === 'ALL' || u.role === roleFilter;
//     const q = userSearch.trim().toLowerCase();
//     const textMatch =
//       !q ||
//       u.name.toLowerCase().includes(q) ||
//       u.email.toLowerCase().includes(q) ||
//       u.user.toLowerCase().includes(q) ||
//       u.phone.toLowerCase().includes(q);
//     return roleMatch && textMatch;
//   });

//   const totalPlatformRevenue = db.orders
//     .filter((o) => o.status !== 'Cancelled')
//     .reduce((sum, o) => sum + o.total, 0);

//   return (
//     <div className="min-h-screen bg-[#FAF8F4] text-[#18261B] dark:bg-[#0D1510] dark:text-[#F4F5EF]">
//       {/* Portal Top Bar */}
//       <header className="no-print sticky top-0 z-30 border-b border-[#162B20] bg-[#081811]/95 text-[#E8EFEA] backdrop-blur-md">
//         <div className="mx-auto flex max-w-6xl items-center justify-between gap-6 px-6 py-3">
//           <div className="flex items-center gap-2.5 shrink-0">
//             <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#F59E0B] text-[#081811] shadow-xs">
//               <MapPin className="h-4 w-4 stroke-[2.4]" />
//             </span>
//             <span className="font-display text-xl font-extrabold tracking-tight text-white whitespace-nowrap">
//               Savora
//             </span>
//           </div>

//           <nav
//             aria-label="Portal navigation"
//             className="hidden items-center gap-6 text-sm font-medium md:flex"
//           >
//             {navItems.map(([key, label]) => {
//               const displayLabel =
//                 me.role === 'CUSTOMER' && key === 'orders'
//                   ? `Orders (${myOrders.length})`
//                   : me.role === 'OWNER' && key === 'orders'
//                     ? `Orders (${ownerOrders.length})`
//                     : me.role === 'CUSTOMER' && key === 'home'
//                       ? 'Menu'
//                       : label;
//               return (
//                 <button
//                   key={key}
//                   type="button"
//                   onClick={() => onChangeTab(key)}
//                   className={`border-b-2 py-1 transition-colors whitespace-nowrap shrink-0 ${
//                     activeTab === key
//                       ? 'border-[#F59E0B] font-semibold text-[#F59E0B]'
//                       : 'border-transparent text-[#CBD5CE] hover:text-white'
//                   }`}
//                 >
//                   {displayLabel}
//                 </button>
//               );
//             })}
//             {me.role === 'CUSTOMER' && (
//               <button
//                 type="button"
//                 onClick={() => {
//                   onChangeTab('home');
//                   requestAnimationFrame(() => {
//                     document
//                       .getElementById('cart-panel')
//                       ?.scrollIntoView({ behavior: 'smooth', block: 'start' });
//                   });
//                 }}
//                 className="border-b-2 border-transparent py-1 text-[#CBD5CE] transition-colors hover:text-white whitespace-nowrap shrink-0"
//               >
//                 Cart ({cart.reduce((s, c) => s + c.qty, 0)})
//               </button>
//             )}
//             <button
//               type="button"
//               onClick={onLogout}
//               className="inline-flex items-center gap-1.5 border-b-2 border-transparent py-1 text-[#CBD5CE] transition-colors hover:text-white whitespace-nowrap shrink-0"
//             >
//               <LogOut className="h-3.5 w-3.5" />
//               Sign out
//             </button>
//           </nav>

//           <div className="flex items-center gap-2.5 shrink-0">
//             <span className="hidden max-w-[130px] truncate text-xs font-medium text-[#9DB3A6] lg:inline">
//               {me.name}
//             </span>
//             <button
//               type="button"
//               onClick={onToggleTheme}
//               aria-label="Toggle color theme"
//               className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#1E3529] bg-[#12261C] text-[#F59E0B] transition-colors hover:bg-[#193326]"
//             >
//               {dark ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
//             </button>

//             {me.role === 'CUSTOMER' ? (
//               <button
//                 type="button"
//                 onClick={() => {
//                   onChangeTab('home');
//                   requestAnimationFrame(() => {
//                     document
//                       .getElementById('cart-panel')
//                       ?.scrollIntoView({ behavior: 'smooth', block: 'start' });
//                   });
//                 }}
//                 className="font-mono-tabular inline-flex items-center gap-2 rounded-xl bg-[#F59E0B] px-4 py-2.5 text-sm font-bold text-[#081811] transition-colors hover:bg-[#FBBF24] whitespace-nowrap shrink-0"
//               >
//                 <ShoppingBag className="h-4 w-4 stroke-[2.2]" />
//                 {cart.length > 0 ? `Checkout · ${formatInr(cartTotal)}` : 'Order food'}
//               </button>
//             ) : me.role === 'OWNER' ? (
//               <button
//                 type="button"
//                 onClick={() => onChangeTab('listings')}
//                 className="inline-flex items-center gap-2 rounded-xl bg-[#F59E0B] px-4 py-2.5 text-sm font-bold text-[#081811] transition-colors hover:bg-[#FBBF24] whitespace-nowrap shrink-0"
//               >
//                 <Plus className="h-4 w-4 stroke-[2.4]" />
//                 Add dish
//               </button>
//             ) : (
//               <button
//                 type="button"
//                 onClick={onLogout}
//                 className="inline-flex items-center gap-2 rounded-xl bg-[#F59E0B] px-4 py-2.5 text-sm font-bold text-[#081811] transition-colors hover:bg-[#FBBF24] whitespace-nowrap shrink-0"
//               >
//                 <LogOut className="h-4 w-4 stroke-[2.2]" />
//                 Sign out
//               </button>
//             )}
//           </div>
//         </div>

//         {/* Mobile Nav Strip */}
//         <div className="flex items-center gap-5 overflow-x-auto border-t border-[#162B20] px-6 py-2 text-xs font-medium md:hidden">
//           {navItems.map(([key, label]) => (
//             <button
//               key={key}
//               type="button"
//               onClick={() => onChangeTab(key)}
//               className={`border-b-2 py-0.5 whitespace-nowrap shrink-0 ${
//                 activeTab === key
//                   ? 'border-[#F59E0B] font-semibold text-[#F59E0B]'
//                   : 'border-transparent text-[#CBD5CE]'
//               }`}
//             >
//               {me.role === 'CUSTOMER' && key === 'home' ? 'Menu' : label}
//             </button>
//           ))}
//           <button
//             type="button"
//             onClick={onLogout}
//             className="py-0.5 text-[#CBD5CE] whitespace-nowrap shrink-0"
//           >
//             Sign out
//           </button>
//         </div>
//       </header>

//       <main className="mx-auto max-w-6xl px-6 py-8">
//         {/* ================= CUSTOMER PORTAL ================= */}
//         {me.role === 'CUSTOMER' && activeTab === 'home' && (
//           <div className="grid items-start gap-8 lg:grid-cols-12">
//             <div className="grid gap-6 lg:col-span-8">
//               <div>
//                 <h1 className="font-display text-2xl font-bold text-[#18261B] dark:text-[#F4F5EF]">
//                   Order from local kitchens
//                 </h1>
//                 <p className="mt-1 text-sm text-[#617364] dark:text-[#A7B8AA]">
//                   Choose a restaurant, build your cart, and track delivery in real time.
//                 </p>
//               </div>

//               {/* Restaurant selector cards */}
//               <div className="grid gap-3 sm:grid-cols-2">
//                 {db.restaurants.map((rest) => {
//                   const selected = activeRestaurant?.id === rest.id;
//                   return (
//                     <button
//                       key={rest.id}
//                       type="button"
//                       onClick={() => setSelectedRestId(rest.id)}
//                       className={`flex items-center gap-3 rounded-2xl border p-3 text-left transition-colors ${
//                         selected
//                           ? 'border-[#C2410C] bg-[#FFF7ED] dark:border-[#F97316] dark:bg-[#1D2418]'
//                           : 'border-[#E3DED3] bg-white hover:border-[#C6DBC9] dark:border-[#263B2D] dark:bg-[#142119]'
//                       }`}
//                     >
//                       <img
//                         src={rest.bannerUrl || HERO_BANNER_IMAGE}
//                         alt={rest.name}
//                         referrerPolicy="no-referrer"
//                         onError={(e) => {
//                           e.currentTarget.src = HERO_BANNER_IMAGE;
//                         }}
//                         className="h-14 w-16 rounded-xl object-cover shrink-0 bg-[#EAE5DB]"
//                       />
//                       <div className="min-w-0">
//                         <div className="flex items-center gap-2">
//                           <span className="truncate font-display text-sm font-bold text-[#18261B] dark:text-[#F4F5EF]">
//                             {rest.name}
//                           </span>
//                           {!rest.isOpen && (
//                             <span className="text-xs font-semibold text-[#B91C1C] dark:text-[#FCA5A5]">
//                               Closed
//                             </span>
//                           )}
//                         </div>
//                         <div className="truncate text-xs text-[#617364] dark:text-[#A7B8AA]">
//                           {rest.cuisine} · {rest.area}
//                         </div>
//                         <div className="font-mono-tabular mt-0.5 text-xs text-[#617364] dark:text-[#A7B8AA]">
//                           {rest.deliveryTimeMins} min · Min {formatInr(rest.minOrder)}
//                         </div>
//                       </div>
//                     </button>
//                   );
//                 })}
//               </div>

//               {/* Dish Filter Bar */}
//               <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#E3DED3] pb-4 dark:border-[#263B2D]">
//                 <div>
//                   <h2 className="font-display text-lg font-bold text-[#18261B] dark:text-[#F4F5EF]">
//                     {activeRestaurant?.name} Menu
//                   </h2>
//                   <p className="text-xs text-[#617364] dark:text-[#A7B8AA]">
//                     {activeRestaurant?.description}
//                   </p>
//                 </div>

//                 <div className="flex items-center gap-2">
//                   <input
//                     type="search"
//                     value={dishSearch}
//                     onChange={(e) => setDishSearch(e.target.value)}
//                     placeholder="Filter dishes"
//                     className="rounded-xl border border-[#E3DED3] bg-white px-3 py-1.5 text-xs text-[#18261B] focus-visible:outline-2 focus-visible:outline-[#C2410C] dark:border-[#263B2D] dark:bg-[#142119] dark:text-[#F4F5EF]"
//                   />
//                   <button
//                     type="button"
//                     onClick={() => setVegFilter((v) => !v)}
//                     className={`inline-flex items-center gap-1 rounded-xl border px-3 py-1.5 text-xs font-semibold whitespace-nowrap shrink-0 ${
//                       vegFilter
//                         ? 'border-[#1E6B3A] bg-[#1E6B3A] text-white dark:border-[#4ADE80] dark:bg-[#4ADE80] dark:text-[#0D1510]'
//                         : 'border-[#E3DED3] bg-white text-[#18261B] hover:bg-[#ECF4EE] dark:border-[#263B2D] dark:bg-[#142119] dark:text-[#F4F5EF]'
//                     }`}
//                   >
//                     <Leaf className="h-3.5 w-3.5" />
//                     Veg
//                   </button>
//                 </div>
//               </div>

//               {/* Dishes List */}
//               <div className="grid gap-3">
//                 {restaurantDishes.map((dish) => {
//                   const inCart = cart.find((c) => c.menuItemId === dish.id);
//                   return (
//                     <div
//                       key={dish.id}
//                       className="flex items-start justify-between gap-4 rounded-2xl border border-[#E3DED3] bg-white p-4 dark:border-[#263B2D] dark:bg-[#142119]"
//                     >
//                       <div className="min-w-0">
//                         <div className="flex flex-wrap items-center gap-2 text-xs text-[#617364] dark:text-[#A7B8AA]">
//                           <span
//                             className={`font-semibold ${
//                               dish.isVeg
//                                 ? 'text-[#1E6B3A] dark:text-[#4ADE80]'
//                                 : 'text-[#C2410C] dark:text-[#FB923C]'
//                             }`}
//                           >
//                             {dish.isVeg ? 'Veg' : 'Non-Veg'}
//                           </span>
//                           <span aria-hidden="true">·</span>
//                           <span>{dish.category}</span>
//                           <span aria-hidden="true">·</span>
//                           <span>Spice: {dish.spiceLevel}</span>
//                           <span aria-hidden="true">·</span>
//                           <span>{dish.prepTimeMins} min</span>
//                         </div>
//                         <h3 className="mt-1 text-base font-bold text-[#18261B] dark:text-[#F4F5EF]">
//                           {dish.name}
//                         </h3>
//                         <p className="mt-1 text-xs leading-relaxed text-[#617364] dark:text-[#A7B8AA]">
//                           {dish.description}
//                         </p>
//                       </div>

//                       <div className="flex flex-col items-end gap-2 shrink-0">
//                         <span className="font-mono-tabular text-sm font-bold text-[#18261B] dark:text-[#F4F5EF]">
//                           {formatInr(dish.price)}
//                         </span>

//                         {!dish.isAvailable || !activeRestaurant?.isOpen ? (
//                           <span className="text-xs font-semibold text-[#B91C1C] dark:text-[#FCA5A5]">
//                             Unavailable
//                           </span>
//                         ) : inCart ? (
//                           <div className="inline-flex items-center gap-2 rounded-lg border border-[#C2410C] px-2 py-1 dark:border-[#F97316]">
//                             <button
//                               type="button"
//                               aria-label={`Decrease ${dish.name}`}
//                               onClick={() => updateCartQty(dish.id, -1)}
//                               className="p-0.5 text-[#C2410C] dark:text-[#FB923C]"
//                             >
//                               <Minus className="h-3.5 w-3.5" />
//                             </button>
//                             <span className="font-mono-tabular min-w-[16px] text-center text-xs font-bold">
//                               {inCart.qty}
//                             </span>
//                             <button
//                               type="button"
//                               aria-label={`Increase ${dish.name}`}
//                               onClick={() => updateCartQty(dish.id, 1)}
//                               className="p-0.5 text-[#C2410C] dark:text-[#FB923C]"
//                             >
//                               <Plus className="h-3.5 w-3.5" />
//                             </button>
//                           </div>
//                         ) : (
//                           <button
//                             type="button"
//                             onClick={() => addToCart(dish.id)}
//                             className="inline-flex items-center gap-1 rounded-lg bg-[#C2410C] px-3.5 py-1.5 text-xs font-semibold text-white transition-colors hover:bg-[#9A3412] whitespace-nowrap shrink-0 dark:bg-[#F97316] dark:text-[#0D1510] dark:hover:bg-[#FB923C]"
//                           >
//                             <Plus className="h-3.5 w-3.5" />
//                             Add
//                           </button>
//                         )}
//                       </div>
//                     </div>
//                   );
//                 })}
//               </div>
//             </div>

//             {/* Sticky Cart & Checkout Panel */}
//             <aside id="cart-panel" className="lg:sticky lg:top-20 lg:col-span-4">
//               <form
//                 onSubmit={handleCheckout}
//                 className="rounded-2xl border border-[#E3DED3] bg-white p-5 dark:border-[#263B2D] dark:bg-[#142119]"
//               >
//                 <div className="flex items-center justify-between border-b border-[#EAE5DB] pb-3 dark:border-[#263B2D]">
//                   <div className="flex items-center gap-2">
//                     <ShoppingBag className="h-4 w-4 text-[#C2410C] dark:text-[#FB923C]" />
//                     <h2 className="font-display text-lg font-bold text-[#18261B] dark:text-[#F4F5EF]">
//                       Your order bag
//                     </h2>
//                   </div>
//                   <span className="font-mono-tabular text-xs text-[#617364] dark:text-[#A7B8AA]">
//                     {cart.reduce((s, c) => s + c.qty, 0)} items
//                   </span>
//                 </div>

//                 {cart.length === 0 ? (
//                   <p className="py-8 text-center text-xs text-[#617364] dark:text-[#A7B8AA]">
//                     Add dishes from a kitchen menu to begin checkout.
//                   </p>
//                 ) : (
//                   <>
//                     <p className="mt-3 text-xs font-semibold text-[#1E6B3A] dark:text-[#4ADE80]">
//                       Ordering from {cartRestaurant?.name}
//                     </p>

//                     <div className="mt-3 grid gap-2.5 border-b border-[#EAE5DB] pb-4 dark:border-[#263B2D]">
//                       {cart.map((item) => (
//                         <div
//                           key={item.menuItemId}
//                           className="flex items-center justify-between gap-2 text-xs"
//                         >
//                           <div className="min-w-0">
//                             <div className="truncate font-semibold text-[#18261B] dark:text-[#F4F5EF]">
//                               {item.name}
//                             </div>
//                             <div className="font-mono-tabular text-[#617364] dark:text-[#A7B8AA]">
//                               {formatInr(item.price)} each
//                             </div>
//                           </div>
//                           <div className="flex items-center gap-2 shrink-0">
//                             <button
//                               type="button"
//                               onClick={() => updateCartQty(item.menuItemId, -1)}
//                               className="rounded border border-[#E3DED3] p-1 hover:bg-[#ECF4EE] dark:border-[#263B2D]"
//                             >
//                               <Minus className="h-3 w-3" />
//                             </button>
//                             <span className="font-mono-tabular w-4 text-center font-semibold">
//                               {item.qty}
//                             </span>
//                             <button
//                               type="button"
//                               onClick={() => updateCartQty(item.menuItemId, 1)}
//                               className="rounded border border-[#E3DED3] p-1 hover:bg-[#ECF4EE] dark:border-[#263B2D]"
//                             >
//                               <Plus className="h-3 w-3" />
//                             </button>
//                           </div>
//                         </div>
//                       ))}
//                     </div>

//                     <div className="mt-4 grid gap-3">
//                       <div>
//                         <label className="mb-1 block text-xs font-medium text-[#4F6253] dark:text-[#A7B8AA]">
//                           Delivery address
//                         </label>
//                         <textarea
//                           rows={2}
//                           required
//                           value={deliveryAddress}
//                           onChange={(e) => setDeliveryAddress(e.target.value)}
//                           placeholder="Street, apartment, landmark"
//                           className="w-full rounded-lg border border-[#E3DED3] bg-[#FAF8F4] px-3 py-2 text-xs text-[#18261B] focus-visible:outline-2 focus-visible:outline-[#C2410C] dark:border-[#263B2D] dark:bg-[#0D1510] dark:text-[#F4F5EF]"
//                         />
//                       </div>

//                       <div>
//                         <label className="mb-1 block text-xs font-medium text-[#4F6253] dark:text-[#A7B8AA]">
//                           Payment method
//                         </label>
//                         <select
//                           value={paymentMethod}
//                           onChange={(e) =>
//                             setPaymentMethod(e.target.value as PaymentMethod)
//                           }
//                           className="w-full rounded-lg border border-[#E3DED3] bg-[#FAF8F4] px-3 py-2 text-xs text-[#18261B] focus-visible:outline-2 focus-visible:outline-[#C2410C] dark:border-[#263B2D] dark:bg-[#0D1510] dark:text-[#F4F5EF]"
//                         >
//                           <option value="UPI">UPI</option>
//                           <option value="Card">Credit / Debit Card</option>
//                           <option value="Cash on Delivery">Cash on Delivery</option>
//                         </select>
//                       </div>

//                       <div>
//                         <label className="mb-1 block text-xs font-medium text-[#4F6253] dark:text-[#A7B8AA]">
//                           Kitchen or rider notes (optional)
//                         </label>
//                         <input
//                           type="text"
//                           value={orderNotes}
//                           onChange={(e) => setOrderNotes(e.target.value)}
//                           placeholder="e.g. Ring bell twice"
//                           className="w-full rounded-lg border border-[#E3DED3] bg-[#FAF8F4] px-3 py-2 text-xs text-[#18261B] focus-visible:outline-2 focus-visible:outline-[#C2410C] dark:border-[#263B2D] dark:bg-[#0D1510] dark:text-[#F4F5EF]"
//                         />
//                       </div>
//                     </div>

//                     <div className="mt-4 grid gap-1.5 border-t border-[#EAE5DB] pt-3 text-xs dark:border-[#263B2D]">
//                       <div className="flex justify-between text-[#617364] dark:text-[#A7B8AA]">
//                         <span>Subtotal</span>
//                         <span className="font-mono-tabular">{formatInr(cartSubtotal)}</span>
//                       </div>
//                       <div className="flex justify-between text-[#617364] dark:text-[#A7B8AA]">
//                         <span>Delivery fee</span>
//                         <span className="font-mono-tabular">
//                           {formatInr(cartDeliveryFee)}
//                         </span>
//                       </div>
//                       <div className="flex justify-between text-[#617364] dark:text-[#A7B8AA]">
//                         <span>GST (5%)</span>
//                         <span className="font-mono-tabular">{formatInr(cartTax)}</span>
//                       </div>
//                       <div className="mt-1 flex justify-between border-t border-[#EAE5DB] pt-2 text-sm font-bold text-[#18261B] dark:border-[#263B2D] dark:text-[#F4F5EF]">
//                         <span>Total</span>
//                         <span className="font-mono-tabular">{formatInr(cartTotal)}</span>
//                       </div>
//                     </div>

//                     <button
//                       type="submit"
//                       className="mt-4 w-full rounded-xl bg-[#C2410C] px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#9A3412] dark:bg-[#F97316] dark:text-[#0D1510] dark:hover:bg-[#FB923C]"
//                     >
//                       Place order · {formatInr(cartTotal)}
//                     </button>
//                   </>
//                 )}
//               </form>
//             </aside>
//           </div>
//         )}

//         {me.role === 'CUSTOMER' && activeTab === 'orders' && (
//           <div className="grid gap-6">
//             <div>
//               <h1 className="font-display text-2xl font-bold text-[#18261B] dark:text-[#F4F5EF]">
//                 Your orders
//               </h1>
//               <p className="mt-1 text-sm text-[#617364] dark:text-[#A7B8AA]">
//                 Track kitchen preparation, rider dispatch, and download receipts.
//               </p>
//             </div>

//             {myOrders.length === 0 ? (
//               <div className="rounded-2xl border border-[#E3DED3] bg-white p-8 text-center dark:border-[#263B2D] dark:bg-[#142119]">
//                 <p className="text-sm text-[#617364] dark:text-[#A7B8AA]">
//                   You have not placed any orders yet.
//                 </p>
//                 <button
//                   type="button"
//                   onClick={() => onChangeTab('home')}
//                   className="mt-4 rounded-xl bg-[#C2410C] px-4 py-2 text-xs font-semibold text-white dark:bg-[#F97316] dark:text-[#0D1510]"
//                 >
//                   Browse kitchens
//                 </button>
//               </div>
//             ) : (
//               <div className="grid gap-4">
//                 {myOrders.map((order) => (
//                   <div
//                     key={order.id}
//                     className="rounded-2xl border border-[#E3DED3] bg-white p-5 dark:border-[#263B2D] dark:bg-[#142119]"
//                   >
//                     <div className="flex flex-wrap items-start justify-between gap-4">
//                       <div>
//                         <div className="flex items-center gap-3">
//                           <span className="font-mono-tabular text-xs font-semibold text-[#617364] dark:text-[#A7B8AA]">
//                             {order.id}
//                           </span>
//                           <StatusLabel status={order.status} />
//                         </div>
//                         <h3 className="font-display mt-1 text-lg font-bold text-[#18261B] dark:text-[#F4F5EF]">
//                           {order.restaurantName}
//                         </h3>
//                         <p className="mt-0.5 text-xs text-[#617364] dark:text-[#A7B8AA]">
//                           {new Date(order.placedAt).toLocaleString()} · {order.paymentMethod}
//                         </p>
//                       </div>

//                       <div className="flex items-center gap-3">
//                         <span className="font-mono-tabular text-base font-bold text-[#18261B] dark:text-[#F4F5EF]">
//                           {formatInr(order.total)}
//                         </span>
//                         <button
//                           type="button"
//                           onClick={() => onShowOrder(order)}
//                           className="rounded-lg border border-[#E3DED3] px-3 py-1.5 text-xs font-semibold text-[#18261B] hover:bg-[#ECF4EE] whitespace-nowrap shrink-0 dark:border-[#263B2D] dark:text-[#F4F5EF] dark:hover:bg-[#192A20]"
//                         >
//                           Receipt
//                         </button>
//                         {order.status === 'Placed' && (
//                           <button
//                             type="button"
//                             onClick={() => onUpdateOrderStatus(order.id, 'Cancelled')}
//                             className="rounded-lg border border-[#FECACA] px-3 py-1.5 text-xs font-semibold text-[#B91C1C] hover:bg-[#FEF2F2] whitespace-nowrap shrink-0 dark:border-[#5B231E] dark:text-[#FCA5A5]"
//                           >
//                             Cancel
//                           </button>
//                         )}
//                       </div>
//                     </div>

//                     <div className="mt-3 border-t border-[#EAE5DB] pt-3 text-xs text-[#617364] dark:border-[#263B2D] dark:text-[#A7B8AA]">
//                       {order.items.map((i) => `${i.qty} × ${i.name}`).join(' · ')}
//                     </div>
//                   </div>
//                 ))}
//               </div>
//             )}
//           </div>
//         )}

//         {/* ================= RESTAURANT OWNER PORTAL ================= */}
//         {me.role === 'OWNER' && !ownerRestaurant && (
//           <div className="rounded-2xl border border-[#E3DED3] bg-white p-8 text-center dark:border-[#263B2D] dark:bg-[#142119]">
//             <h2 className="font-display text-lg font-bold text-[#18261B] dark:text-[#F4F5EF]">
//               No kitchen linked to this owner account
//             </h2>
//             <p className="mt-1 text-sm text-[#617364] dark:text-[#A7B8AA]">
//               Sign out and register a new kitchen partner account, or restore baseline data from Admin.
//             </p>
//           </div>
//         )}

//         {me.role === 'OWNER' && activeTab === 'home' && ownerRestaurant && (
//           <div className="grid gap-6">
//             <div className="flex flex-wrap items-center justify-between gap-4">
//               <div>
//                 <p className="text-xs font-semibold text-[#1E6B3A] dark:text-[#4ADE80]">
//                   {ownerRestaurant.cuisine} · {ownerRestaurant.area}
//                 </p>
//                 <h1 className="font-display text-2xl font-bold text-[#18261B] dark:text-[#F4F5EF]">
//                   {ownerRestaurant.name}
//                 </h1>
//               </div>

//               <div className="flex flex-wrap items-center gap-3">
//                 <button
//                   type="button"
//                   onClick={() =>
//                     onToggleRestaurant(ownerRestaurant.id, !ownerRestaurant.isOpen)
//                   }
//                   className={`rounded-xl px-4 py-2 text-xs font-semibold whitespace-nowrap shrink-0 ${
//                     ownerRestaurant.isOpen
//                       ? 'bg-[#1E6B3A] text-white dark:bg-[#4ADE80] dark:text-[#0D1510]'
//                       : 'bg-[#B91C1C] text-white'
//                   }`}
//                 >
//                   {ownerRestaurant.isOpen
//                     ? 'Kitchen Open (Click to Close)'
//                     : 'Kitchen Closed (Click to Open)'}
//                 </button>
//                 <button
//                   type="button"
//                   onClick={() => onChangeTab('listings')}
//                   className="rounded-xl bg-[#C2410C] px-4 py-2 text-xs font-semibold text-white hover:bg-[#9A3412] whitespace-nowrap shrink-0 dark:bg-[#F97316] dark:text-[#0D1510]"
//                 >
//                   + Add food listing
//                 </button>
//               </div>
//             </div>

//             <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
//               <StatCard label="Listed dishes" value={ownerMenuItems.length} />
//               <StatCard
//                 label="Active orders"
//                 value={
//                   ownerOrders.filter(
//                     (o) => o.status !== 'Delivered' && o.status !== 'Cancelled'
//                   ).length
//                 }
//               />
//               <StatCard
//                 label="Delivered orders"
//                 value={ownerOrders.filter((o) => o.status === 'Delivered').length}
//               />
//               <StatCard label="Kitchen revenue" value={formatInr(ownerRevenue)} />
//             </div>

//             <div className="rounded-2xl border border-[#E3DED3] bg-white p-5 dark:border-[#263B2D] dark:bg-[#142119]">
//               <div className="flex items-center justify-between pb-3">
//                 <h2 className="font-display text-lg font-bold text-[#18261B] dark:text-[#F4F5EF]">
//                   Recent orders for {ownerRestaurant.name}
//                 </h2>
//                 <button
//                   type="button"
//                   onClick={() => onChangeTab('orders')}
//                   className="text-xs font-semibold text-[#C2410C] hover:underline dark:text-[#FB923C]"
//                 >
//                   Manage queue
//                 </button>
//               </div>

//               {ownerOrders.length === 0 ? (
//                 <p className="py-6 text-sm text-[#617364] dark:text-[#A7B8AA]">
//                   No orders received yet.
//                 </p>
//               ) : (
//                 <div className="overflow-x-auto">
//                   <table className="w-full text-left text-xs">
//                     <thead>
//                       <tr className="border-b border-[#EAE5DB] text-[#617364] dark:border-[#263B2D] dark:text-[#A7B8AA]">
//                         <th className="pb-2.5 font-medium">Order</th>
//                         <th className="pb-2.5 font-medium">Customer</th>
//                         <th className="pb-2.5 font-medium">Items</th>
//                         <th className="pb-2.5 font-medium">Amount</th>
//                         <th className="pb-2.5 font-medium">Status</th>
//                       </tr>
//                     </thead>
//                     <tbody className="divide-y divide-[#F3EFE7] dark:divide-[#192A20]">
//                       {ownerOrders.slice(0, 6).map((o) => (
//                         <tr key={o.id}>
//                           <td className="font-mono-tabular py-3 font-semibold">{o.id}</td>
//                           <td className="py-3">{o.customerName}</td>
//                           <td className="py-3 text-[#617364] dark:text-[#A7B8AA]">
//                             {o.items.map((i) => `${i.qty}× ${i.name}`).join(', ')}
//                           </td>
//                           <td className="font-mono-tabular py-3 font-semibold">
//                             {formatInr(o.total)}
//                           </td>
//                           <td className="py-3">
//                             <StatusLabel status={o.status} />
//                           </td>
//                         </tr>
//                       ))}
//                     </tbody>
//                   </table>
//                 </div>
//               )}
//             </div>
//           </div>
//         )}

//         {me.role === 'OWNER' && activeTab === 'listings' && ownerRestaurant && (
//           <div className="grid items-start gap-8 lg:grid-cols-12">
//             <form
//               onSubmit={handleAddDishSubmit}
//               className="grid gap-4 rounded-2xl border border-[#E3DED3] bg-white p-6 lg:col-span-5 dark:border-[#263B2D] dark:bg-[#142119]"
//             >
//               <div>
//                 <h2 className="font-display text-xl font-bold text-[#18261B] dark:text-[#F4F5EF]">
//                   Add food listing
//                 </h2>
//                 <p className="mt-1 text-xs text-[#617364] dark:text-[#A7B8AA]">
//                   Publish a new dish directly to {ownerRestaurant.name}.
//                 </p>
//               </div>

//               <div>
//                 <label className="mb-1 block text-xs font-medium text-[#4F6253] dark:text-[#A7B8AA]">
//                   Dish name
//                 </label>
//                 <input
//                   type="text"
//                   required
//                   value={dishName}
//                   onChange={(e) => setDishName(e.target.value)}
//                   placeholder="e.g. Hyderabadi Chicken Biryani"
//                   className="w-full rounded-lg border border-[#E3DED3] bg-[#FAF8F4] px-3 py-2 text-sm text-[#18261B] focus-visible:outline-2 focus-visible:outline-[#C2410C] dark:border-[#263B2D] dark:bg-[#0D1510] dark:text-[#F4F5EF]"
//                 />
//               </div>

//               <div className="grid grid-cols-2 gap-3">
//                 <div>
//                   <label className="mb-1 block text-xs font-medium text-[#4F6253] dark:text-[#A7B8AA]">
//                     Category
//                   </label>
//                   <input
//                     type="text"
//                     required
//                     value={dishCategory}
//                     onChange={(e) => setDishCategory(e.target.value)}
//                     placeholder="Mains, Starters, Pizza"
//                     className="w-full rounded-lg border border-[#E3DED3] bg-[#FAF8F4] px-3 py-2 text-sm text-[#18261B] focus-visible:outline-2 focus-visible:outline-[#C2410C] dark:border-[#263B2D] dark:bg-[#0D1510] dark:text-[#F4F5EF]"
//                   />
//                 </div>
//                 <div>
//                   <label className="mb-1 block text-xs font-medium text-[#4F6253] dark:text-[#A7B8AA]">
//                     Price (₹)
//                   </label>
//                   <input
//                     type="number"
//                     min={1}
//                     max={25000}
//                     required
//                     value={dishPrice}
//                     onChange={(e) => setDishPrice(e.target.value)}
//                     className="w-full rounded-lg border border-[#E3DED3] bg-[#FAF8F4] px-3 py-2 text-sm text-[#18261B] focus-visible:outline-2 focus-visible:outline-[#C2410C] dark:border-[#263B2D] dark:bg-[#0D1510] dark:text-[#F4F5EF]"
//                   />
//                 </div>
//               </div>

//               <div className="grid grid-cols-3 gap-3">
//                 <div>
//                   <label className="mb-1 block text-xs font-medium text-[#4F6253] dark:text-[#A7B8AA]">
//                     Prep (min)
//                   </label>
//                   <input
//                     type="number"
//                     min={3}
//                     max={120}
//                     required
//                     value={dishPrepTime}
//                     onChange={(e) => setDishPrepTime(e.target.value)}
//                     className="w-full rounded-lg border border-[#E3DED3] bg-[#FAF8F4] px-3 py-2 text-sm text-[#18261B] focus-visible:outline-2 focus-visible:outline-[#C2410C] dark:border-[#263B2D] dark:bg-[#0D1510] dark:text-[#F4F5EF]"
//                   />
//                 </div>
//                 <div>
//                   <label className="mb-1 block text-xs font-medium text-[#4F6253] dark:text-[#A7B8AA]">
//                     Spice
//                   </label>
//                   <select
//                     value={dishSpice}
//                     onChange={(e) => setDishSpice(e.target.value as SpiceLevel)}
//                     className="w-full rounded-lg border border-[#E3DED3] bg-[#FAF8F4] px-3 py-2 text-sm text-[#18261B] focus-visible:outline-2 focus-visible:outline-[#C2410C] dark:border-[#263B2D] dark:bg-[#0D1510] dark:text-[#F4F5EF]"
//                   >
//                     <option value="None">None</option>
//                     <option value="Mild">Mild</option>
//                     <option value="Medium">Medium</option>
//                     <option value="Hot">Hot</option>
//                   </select>
//                 </div>
//                 <div>
//                   <label className="mb-1 block text-xs font-medium text-[#4F6253] dark:text-[#A7B8AA]">
//                     Dietary
//                   </label>
//                   <select
//                     value={dishVeg ? 'veg' : 'nonveg'}
//                     onChange={(e) => setDishVeg(e.target.value === 'veg')}
//                     className="w-full rounded-lg border border-[#E3DED3] bg-[#FAF8F4] px-3 py-2 text-sm text-[#18261B] focus-visible:outline-2 focus-visible:outline-[#C2410C] dark:border-[#263B2D] dark:bg-[#0D1510] dark:text-[#F4F5EF]"
//                   >
//                     <option value="veg">Veg</option>
//                     <option value="nonveg">Non-Veg</option>
//                   </select>
//                 </div>
//               </div>

//               <div>
//                 <label className="mb-1 block text-xs font-medium text-[#4F6253] dark:text-[#A7B8AA]">
//                   Description
//                 </label>
//                 <textarea
//                   rows={3}
//                   required
//                   value={dishDesc}
//                   onChange={(e) => setDishDesc(e.target.value)}
//                   placeholder="Describe ingredients, cooking method, and accompaniments"
//                   className="w-full rounded-lg border border-[#E3DED3] bg-[#FAF8F4] px-3 py-2 text-sm text-[#18261B] focus-visible:outline-2 focus-visible:outline-[#C2410C] dark:border-[#263B2D] dark:bg-[#0D1510] dark:text-[#F4F5EF]"
//                 />
//               </div>

//               <button
//                 type="submit"
//                 className="w-full rounded-xl bg-[#C2410C] px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#9A3412] dark:bg-[#F97316] dark:text-[#0D1510] dark:hover:bg-[#FB923C]"
//               >
//                 Publish dish to menu
//               </button>
//             </form>

//             <div className="grid gap-4 lg:col-span-7">
//               <div className="flex items-center justify-between">
//                 <h2 className="font-display text-xl font-bold text-[#18261B] dark:text-[#F4F5EF]">
//                   Current menu ({ownerMenuItems.length})
//                 </h2>
//               </div>

//               {ownerMenuItems.map((item) => (
//                 <div
//                   key={item.id}
//                   className="flex items-start justify-between gap-4 rounded-2xl border border-[#E3DED3] bg-white p-4 dark:border-[#263B2D] dark:bg-[#142119]"
//                 >
//                   <div className="min-w-0">
//                     <div className="flex flex-wrap items-center gap-2 text-xs text-[#617364] dark:text-[#A7B8AA]">
//                       <span
//                         className={`font-semibold ${
//                           item.isVeg
//                             ? 'text-[#1E6B3A] dark:text-[#4ADE80]'
//                             : 'text-[#C2410C] dark:text-[#FB923C]'
//                         }`}
//                       >
//                         {item.isVeg ? 'Veg' : 'Non-Veg'}
//                       </span>
//                       <span aria-hidden="true">·</span>
//                       <span>{item.category}</span>
//                       <span aria-hidden="true">·</span>
//                       <span>{item.prepTimeMins} min</span>
//                       <span aria-hidden="true">·</span>
//                       <StatusLabel status={item.isAvailable ? 'Available' : 'Sold out'} />
//                     </div>
//                     <h3 className="mt-1 text-base font-bold text-[#18261B] dark:text-[#F4F5EF]">
//                       {item.name}
//                     </h3>
//                     <p className="mt-1 text-xs text-[#617364] dark:text-[#A7B8AA]">
//                       {item.description}
//                     </p>
//                   </div>

//                   <div className="flex flex-col items-end gap-2 shrink-0">
//                     <span className="font-mono-tabular text-sm font-bold text-[#18261B] dark:text-[#F4F5EF]">
//                       {formatInr(item.price)}
//                     </span>
//                     <div className="flex items-center gap-2">
//                       <button
//                         type="button"
//                         onClick={() => onToggleMenuItem(item.id)}
//                         className="rounded-lg border border-[#E3DED3] px-2.5 py-1 text-xs font-semibold text-[#18261B] hover:bg-[#ECF4EE] whitespace-nowrap shrink-0 dark:border-[#263B2D] dark:text-[#F4F5EF] dark:hover:bg-[#192A20]"
//                       >
//                         {item.isAvailable ? 'Mark sold out' : 'Mark available'}
//                       </button>
//                       <button
//                         type="button"
//                         aria-label={`Delete ${item.name}`}
//                         onClick={() => onDeleteMenuItem(item.id)}
//                         className="rounded-lg border border-[#FECACA] p-1.5 text-[#B91C1C] hover:bg-[#FEF2F2] dark:border-[#5B231E] dark:text-[#FCA5A5]"
//                       >
//                         <Trash2 className="h-3.5 w-3.5" />
//                       </button>
//                     </div>
//                   </div>
//                 </div>
//               ))}
//             </div>
//           </div>
//         )}

//         {me.role === 'OWNER' && activeTab === 'orders' && ownerRestaurant && (
//           <div className="grid gap-5">
//             <div>
//               <h1 className="font-display text-2xl font-bold text-[#18261B] dark:text-[#F4F5EF]">
//                 Incoming kitchen orders
//               </h1>
//               <p className="mt-1 text-sm text-[#617364] dark:text-[#A7B8AA]">
//                 Advance orders from preparation through delivery handoff.
//               </p>
//             </div>

//             {ownerOrders.map((order) => (
//               <div
//                 key={order.id}
//                 className="rounded-2xl border border-[#E3DED3] bg-white p-5 dark:border-[#263B2D] dark:bg-[#142119]"
//               >
//                 <div className="flex flex-wrap items-start justify-between gap-4">
//                   <div>
//                     <div className="flex items-center gap-3">
//                       <span className="font-mono-tabular text-xs font-semibold">
//                         {order.id}
//                       </span>
//                       <StatusLabel status={order.status} />
//                     </div>
//                     <h3 className="mt-1 text-base font-bold text-[#18261B] dark:text-[#F4F5EF]">
//                       {order.customerName} · {order.customerPhone}
//                     </h3>
//                     <p className="mt-0.5 text-xs text-[#617364] dark:text-[#A7B8AA]">
//                       Deliver to: {order.deliveryAddress}
//                     </p>
//                   </div>

//                   <div className="flex flex-wrap items-center gap-2">
//                     <span className="font-mono-tabular mr-2 text-sm font-bold">
//                       {formatInr(order.total)}
//                     </span>
//                     {order.status === 'Placed' && (
//                       <button
//                         type="button"
//                         onClick={() => onUpdateOrderStatus(order.id, 'Preparing')}
//                         className="rounded-lg bg-[#C2410C] px-3 py-1.5 text-xs font-semibold text-white whitespace-nowrap shrink-0 dark:bg-[#F97316] dark:text-[#0D1510]"
//                       >
//                         Start preparing
//                       </button>
//                     )}
//                     {order.status === 'Preparing' && (
//                       <button
//                         type="button"
//                         onClick={() =>
//                           onUpdateOrderStatus(order.id, 'Out for Delivery')
//                         }
//                         className="rounded-lg bg-[#1E6B3A] px-3 py-1.5 text-xs font-semibold text-white whitespace-nowrap shrink-0 dark:bg-[#4ADE80] dark:text-[#0D1510]"
//                       >
//                         Dispatch rider
//                       </button>
//                     )}
//                     {order.status === 'Out for Delivery' && (
//                       <button
//                         type="button"
//                         onClick={() => onUpdateOrderStatus(order.id, 'Delivered')}
//                         className="rounded-lg bg-[#1E6B3A] px-3 py-1.5 text-xs font-semibold text-white whitespace-nowrap shrink-0 dark:bg-[#4ADE80] dark:text-[#0D1510]"
//                       >
//                         Mark delivered
//                       </button>
//                     )}
//                     <button
//                       type="button"
//                       onClick={() => onShowOrder(order)}
//                       className="rounded-lg border border-[#E3DED3] px-3 py-1.5 text-xs font-semibold whitespace-nowrap shrink-0 hover:bg-[#ECF4EE] dark:border-[#263B2D]"
//                     >
//                       Receipt
//                     </button>
//                   </div>
//                 </div>

//                 <div className="mt-3 border-t border-[#EAE5DB] pt-3 text-xs text-[#617364] dark:border-[#263B2D] dark:text-[#A7B8AA]">
//                   {order.items.map((i) => `${i.qty} × ${i.name}`).join(' · ')}
//                   {order.notes ? ` — Note: ${order.notes}` : ''}
//                 </div>
//               </div>
//             ))}
//           </div>
//         )}

//         {/* ================= ADMIN PORTAL ================= */}
//         {me.role === 'ADMIN' && activeTab === 'home' && (
//           <div className="grid gap-6">
//             <div>
//               <h1 className="font-display text-2xl font-bold text-[#18261B] dark:text-[#F4F5EF]">
//                 Platform operations overview
//               </h1>
//               <p className="mt-1 text-sm text-[#617364] dark:text-[#A7B8AA]">
//                 Monitor registered user logins, restaurant partners, and order volume.
//               </p>
//             </div>

//             <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
//               <StatCard label="Registered users" value={db.users.length} />
//               <StatCard label="Partner kitchens" value={db.restaurants.length} />
//               <StatCard label="Total food listings" value={db.menuItems.length} />
//               <StatCard
//                 label="Platform GMV"
//                 value={formatInr(totalPlatformRevenue)}
//               />
//             </div>

//             <div className="rounded-2xl border border-[#E3DED3] bg-white p-5 dark:border-[#263B2D] dark:bg-[#142119]">
//               <h2 className="font-display mb-4 text-lg font-bold text-[#18261B] dark:text-[#F4F5EF]">
//                 All platform orders
//               </h2>
//               <div className="overflow-x-auto">
//                 <table className="w-full text-left text-xs">
//                   <thead>
//                     <tr className="border-b border-[#EAE5DB] text-[#617364] dark:border-[#263B2D] dark:text-[#A7B8AA]">
//                       <th className="pb-2.5 font-medium">Order</th>
//                       <th className="pb-2.5 font-medium">Customer</th>
//                       <th className="pb-2.5 font-medium">Restaurant</th>
//                       <th className="pb-2.5 font-medium">Total</th>
//                       <th className="pb-2.5 font-medium">Status</th>
//                       <th className="pb-2.5 text-right font-medium">Action</th>
//                     </tr>
//                   </thead>
//                   <tbody className="divide-y divide-[#F3EFE7] dark:divide-[#192A20]">
//                     {db.orders.map((o) => (
//                       <tr key={o.id}>
//                         <td className="font-mono-tabular py-3 font-semibold">{o.id}</td>
//                         <td className="py-3">{o.customerName}</td>
//                         <td className="py-3">{o.restaurantName}</td>
//                         <td className="font-mono-tabular py-3 font-semibold">
//                           {formatInr(o.total)}
//                         </td>
//                         <td className="py-3">
//                           <StatusLabel status={o.status} />
//                         </td>
//                         <td className="py-3 text-right">
//                           <button
//                             type="button"
//                             onClick={() => onShowOrder(o)}
//                             className="text-xs font-semibold text-[#C2410C] hover:underline dark:text-[#FB923C]"
//                           >
//                             View receipt
//                           </button>
//                         </td>
//                       </tr>
//                     ))}
//                   </tbody>
//                 </table>
//               </div>
//             </div>
//           </div>
//         )}

//         {me.role === 'ADMIN' && activeTab === 'users' && (
//           <div className="grid gap-6">
//             <div className="flex flex-wrap items-end justify-between gap-4">
//               <div>
//                 <h1 className="font-display text-2xl font-bold text-[#18261B] dark:text-[#F4F5EF]">
//                   User logins &amp; account access
//                 </h1>
//                 <p className="mt-1 text-sm text-[#617364] dark:text-[#A7B8AA]">
//                   Access customer, restaurant owner, and admin accounts stored in the database.
//                 </p>
//               </div>

//               <div className="flex flex-wrap items-center gap-2">
//                 <input
//                   type="search"
//                   value={userSearch}
//                   onChange={(e) => setUserSearch(e.target.value)}
//                   placeholder="Search user, email, phone"
//                   className="rounded-xl border border-[#E3DED3] bg-white px-3 py-1.5 text-xs text-[#18261B] dark:border-[#263B2D] dark:bg-[#142119] dark:text-[#F4F5EF]"
//                 />
//                 {(['ALL', 'CUSTOMER', 'OWNER', 'ADMIN'] as const).map((r) => (
//                   <button
//                     key={r}
//                     type="button"
//                     onClick={() => setRoleFilter(r)}
//                     className={`rounded-lg px-3 py-1.5 text-xs font-semibold whitespace-nowrap shrink-0 ${
//                       roleFilter === r
//                         ? 'bg-[#C2410C] text-white dark:bg-[#F97316] dark:text-[#0D1510]'
//                         : 'border border-[#E3DED3] bg-white text-[#617364] hover:bg-[#ECF4EE] dark:border-[#263B2D] dark:bg-[#142119] dark:text-[#A7B8AA]'
//                     }`}
//                   >
//                     {r === 'ALL' ? 'All roles' : r}
//                   </button>
//                 ))}
//               </div>
//             </div>

//             <div className="rounded-2xl border border-[#E3DED3] bg-white p-5 dark:border-[#263B2D] dark:bg-[#142119]">
//               <div className="overflow-x-auto">
//                 <table className="w-full text-left text-xs">
//                   <thead>
//                     <tr className="border-b border-[#EAE5DB] text-[#617364] dark:border-[#263B2D] dark:text-[#A7B8AA]">
//                       <th className="pb-2.5 font-medium">User</th>
//                       <th className="pb-2.5 font-medium">Login ID / Email</th>
//                       <th className="pb-2.5 font-medium">Phone</th>
//                       <th className="pb-2.5 font-medium">Role</th>
//                       <th className="pb-2.5 font-medium">Logins</th>
//                       <th className="pb-2.5 font-medium">Last login</th>
//                       <th className="pb-2.5 font-medium">Status</th>
//                       <th className="pb-2.5 text-right font-medium">Control</th>
//                     </tr>
//                   </thead>
//                   <tbody className="divide-y divide-[#F3EFE7] dark:divide-[#192A20]">
//                     {filteredUsers.map((u) => {
//                       const rest = u.restaurantId
//                         ? db.restaurants.find((r) => r.id === u.restaurantId)
//                         : null;
//                       return (
//                         <tr key={u.id}>
//                           <td className="py-3 font-semibold text-[#18261B] dark:text-[#F4F5EF]">
//                             <div>{u.name}</div>
//                             {rest && (
//                               <div className="text-[11px] font-normal text-[#617364] dark:text-[#A7B8AA]">
//                                 Kitchen: {rest.name}
//                               </div>
//                             )}
//                           </td>
//                           <td className="py-3">
//                             <div>{u.user}</div>
//                             {u.email !== u.user && (
//                               <div className="text-[11px] text-[#617364] dark:text-[#A7B8AA]">
//                                 {u.email}
//                               </div>
//                             )}
//                           </td>
//                           <td className="font-mono-tabular py-3">{u.phone}</td>
//                           <td className="py-3 font-semibold">{u.role}</td>
//                           <td className="font-mono-tabular py-3">{u.loginCount}</td>
//                           <td className="py-3 text-[#617364] dark:text-[#A7B8AA]">
//                             {u.lastLoginAt
//                               ? new Date(u.lastLoginAt).toLocaleString()
//                               : 'Never'}
//                           </td>
//                           <td className="py-3">
//                             <StatusLabel status={u.active ? 'Active' : 'Suspended'} />
//                           </td>
//                           <td className="py-3 text-right">
//                             {u.id !== me.id ? (
//                               <button
//                                 type="button"
//                                 onClick={() => onToggleUser(u.id)}
//                                 className="rounded-lg border border-[#E3DED3] px-2.5 py-1 text-xs font-semibold hover:bg-[#ECF4EE] whitespace-nowrap shrink-0 dark:border-[#263B2D] dark:hover:bg-[#192A20]"
//                               >
//                                 {u.active ? 'Suspend' : 'Activate'}
//                               </button>
//                             ) : (
//                               <span className="text-[#617364] dark:text-[#A7B8AA]">
//                                 Current
//                               </span>
//                             )}
//                           </td>
//                         </tr>
//                       );
//                     })}
//                   </tbody>
//                 </table>
//               </div>
//             </div>

//             {/* Supabase Auth Login Events Feed */}
//             <div className="rounded-2xl border border-[#E3DED3] bg-white p-5 dark:border-[#263B2D] dark:bg-[#142119]">
//               <div className="flex items-center justify-between pb-3">
//                 <div>
//                   <h2 className="font-display text-lg font-bold text-[#18261B] dark:text-[#F4F5EF]">
//                     Supabase authentication login events
//                   </h2>
//                   <p className="text-xs text-[#617364] dark:text-[#A7B8AA]">
//                     Live rows from `public.login_events` when Supabase Auth is active.
//                   </p>
//                 </div>
//                 <button
//                   type="button"
//                   onClick={onRefreshSupabaseEvents}
//                   className="inline-flex items-center gap-1.5 rounded-lg border border-[#E3DED3] px-3 py-1.5 text-xs font-semibold hover:bg-[#ECF4EE] whitespace-nowrap shrink-0 dark:border-[#263B2D] dark:hover:bg-[#192A20]"
//                 >
//                   <RefreshCw className="h-3.5 w-3.5" />
//                   Refresh
//                 </button>
//               </div>

//               {supabaseEvents.length === 0 ? (
//                 <p className="py-4 text-xs text-[#617364] dark:text-[#A7B8AA]">
//                   No remote Supabase Auth login events returned for the current session. Local portal login counts above remain fully tracked.
//                 </p>
//               ) : (
//                 <div className="overflow-x-auto">
//                   <table className="w-full text-left text-xs">
//                     <thead>
//                       <tr className="border-b border-[#EAE5DB] text-[#617364] dark:border-[#263B2D] dark:text-[#A7B8AA]">
//                         <th className="pb-2 font-medium">Email</th>
//                         <th className="pb-2 font-medium">Role</th>
//                         <th className="pb-2 font-medium">Time</th>
//                         <th className="pb-2 font-medium">Client</th>
//                       </tr>
//                     </thead>
//                     <tbody className="divide-y divide-[#F3EFE7] dark:divide-[#192A20]">
//                       {supabaseEvents.map((ev) => (
//                         <tr key={ev.id}>
//                           <td className="py-2.5">{ev.email}</td>
//                           <td className="py-2.5">{ev.role}</td>
//                           <td className="py-2.5">
//                             {new Date(ev.logged_in_at).toLocaleString()}
//                           </td>
//                           <td className="max-w-xs truncate py-2.5 text-[#617364] dark:text-[#A7B8AA]">
//                             {ev.user_agent}
//                           </td>
//                         </tr>
//                       ))}
//                     </tbody>
//                   </table>
//                 </div>
//               )}
//             </div>
//           </div>
//         )}

//         {me.role === 'ADMIN' && activeTab === 'restaurants' && (
//           <div className="grid gap-6">
//             <div>
//               <h1 className="font-display text-2xl font-bold text-[#18261B] dark:text-[#F4F5EF]">
//                 Restaurants &amp; food listings
//               </h1>
//               <p className="mt-1 text-sm text-[#617364] dark:text-[#A7B8AA]">
//                 Inspect all partner kitchens, active status, and dish counts.
//               </p>
//             </div>

//             <div className="grid gap-4 md:grid-cols-2">
//               {db.restaurants.map((rest) => {
//                 const owner = db.users.find((u) => u.id === rest.ownerId);
//                 const dishes = db.menuItems.filter(
//                   (m) => m.restaurantId === rest.id
//                 );
//                 return (
//                   <div
//                     key={rest.id}
//                     className="rounded-2xl border border-[#E3DED3] bg-white p-5 dark:border-[#263B2D] dark:bg-[#142119]"
//                   >
//                     <div className="flex items-start justify-between gap-4">
//                       <div>
//                         <h3 className="font-display text-lg font-bold text-[#18261B] dark:text-[#F4F5EF]">
//                           {rest.name}
//                         </h3>
//                         <p className="text-xs text-[#617364] dark:text-[#A7B8AA]">
//                           {rest.cuisine} · {rest.area} · Owner: {owner?.name || 'Unknown'}
//                         </p>
//                       </div>
//                       <button
//                         type="button"
//                         onClick={() => onToggleRestaurant(rest.id, !rest.isOpen)}
//                         className="rounded-lg border border-[#E3DED3] px-3 py-1.5 text-xs font-semibold whitespace-nowrap shrink-0 hover:bg-[#ECF4EE] dark:border-[#263B2D] dark:hover:bg-[#192A20]"
//                       >
//                         {rest.isOpen ? 'Close kitchen' : 'Open kitchen'}
//                       </button>
//                     </div>

//                     <div className="mt-3 flex items-center gap-3 text-xs text-[#617364] dark:text-[#A7B8AA]">
//                       <StatusLabel status={rest.isOpen ? 'Open' : 'Closed'} />
//                       <span aria-hidden="true">·</span>
//                       <span className="font-mono-tabular">{dishes.length} dishes</span>
//                       <span aria-hidden="true">·</span>
//                       <span className="font-mono-tabular">
//                         Min {formatInr(rest.minOrder)}
//                       </span>
//                     </div>
//                   </div>
//                 );
//               })}
//             </div>
//           </div>
//         )}

//         {me.role === 'ADMIN' && activeTab === 'audit' && (
//           <div className="grid gap-6">
//             <div className="flex flex-wrap items-center justify-between gap-4">
//               <div>
//                 <h1 className="font-display text-2xl font-bold text-[#18261B] dark:text-[#F4F5EF]">
//                   System audit log
//                 </h1>
//                 <p className="mt-1 text-sm text-[#617364] dark:text-[#A7B8AA]">
//                   Chronological record of logins, registrations, menu changes, and orders.
//                 </p>
//               </div>
//               <button
//                 type="button"
//                 onClick={onResetDemo}
//                 className="rounded-xl border border-[#E3DED3] bg-white px-4 py-2 text-xs font-semibold text-[#18261B] hover:bg-[#ECF4EE] whitespace-nowrap shrink-0 dark:border-[#263B2D] dark:bg-[#142119] dark:text-[#F4F5EF]"
//               >
//                 Reset baseline data
//               </button>
//             </div>

//             <div className="rounded-2xl border border-[#E3DED3] bg-white p-5 dark:border-[#263B2D] dark:bg-[#142119]">
//               <div className="divide-y divide-[#F3EFE7] dark:divide-[#192A20]">
//                 {db.log.map((entry) => (
//                   <div
//                     key={entry.id}
//                     className="flex flex-wrap items-center justify-between gap-2 py-3 text-xs"
//                   >
//                     <div>
//                       <span className="font-mono-tabular font-bold text-[#1E6B3A] dark:text-[#4ADE80]">
//                         {entry.act}
//                       </span>{' '}
//                       <span className="font-semibold text-[#18261B] dark:text-[#F4F5EF]">
//                         {entry.who}
//                       </span>{' '}
//                       <span className="text-[#617364] dark:text-[#A7B8AA]">
//                         ({entry.role}) — {entry.det}
//                       </span>
//                     </div>
//                     <span className="font-mono-tabular text-[#617364] dark:text-[#A7B8AA]">
//                       {new Date(entry.ts).toLocaleString()}
//                     </span>
//                   </div>
//                 ))}
//               </div>
//             </div>
//           </div>
//         )}
//       </main>
//     </div>
//   );
// }


import { useEffect, useState, type FormEvent } from 'react';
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
  MapPin,
  User as UserIcon,
  AlertTriangle,
  ShieldAlert,
  SlidersHorizontal,
} from 'lucide-react';
import {
  CartItem,
  CustomerProfileUpdateInput,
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
import {
  COMMON_ALLERGENS,
  DIETARY_PREFERENCES,
  HEALTH_RESTRICTIONS,
  HERO_BANNER_IMAGE,
  evaluateDishForCustomer,
  formatInr,
} from '../lib/deliveryStore';
import { CustomerProfileView } from './CustomerProfileView';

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
  onSaveCustomerProfile: (input: CustomerProfileUpdateInput) => boolean;
  onRefreshSupabaseEvents: () => void;
  onResetDemo: () => void;
  onShowOrder: (order: Order) => void;
}

const NAV: Record<Role, Array<[string, string]>> = {
  CUSTOMER: [
    ['home', 'Order food'],
    ['orders', 'My orders'],
    ['profile', 'Profile'],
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
  if (
    status === 'Delivered' ||
    status === 'Active' ||
    status === 'Open' ||
    status === 'Available'
  ) {
    return (
      <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#1E6B3A] dark:text-[#4ADE80]">
        <CheckCircle2 className="h-3.5 w-3.5 shrink-0" />
        {status}
      </span>
    );
  }
  if (status === 'Preparing') {
    return (
      <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#C2410C] dark:text-[#FB923C]">
        <ChefHat className="h-3.5 w-3.5 shrink-0" />
        {status}
      </span>
    );
  }
  if (status === 'Out for Delivery') {
    return (
      <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#1E6B3A] dark:text-[#4ADE80]">
        <Truck className="h-3.5 w-3.5 shrink-0" />
        {status}
      </span>
    );
  }
  if (status === 'Placed') {
    return (
      <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#C2410C] dark:text-[#FB923C]">
        <Clock className="h-3.5 w-3.5 shrink-0" />
        {status}
      </span>
    );
  }
  return (
    <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#B91C1C] dark:text-[#FCA5A5]">
      <XCircle className="h-3.5 w-3.5 shrink-0" />
      {status}
    </span>
  );
}

function StatCard({ label, value }: { label: string; value: string | number }) {
  return (
    <div className="rounded-2xl border border-[#E3DED3] bg-white px-5 py-4 dark:border-[#263B2D] dark:bg-[#142119]">
      <div className="text-xs font-medium text-[#617364] dark:text-[#A7B8AA]">
        {label}
      </div>
      <div className="font-display font-mono-tabular mt-1 text-2xl font-bold text-[#18261B] dark:text-[#F4F5EF]">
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
  onSaveCustomerProfile,
  onRefreshSupabaseEvents,
  onResetDemo,
  onShowOrder,
}: PortalShellProps) {
  const customerProfile = me.healthProfile;
  const hasHealthProfile = Boolean(
    customerProfile &&
      (customerProfile.allergies.length > 0 ||
        customerProfile.dietaryPreferences.length > 0 ||
        customerProfile.healthRestrictions.length > 0)
  );

  // Customer ordering state
  const [selectedRestId, setSelectedRestId] = useState<string>(
    db.restaurants[0]?.id || 'REST-101'
  );
  const [vegFilter, setVegFilter] = useState(false);
  const [dishSearch, setDishSearch] = useState('');
  const [profileFilterEnabled, setProfileFilterEnabled] = useState(hasHealthProfile);
  const [browseScope, setBrowseScope] = useState<'kitchen' | 'all'>('kitchen');
  const [confirmAllergyDishId, setConfirmAllergyDishId] = useState<string | null>(null);
  const [cart, setCart] = useState<CartItem[]>([]);
  const [deliveryAddress, setDeliveryAddress] = useState(me.address || '');
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>('UPI');
  const [orderNotes, setOrderNotes] = useState('');

  useEffect(() => {
    setDeliveryAddress(me.address || '');
  }, [me.address]);

  useEffect(() => {
    if (hasHealthProfile) {
      setProfileFilterEnabled(true);
    } else {
      setProfileFilterEnabled(false);
    }
  }, [
    hasHealthProfile,
    customerProfile?.allergies.length,
    customerProfile?.dietaryPreferences.length,
    customerProfile?.healthRestrictions.length,
  ]);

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
  const [dishCalories, setDishCalories] = useState('');
  const [dishAllergens, setDishAllergens] = useState<string[]>([]);
  const [dishDietaryTags, setDishDietaryTags] = useState<string[]>(['Vegetarian']);
  const [dishHealthTags, setDishHealthTags] = useState<string[]>([]);
  const [dishDesc, setDishDesc] = useState('');

  // Admin user filter state
  const [roleFilter, setRoleFilter] = useState<'ALL' | Role>('ALL');
  const [userSearch, setUserSearch] = useState('');

  const navItems = NAV[me.role] || [];
  const activeTab = navItems.some(([k]) => k === tab) ? tab : 'home';

  const activeRestaurant =
    db.restaurants.find((r) => r.id === selectedRestId) || db.restaurants[0];

  const baseScopeDishes = db.menuItems.filter((m) => {
    const matchesKitchen =
      browseScope === 'all' || m.restaurantId === activeRestaurant?.id;
    const matchesVeg = !vegFilter || m.isVeg;
    const q = dishSearch.trim().toLowerCase();
    const matchesQuery =
      !q ||
      m.name.toLowerCase().includes(q) ||
      m.category.toLowerCase().includes(q) ||
      m.description.toLowerCase().includes(q);
    return matchesKitchen && matchesVeg && matchesQuery;
  });

  const matchingScopeCount = baseScopeDishes.filter(
    (m) => evaluateDishForCustomer(m, customerProfile).isRecommended
  ).length;

  const restaurantDishes = baseScopeDishes.filter((m) => {
    if (!hasHealthProfile || !profileFilterEnabled) return true;
    return evaluateDishForCustomer(m, customerProfile).isRecommended;
  });

  const addToCart = (itemId: string, forceAdd = false) => {
    const item = db.menuItems.find((m) => m.id === itemId);
    if (!item || !item.isAvailable) return;

    if (!forceAdd && hasHealthProfile) {
      const compat = evaluateDishForCustomer(item, customerProfile);
      if (!compat.isSafe) {
        setConfirmAllergyDishId(item.id);
        return;
      }
    }
    setConfirmAllergyDishId(null);

    setCart((prev) => {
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
      allergens: dishAllergens,
      dietaryTags: dishDietaryTags,
      healthTags: dishHealthTags,
      calories: dishCalories,
    });
    if (ok) {
      setDishName('');
      setDishDesc('');
      setDishPrice('295');
      setDishCalories('');
      setDishAllergens([]);
      setDishDietaryTags(dishVeg ? ['Vegetarian'] : []);
      setDishHealthTags([]);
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
    <div className="min-h-screen bg-[#FAF8F4] text-[#18261B] dark:bg-[#0D1510] dark:text-[#F4F5EF]">
      {/* Portal Top Bar */}
      <header className="no-print sticky top-0 z-30 border-b border-[#162B20] bg-[#081811]/95 text-[#E8EFEA] backdrop-blur-md">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-6 px-6 py-3">
          <div className="flex items-center gap-2.5 shrink-0">
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#F59E0B] text-[#081811] shadow-xs">
              <MapPin className="h-4 w-4 stroke-[2.4]" />
            </span>
            <span className="font-display text-xl font-extrabold tracking-tight text-white whitespace-nowrap">
              Savora
            </span>
          </div>

          <nav
            aria-label="Portal navigation"
            className="hidden items-center gap-6 text-sm font-medium md:flex"
          >
            {navItems.map(([key, label]) => {
              const displayLabel =
                me.role === 'CUSTOMER' && key === 'orders'
                  ? `Orders (${myOrders.length})`
                  : me.role === 'OWNER' && key === 'orders'
                    ? `Orders (${ownerOrders.length})`
                    : me.role === 'CUSTOMER' && key === 'home'
                      ? 'Menu'
                      : label;
              return (
                <button
                  key={key}
                  type="button"
                  onClick={() => onChangeTab(key)}
                  className={`border-b-2 py-1 transition-colors whitespace-nowrap shrink-0 ${
                    activeTab === key
                      ? 'border-[#F59E0B] font-semibold text-[#F59E0B]'
                      : 'border-transparent text-[#CBD5CE] hover:text-white'
                  }`}
                >
                  {displayLabel}
                </button>
              );
            })}
            {me.role === 'CUSTOMER' && (
              <button
                type="button"
                onClick={() => {
                  onChangeTab('home');
                  requestAnimationFrame(() => {
                    document
                      .getElementById('cart-panel')
                      ?.scrollIntoView({ behavior: 'smooth', block: 'start' });
                  });
                }}
                className="border-b-2 border-transparent py-1 text-[#CBD5CE] transition-colors hover:text-white whitespace-nowrap shrink-0"
              >
                Cart ({cart.reduce((s, c) => s + c.qty, 0)})
              </button>
            )}
            <button
              type="button"
              onClick={onLogout}
              className="inline-flex items-center gap-1.5 border-b-2 border-transparent py-1 text-[#CBD5CE] transition-colors hover:text-white whitespace-nowrap shrink-0"
            >
              <LogOut className="h-3.5 w-3.5" />
              Sign out
            </button>
          </nav>

          <div className="flex items-center gap-2.5 shrink-0">
            {me.role === 'CUSTOMER' ? (
              <button
                type="button"
                onClick={() => onChangeTab('profile')}
                aria-label="Open customer profile"
                className={`hidden items-center gap-1.5 rounded-xl border px-3 py-2 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 lg:inline-flex ${
                  activeTab === 'profile'
                    ? 'border-[#F59E0B] bg-[#193326] text-[#F59E0B]'
                    : 'border-[#1E3529] bg-[#12261C] text-[#E8EFEA] hover:bg-[#193326]'
                }`}
              >
                <UserIcon className="h-3.5 w-3.5 text-[#F59E0B]" />
                <span className="max-w-[120px] truncate">{me.name}</span>
              </button>
            ) : (
              <span className="hidden max-w-[130px] truncate text-xs font-medium text-[#9DB3A6] lg:inline">
                {me.name}
              </span>
            )}
            <button
              type="button"
              onClick={onToggleTheme}
              aria-label="Toggle color theme"
              className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#1E3529] bg-[#12261C] text-[#F59E0B] transition-colors hover:bg-[#193326]"
            >
              {dark ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
            </button>

            {me.role === 'CUSTOMER' ? (
              <button
                type="button"
                onClick={() => {
                  onChangeTab('home');
                  requestAnimationFrame(() => {
                    document
                      .getElementById('cart-panel')
                      ?.scrollIntoView({ behavior: 'smooth', block: 'start' });
                  });
                }}
                className="font-mono-tabular inline-flex items-center gap-2 rounded-xl bg-[#F59E0B] px-4 py-2.5 text-sm font-bold text-[#081811] transition-colors hover:bg-[#FBBF24] whitespace-nowrap shrink-0"
              >
                <ShoppingBag className="h-4 w-4 stroke-[2.2]" />
                {cart.length > 0 ? `Checkout · ${formatInr(cartTotal)}` : 'Order food'}
              </button>
            ) : me.role === 'OWNER' ? (
              <button
                type="button"
                onClick={() => onChangeTab('listings')}
                className="inline-flex items-center gap-2 rounded-xl bg-[#F59E0B] px-4 py-2.5 text-sm font-bold text-[#081811] transition-colors hover:bg-[#FBBF24] whitespace-nowrap shrink-0"
              >
                <Plus className="h-4 w-4 stroke-[2.4]" />
                Add dish
              </button>
            ) : (
              <button
                type="button"
                onClick={onLogout}
                className="inline-flex items-center gap-2 rounded-xl bg-[#F59E0B] px-4 py-2.5 text-sm font-bold text-[#081811] transition-colors hover:bg-[#FBBF24] whitespace-nowrap shrink-0"
              >
                <LogOut className="h-4 w-4 stroke-[2.2]" />
                Sign out
              </button>
            )}
          </div>
        </div>

        {/* Mobile Nav Strip */}
        <div className="flex items-center gap-5 overflow-x-auto border-t border-[#162B20] px-6 py-2 text-xs font-medium md:hidden">
          {navItems.map(([key, label]) => (
            <button
              key={key}
              type="button"
              onClick={() => onChangeTab(key)}
              className={`border-b-2 py-0.5 whitespace-nowrap shrink-0 ${
                activeTab === key
                  ? 'border-[#F59E0B] font-semibold text-[#F59E0B]'
                  : 'border-transparent text-[#CBD5CE]'
              }`}
            >
              {me.role === 'CUSTOMER' && key === 'home' ? 'Menu' : label}
            </button>
          ))}
          <button
            type="button"
            onClick={onLogout}
            className="py-0.5 text-[#CBD5CE] whitespace-nowrap shrink-0"
          >
            Sign out
          </button>
        </div>
      </header>

      <main className="mx-auto max-w-6xl px-6 py-8">
        {/* ================= CUSTOMER PORTAL ================= */}
        {me.role === 'CUSTOMER' && activeTab === 'home' && (
          <div className="grid items-start gap-8 lg:grid-cols-12">
            <div className="grid gap-6 lg:col-span-8">
              <div>
                <h1 className="font-display text-2xl font-bold text-[#18261B] dark:text-[#F4F5EF]">
                  Order from local kitchens
                </h1>
                <p className="mt-1 text-sm text-[#617364] dark:text-[#A7B8AA]">
                  Choose a restaurant, build your cart, and track delivery in real time.
                </p>
              </div>

              {/* My Allergies & Personalized Menu Filter Bar */}
              <div className="rounded-2xl border border-[#E3DED3] bg-white p-4 dark:border-[#263B2D] dark:bg-[#142119]">
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center gap-2 text-xs font-semibold text-[#1E6B3A] dark:text-[#4ADE80]">
                      <SlidersHorizontal className="h-3.5 w-3.5 shrink-0" />
                      <span>
                        {hasHealthProfile
                          ? 'Your Allergies & Menu Filters'
                          : 'My Allergies & Dietary Profile'}
                      </span>
                    </div>

                    {/* My Allergies Section on Menu Page */}
                    <div className="mt-2.5 flex flex-wrap items-center gap-2">
                      <span className="inline-flex items-center gap-1.5 text-xs font-bold text-[#18261B] dark:text-[#F4F5EF]">
                        <ShieldAlert className="h-3.5 w-3.5 shrink-0 text-[#B91C1C] dark:text-[#FCA5A5]" />
                        My allergies:
                      </span>
                      {customerProfile?.allergies && customerProfile.allergies.length > 0 ? (
                        customerProfile.allergies.map((allergy) => (
                          <span
                            key={allergy}
                            className="inline-flex items-center gap-1 rounded-lg border border-[#FECACA] bg-[#FEF2F2] px-2.5 py-1 text-xs font-semibold text-[#B91C1C] dark:border-[#5B231E] dark:bg-[#3A1614] dark:text-[#FCA5A5]"
                          >
                            {allergy}
                            <button
                              type="button"
                              aria-label={`Remove ${allergy} allergy`}
                              onClick={() =>
                                onSaveCustomerProfile({
                                  phone: me.phone,
                                  address: me.address || deliveryAddress || 'Bengaluru, Karnataka',
                                  healthProfile: {
                                    allergies: customerProfile.allergies.filter(
                                      (a) => a.toLowerCase() !== allergy.toLowerCase()
                                    ),
                                    dietaryPreferences: customerProfile.dietaryPreferences || [],
                                    healthRestrictions: customerProfile.healthRestrictions || [],
                                    healthNotes: customerProfile.healthNotes || '',
                                  },
                                })
                              }
                              className="rounded p-0.5 hover:bg-[#FECACA]/60 dark:hover:bg-[#5B231E]"
                            >
                              <XCircle className="h-3 w-3" />
                            </button>
                          </span>
                        ))
                      ) : (
                        <span className="text-xs text-[#617364] dark:text-[#A7B8AA]">
                          None added yet
                        </span>
                      )}
                    </div>

                    {hasHealthProfile ? (
                      <div className="mt-2 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-[#617364] dark:text-[#A7B8AA]">
                        {customerProfile?.dietaryPreferences &&
                          customerProfile.dietaryPreferences.length > 0 && (
                            <span>
                              <strong className="font-semibold text-[#18261B] dark:text-[#F4F5EF]">
                                Dietary preferences:
                              </strong>{' '}
                              {customerProfile.dietaryPreferences.join(', ')}
                            </span>
                          )}
                        {customerProfile?.healthRestrictions &&
                          customerProfile.healthRestrictions.length > 0 && (
                            <span>
                              <strong className="font-semibold text-[#18261B] dark:text-[#F4F5EF]">
                                Health restrictions:
                              </strong>{' '}
                              {customerProfile.healthRestrictions.join(', ')}
                            </span>
                          )}
                      </div>
                    ) : (
                      <p className="mt-1.5 text-xs text-[#617364] dark:text-[#A7B8AA]">
                        Add your food allergies, dietary preferences, and health restrictions in Profile to filter dishes automatically.
                      </p>
                    )}
                  </div>

                  <div className="flex flex-wrap items-center gap-2 shrink-0">
                    {hasHealthProfile && (
                      <div className="flex items-center gap-1 rounded-xl bg-[#FAF8F4] p-1 dark:bg-[#0D1510]">
                        <button
                          type="button"
                          onClick={() => setProfileFilterEnabled(true)}
                          className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
                            profileFilterEnabled
                              ? 'bg-[#1E6B3A] text-white dark:bg-[#4ADE80] dark:text-[#0D1510]'
                              : 'text-[#617364] hover:text-[#18261B] dark:text-[#A7B8AA] dark:hover:text-white'
                          }`}
                        >
                          Matched ({matchingScopeCount})
                        </button>
                        <button
                          type="button"
                          onClick={() => setProfileFilterEnabled(false)}
                          className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
                            !profileFilterEnabled
                              ? 'bg-[#C2410C] text-white dark:bg-[#F97316] dark:text-[#0D1510]'
                              : 'text-[#617364] hover:text-[#18261B] dark:text-[#A7B8AA] dark:hover:text-white'
                          }`}
                        >
                          All dishes ({baseScopeDishes.length})
                        </button>
                      </div>
                    )}

                    <button
                      type="button"
                      onClick={() => onChangeTab('profile')}
                      className="inline-flex items-center gap-1.5 rounded-xl border border-[#E3DED3] bg-[#FAF8F4] px-3 py-1.5 text-xs font-semibold text-[#18261B] transition-colors hover:bg-[#ECF4EE] whitespace-nowrap shrink-0 dark:border-[#263B2D] dark:bg-[#0D1510] dark:text-[#F4F5EF] dark:hover:bg-[#192A20]"
                    >
                      <UserIcon className="h-3.5 w-3.5 text-[#C2410C] dark:text-[#FB923C]" />
                      {hasHealthProfile ? 'Manage allergies & profile' : 'Add allergies'}
                    </button>
                  </div>
                </div>
              </div>

              {/* Restaurant selector cards */}
              <div className="grid gap-3 sm:grid-cols-2">
                {db.restaurants.map((rest) => {
                  const selected =
                    browseScope === 'kitchen' && activeRestaurant?.id === rest.id;
                  const kitchenMatchCount = db.menuItems.filter(
                    (m) =>
                      m.restaurantId === rest.id &&
                      (!hasHealthProfile ||
                        evaluateDishForCustomer(m, customerProfile).isRecommended)
                  ).length;
                  return (
                    <button
                      key={rest.id}
                      type="button"
                      onClick={() => {
                        setBrowseScope('kitchen');
                        setSelectedRestId(rest.id);
                      }}
                      className={`flex items-center gap-3 rounded-2xl border p-3 text-left transition-colors ${
                        selected
                          ? 'border-[#C2410C] bg-[#FFF7ED] dark:border-[#F97316] dark:bg-[#1D2418]'
                          : 'border-[#E3DED3] bg-white hover:border-[#C6DBC9] dark:border-[#263B2D] dark:bg-[#142119]'
                      }`}
                    >
                      <img
                        src={rest.bannerUrl || HERO_BANNER_IMAGE}
                        alt={rest.name}
                        referrerPolicy="no-referrer"
                        onError={(e) => {
                          e.currentTarget.src = HERO_BANNER_IMAGE;
                        }}
                        className="h-14 w-16 rounded-xl object-cover shrink-0 bg-[#EAE5DB]"
                      />
                      <div className="min-w-0">
                        <div className="flex items-center gap-2">
                          <span className="truncate font-display text-sm font-bold text-[#18261B] dark:text-[#F4F5EF]">
                            {rest.name}
                          </span>
                          {!rest.isOpen && (
                            <span className="text-xs font-semibold text-[#B91C1C] dark:text-[#FCA5A5]">
                              Closed
                            </span>
                          )}
                        </div>
                        <div className="truncate text-xs text-[#617364] dark:text-[#A7B8AA]">
                          {rest.cuisine} · {rest.area}
                        </div>
                        <div className="font-mono-tabular mt-0.5 text-xs text-[#617364] dark:text-[#A7B8AA]">
                          {rest.deliveryTimeMins} min · Min {formatInr(rest.minOrder)}
                          {hasHealthProfile ? ` · ${kitchenMatchCount} safe` : ''}
                        </div>
                      </div>
                    </button>
                  );
                })}
              </div>

              {/* Dish Filter Bar */}
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#E3DED3] pb-4 dark:border-[#263B2D]">
                <div>
                  <h2 className="font-display text-lg font-bold text-[#18261B] dark:text-[#F4F5EF]">
                    {browseScope === 'all'
                      ? 'All Kitchens Menu'
                      : `${activeRestaurant?.name} Menu`}
                  </h2>
                  <p className="text-xs text-[#617364] dark:text-[#A7B8AA]">
                    {browseScope === 'all'
                      ? 'Showing dishes across all Bengaluru partner kitchens.'
                      : activeRestaurant?.description}
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  <div className="flex items-center gap-1 rounded-xl border border-[#E3DED3] bg-white p-0.5 dark:border-[#263B2D] dark:bg-[#142119]">
                    <button
                      type="button"
                      onClick={() => setBrowseScope('kitchen')}
                      className={`rounded-lg px-2.5 py-1 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
                        browseScope === 'kitchen'
                          ? 'bg-[#18261B] text-white dark:bg-[#F59E0B] dark:text-[#081811]'
                          : 'text-[#617364] hover:text-[#18261B] dark:text-[#A7B8AA]'
                      }`}
                    >
                      By kitchen
                    </button>
                    <button
                      type="button"
                      onClick={() => setBrowseScope('all')}
                      className={`rounded-lg px-2.5 py-1 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
                        browseScope === 'all'
                          ? 'bg-[#18261B] text-white dark:bg-[#F59E0B] dark:text-[#081811]'
                          : 'text-[#617364] hover:text-[#18261B] dark:text-[#A7B8AA]'
                      }`}
                    >
                      All kitchens
                    </button>
                  </div>
                  <input
                    type="search"
                    value={dishSearch}
                    onChange={(e) => setDishSearch(e.target.value)}
                    placeholder="Filter dishes"
                    className="rounded-xl border border-[#E3DED3] bg-white px-3 py-1.5 text-xs text-[#18261B] focus-visible:outline-2 focus-visible:outline-[#C2410C] dark:border-[#263B2D] dark:bg-[#142119] dark:text-[#F4F5EF]"
                  />
                  <button
                    type="button"
                    onClick={() => setVegFilter((v) => !v)}
                    className={`inline-flex items-center gap-1 rounded-xl border px-3 py-1.5 text-xs font-semibold whitespace-nowrap shrink-0 ${
                      vegFilter
                        ? 'border-[#1E6B3A] bg-[#1E6B3A] text-white dark:border-[#4ADE80] dark:bg-[#4ADE80] dark:text-[#0D1510]'
                        : 'border-[#E3DED3] bg-white text-[#18261B] hover:bg-[#ECF4EE] dark:border-[#263B2D] dark:bg-[#142119] dark:text-[#F4F5EF]'
                    }`}
                  >
                    <Leaf className="h-3.5 w-3.5" />
                    Veg
                  </button>
                </div>
              </div>

              {/* Dishes List */}
              <div className="grid gap-3">
                {restaurantDishes.length === 0 ? (
                  <div className="rounded-2xl border border-[#E3DED3] bg-white p-6 text-center dark:border-[#263B2D] dark:bg-[#142119]">
                    <p className="text-sm font-semibold text-[#18261B] dark:text-[#F4F5EF]">
                      No dishes match your current filters
                      {browseScope === 'kitchen' ? ` at ${activeRestaurant?.name}` : ''}.
                    </p>
                    <p className="mt-1 text-xs text-[#617364] dark:text-[#A7B8AA]">
                      {hasHealthProfile && profileFilterEnabled
                        ? 'Try viewing safe dishes across all kitchens, toggling "All dishes" to see flagged options, or updating your profile.'
                        : 'Try clearing your search query or switching kitchens.'}
                    </p>
                    <div className="mt-4 flex flex-wrap justify-center gap-2">
                      {browseScope === 'kitchen' && (
                        <button
                          type="button"
                          onClick={() => setBrowseScope('all')}
                          className="rounded-xl bg-[#1E6B3A] px-3.5 py-2 text-xs font-semibold text-white dark:bg-[#4ADE80] dark:text-[#0D1510]"
                        >
                          Show matching dishes from all kitchens
                        </button>
                      )}
                      {hasHealthProfile && profileFilterEnabled && (
                        <button
                          type="button"
                          onClick={() => setProfileFilterEnabled(false)}
                          className="rounded-xl border border-[#E3DED3] px-3.5 py-2 text-xs font-semibold text-[#18261B] dark:border-[#263B2D] dark:text-[#F4F5EF]"
                        >
                          Show all dishes with alerts
                        </button>
                      )}
                    </div>
                  </div>
                ) : (
                  restaurantDishes.map((dish) => {
                    const inCart = cart.find((c) => c.menuItemId === dish.id);
                    const dishKitchen = db.restaurants.find(
                      (r) => r.id === dish.restaurantId
                    );
                    const compat = evaluateDishForCustomer(dish, customerProfile);
                    const conflicts = [
                      ...compat.allergyConflicts.map((a) => `Allergy: ${a}`),
                      ...compat.healthConflicts,
                      ...compat.dietaryConflicts,
                    ];
                    const showConfirmWarning = confirmAllergyDishId === dish.id;

                    return (
                      <div
                        key={dish.id}
                        className="rounded-2xl border border-[#E3DED3] bg-white p-4 dark:border-[#263B2D] dark:bg-[#142119]"
                      >
                        <div className="flex items-start justify-between gap-4">
                          <div className="min-w-0">
                            <div className="flex flex-wrap items-center gap-2 text-xs text-[#617364] dark:text-[#A7B8AA]">
                              <span
                                className={`font-semibold ${
                                  dish.isVeg
                                    ? 'text-[#1E6B3A] dark:text-[#4ADE80]'
                                    : 'text-[#C2410C] dark:text-[#FB923C]'
                                }`}
                              >
                                {dish.isVeg ? 'Veg' : 'Non-Veg'}
                              </span>
                              <span aria-hidden="true">·</span>
                              <span>{dish.category}</span>
                              {browseScope === 'all' && dishKitchen && (
                                <>
                                  <span aria-hidden="true">·</span>
                                  <span className="font-medium text-[#18261B] dark:text-[#F4F5EF]">
                                    {dishKitchen.name}
                                  </span>
                                </>
                              )}
                              <span aria-hidden="true">·</span>
                              <span>Spice: {dish.spiceLevel}</span>
                              <span aria-hidden="true">·</span>
                              <span>{dish.prepTimeMins} min</span>
                              {dish.calories && (
                                <>
                                  <span aria-hidden="true">·</span>
                                  <span className="font-mono-tabular">
                                    {dish.calories} kcal
                                  </span>
                                </>
                              )}
                            </div>

                            <h3 className="mt-1 text-base font-bold text-[#18261B] dark:text-[#F4F5EF]">
                              {dish.name}
                            </h3>
                            <p className="mt-1 text-xs leading-relaxed text-[#617364] dark:text-[#A7B8AA]">
                              {dish.description}
                            </p>

                            <div className="mt-2 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs">
                              <span className="text-[#617364] dark:text-[#A7B8AA]">
                                {dish.allergens && dish.allergens.length > 0
                                  ? `Contains: ${dish.allergens.join(', ')}`
                                  : 'No major allergens listed'}
                              </span>

                              {hasHealthProfile && compat.isRecommended && (
                                <span className="inline-flex items-center gap-1 font-semibold text-[#1E6B3A] dark:text-[#4ADE80]">
                                  <CheckCircle2 className="h-3.5 w-3.5 shrink-0" />
                                  {customerProfile?.allergies.length
                                    ? `Allergy-safe (no ${customerProfile.allergies.join(', ')})`
                                    : 'Matches your profile'}
                                </span>
                              )}

                              {hasHealthProfile && !compat.isRecommended && (
                                <span className="inline-flex items-center gap-1 font-semibold text-[#B91C1C] dark:text-[#FCA5A5]">
                                  <AlertTriangle className="h-3.5 w-3.5 shrink-0" />
                                  {conflicts.join(' · ')}
                                </span>
                              )}
                            </div>
                          </div>

                          <div className="flex flex-col items-end gap-2 shrink-0">
                            <span className="font-mono-tabular text-sm font-bold text-[#18261B] dark:text-[#F4F5EF]">
                              {formatInr(dish.price)}
                            </span>

                            {!dish.isAvailable || !dishKitchen?.isOpen ? (
                              <span className="text-xs font-semibold text-[#B91C1C] dark:text-[#FCA5A5]">
                                Unavailable
                              </span>
                            ) : inCart ? (
                              <div className="inline-flex items-center gap-2 rounded-lg border border-[#C2410C] px-2 py-1 dark:border-[#F97316]">
                                <button
                                  type="button"
                                  aria-label={`Decrease ${dish.name}`}
                                  onClick={() => updateCartQty(dish.id, -1)}
                                  className="p-0.5 text-[#C2410C] dark:text-[#FB923C]"
                                >
                                  <Minus className="h-3.5 w-3.5" />
                                </button>
                                <span className="font-mono-tabular min-w-[16px] text-center text-xs font-bold">
                                  {inCart.qty}
                                </span>
                                <button
                                  type="button"
                                  aria-label={`Increase ${dish.name}`}
                                  onClick={() => updateCartQty(dish.id, 1)}
                                  className="p-0.5 text-[#C2410C] dark:text-[#FB923C]"
                                >
                                  <Plus className="h-3.5 w-3.5" />
                                </button>
                              </div>
                            ) : (
                              <button
                                type="button"
                                onClick={() => addToCart(dish.id)}
                                className="inline-flex items-center gap-1 rounded-lg bg-[#C2410C] px-3.5 py-1.5 text-xs font-semibold text-white transition-colors hover:bg-[#9A3412] whitespace-nowrap shrink-0 dark:bg-[#F97316] dark:text-[#0D1510] dark:hover:bg-[#FB923C]"
                              >
                                <Plus className="h-3.5 w-3.5" />
                                Add
                              </button>
                            )}
                          </div>
                        </div>

                        {showConfirmWarning && (
                          <div className="mt-3 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-[#FECACA] bg-[#FEF2F2] px-3.5 py-2.5 text-xs text-[#B91C1C] dark:border-[#5B231E] dark:bg-[#3A1614] dark:text-[#FCA5A5]">
                            <div className="flex items-center gap-2">
                              <ShieldAlert className="h-4 w-4 shrink-0" />
                              <span>
                                Warning: This dish conflicts with your profile ({conflicts.join(', ')}).
                              </span>
                            </div>
                            <div className="flex items-center gap-2">
                              <button
                                type="button"
                                onClick={() => setConfirmAllergyDishId(null)}
                                className="rounded-lg border border-[#FECACA] px-2.5 py-1 font-semibold hover:bg-white/60 dark:border-[#5B231E]"
                              >
                                Cancel
                              </button>
                              <button
                                type="button"
                                onClick={() => addToCart(dish.id, true)}
                                className="rounded-lg bg-[#B91C1C] px-2.5 py-1 font-semibold text-white hover:bg-[#991B1B]"
                              >
                                Add anyway
                              </button>
                            </div>
                          </div>
                        )}
                      </div>
                    );
                  })
                )}
              </div>
            </div>

            {/* Sticky Cart & Checkout Panel */}
            <aside id="cart-panel" className="lg:sticky lg:top-20 lg:col-span-4">
              <form
                onSubmit={handleCheckout}
                className="rounded-2xl border border-[#E3DED3] bg-white p-5 dark:border-[#263B2D] dark:bg-[#142119]"
              >
                <div className="flex items-center justify-between border-b border-[#EAE5DB] pb-3 dark:border-[#263B2D]">
                  <div className="flex items-center gap-2">
                    <ShoppingBag className="h-4 w-4 text-[#C2410C] dark:text-[#FB923C]" />
                    <h2 className="font-display text-lg font-bold text-[#18261B] dark:text-[#F4F5EF]">
                      Your order bag
                    </h2>
                  </div>
                  <span className="font-mono-tabular text-xs text-[#617364] dark:text-[#A7B8AA]">
                    {cart.reduce((s, c) => s + c.qty, 0)} items
                  </span>
                </div>

                {cart.length === 0 ? (
                  <p className="py-8 text-center text-xs text-[#617364] dark:text-[#A7B8AA]">
                    Add dishes from a kitchen menu to begin checkout.
                  </p>
                ) : (
                  <>
                    <p className="mt-3 text-xs font-semibold text-[#1E6B3A] dark:text-[#4ADE80]">
                      Ordering from {cartRestaurant?.name}
                    </p>

                    <div className="mt-3 grid gap-2.5 border-b border-[#EAE5DB] pb-4 dark:border-[#263B2D]">
                      {cart.map((item) => (
                        <div
                          key={item.menuItemId}
                          className="flex items-center justify-between gap-2 text-xs"
                        >
                          <div className="min-w-0">
                            <div className="truncate font-semibold text-[#18261B] dark:text-[#F4F5EF]">
                              {item.name}
                            </div>
                            <div className="font-mono-tabular text-[#617364] dark:text-[#A7B8AA]">
                              {formatInr(item.price)} each
                            </div>
                          </div>
                          <div className="flex items-center gap-2 shrink-0">
                            <button
                              type="button"
                              onClick={() => updateCartQty(item.menuItemId, -1)}
                              className="rounded border border-[#E3DED3] p-1 hover:bg-[#ECF4EE] dark:border-[#263B2D]"
                            >
                              <Minus className="h-3 w-3" />
                            </button>
                            <span className="font-mono-tabular w-4 text-center font-semibold">
                              {item.qty}
                            </span>
                            <button
                              type="button"
                              onClick={() => updateCartQty(item.menuItemId, 1)}
                              className="rounded border border-[#E3DED3] p-1 hover:bg-[#ECF4EE] dark:border-[#263B2D]"
                            >
                              <Plus className="h-3 w-3" />
                            </button>
                          </div>
                        </div>
                      ))}
                    </div>

                    <div className="mt-4 grid gap-3">
                      <div>
                        <label className="mb-1 block text-xs font-medium text-[#4F6253] dark:text-[#A7B8AA]">
                          Delivery address
                        </label>
                        <textarea
                          rows={2}
                          required
                          value={deliveryAddress}
                          onChange={(e) => setDeliveryAddress(e.target.value)}
                          placeholder="Street, apartment, landmark"
                          className="w-full rounded-lg border border-[#E3DED3] bg-[#FAF8F4] px-3 py-2 text-xs text-[#18261B] focus-visible:outline-2 focus-visible:outline-[#C2410C] dark:border-[#263B2D] dark:bg-[#0D1510] dark:text-[#F4F5EF]"
                        />
                      </div>

                      <div>
                        <label className="mb-1 block text-xs font-medium text-[#4F6253] dark:text-[#A7B8AA]">
                          Payment method
                        </label>
                        <select
                          value={paymentMethod}
                          onChange={(e) =>
                            setPaymentMethod(e.target.value as PaymentMethod)
                          }
                          className="w-full rounded-lg border border-[#E3DED3] bg-[#FAF8F4] px-3 py-2 text-xs text-[#18261B] focus-visible:outline-2 focus-visible:outline-[#C2410C] dark:border-[#263B2D] dark:bg-[#0D1510] dark:text-[#F4F5EF]"
                        >
                          <option value="UPI">UPI</option>
                          <option value="Card">Credit / Debit Card</option>
                          <option value="Cash on Delivery">Cash on Delivery</option>
                        </select>
                      </div>

                      <div>
                        <label className="mb-1 block text-xs font-medium text-[#4F6253] dark:text-[#A7B8AA]">
                          Kitchen or rider notes (optional)
                        </label>
                        <input
                          type="text"
                          value={orderNotes}
                          onChange={(e) => setOrderNotes(e.target.value)}
                          placeholder="e.g. Ring bell twice"
                          className="w-full rounded-lg border border-[#E3DED3] bg-[#FAF8F4] px-3 py-2 text-xs text-[#18261B] focus-visible:outline-2 focus-visible:outline-[#C2410C] dark:border-[#263B2D] dark:bg-[#0D1510] dark:text-[#F4F5EF]"
                        />
                        {hasHealthProfile && (
                          <div className="mt-2 flex flex-wrap items-center justify-between gap-2 rounded-lg bg-[#FAF8F4] px-2.5 py-1.5 text-[11px] text-[#4F6253] dark:bg-[#0D1510] dark:text-[#A7B8AA]">
                            <span className="truncate">
                              {[
                                customerProfile?.allergies.length
                                  ? `Allergies: ${customerProfile.allergies.join(', ')}`
                                  : null,
                                customerProfile?.healthNotes || null,
                              ]
                                .filter(Boolean)
                                .join(' · ') || 'Dietary restrictions active'}
                            </span>
                            <button
                              type="button"
                              onClick={() => {
                                const noteParts = [
                                  customerProfile?.allergies.length
                                    ? `ALLERGIES: ${customerProfile.allergies.join(', ')}`
                                    : null,
                                  customerProfile?.healthRestrictions.length
                                    ? `Restrictions: ${customerProfile.healthRestrictions.join(', ')}`
                                    : null,
                                  customerProfile?.healthNotes || null,
                                ].filter(Boolean);
                                if (noteParts.length > 0) {
                                  setOrderNotes(noteParts.join(' | '));
                                }
                              }}
                              className="font-semibold text-[#C2410C] hover:underline whitespace-nowrap shrink-0 dark:text-[#FB923C]"
                            >
                              Attach to note
                            </button>
                          </div>
                        )}
                      </div>
                    </div>

                    <div className="mt-4 grid gap-1.5 border-t border-[#EAE5DB] pt-3 text-xs dark:border-[#263B2D]">
                      <div className="flex justify-between text-[#617364] dark:text-[#A7B8AA]">
                        <span>Subtotal</span>
                        <span className="font-mono-tabular">{formatInr(cartSubtotal)}</span>
                      </div>
                      <div className="flex justify-between text-[#617364] dark:text-[#A7B8AA]">
                        <span>Delivery fee</span>
                        <span className="font-mono-tabular">
                          {formatInr(cartDeliveryFee)}
                        </span>
                      </div>
                      <div className="flex justify-between text-[#617364] dark:text-[#A7B8AA]">
                        <span>GST (5%)</span>
                        <span className="font-mono-tabular">{formatInr(cartTax)}</span>
                      </div>
                      <div className="mt-1 flex justify-between border-t border-[#EAE5DB] pt-2 text-sm font-bold text-[#18261B] dark:border-[#263B2D] dark:text-[#F4F5EF]">
                        <span>Total</span>
                        <span className="font-mono-tabular">{formatInr(cartTotal)}</span>
                      </div>
                    </div>

                    <button
                      type="submit"
                      className="mt-4 w-full rounded-xl bg-[#C2410C] px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#9A3412] dark:bg-[#F97316] dark:text-[#0D1510] dark:hover:bg-[#FB923C]"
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
              <h1 className="font-display text-2xl font-bold text-[#18261B] dark:text-[#F4F5EF]">
                Your orders
              </h1>
              <p className="mt-1 text-sm text-[#617364] dark:text-[#A7B8AA]">
                Track kitchen preparation, rider dispatch, and download receipts.
              </p>
            </div>

            {myOrders.length === 0 ? (
              <div className="rounded-2xl border border-[#E3DED3] bg-white p-8 text-center dark:border-[#263B2D] dark:bg-[#142119]">
                <p className="text-sm text-[#617364] dark:text-[#A7B8AA]">
                  You have not placed any orders yet.
                </p>
                <button
                  type="button"
                  onClick={() => onChangeTab('home')}
                  className="mt-4 rounded-xl bg-[#C2410C] px-4 py-2 text-xs font-semibold text-white dark:bg-[#F97316] dark:text-[#0D1510]"
                >
                  Browse kitchens
                </button>
              </div>
            ) : (
              <div className="grid gap-4">
                {myOrders.map((order) => (
                  <div
                    key={order.id}
                    className="rounded-2xl border border-[#E3DED3] bg-white p-5 dark:border-[#263B2D] dark:bg-[#142119]"
                  >
                    <div className="flex flex-wrap items-start justify-between gap-4">
                      <div>
                        <div className="flex items-center gap-3">
                          <span className="font-mono-tabular text-xs font-semibold text-[#617364] dark:text-[#A7B8AA]">
                            {order.id}
                          </span>
                          <StatusLabel status={order.status} />
                        </div>
                        <h3 className="font-display mt-1 text-lg font-bold text-[#18261B] dark:text-[#F4F5EF]">
                          {order.restaurantName}
                        </h3>
                        <p className="mt-0.5 text-xs text-[#617364] dark:text-[#A7B8AA]">
                          {new Date(order.placedAt).toLocaleString()} · {order.paymentMethod}
                        </p>
                      </div>

                      <div className="flex items-center gap-3">
                        <span className="font-mono-tabular text-base font-bold text-[#18261B] dark:text-[#F4F5EF]">
                          {formatInr(order.total)}
                        </span>
                        <button
                          type="button"
                          onClick={() => onShowOrder(order)}
                          className="rounded-lg border border-[#E3DED3] px-3 py-1.5 text-xs font-semibold text-[#18261B] hover:bg-[#ECF4EE] whitespace-nowrap shrink-0 dark:border-[#263B2D] dark:text-[#F4F5EF] dark:hover:bg-[#192A20]"
                        >
                          Receipt
                        </button>
                        {order.status === 'Placed' && (
                          <button
                            type="button"
                            onClick={() => onUpdateOrderStatus(order.id, 'Cancelled')}
                            className="rounded-lg border border-[#FECACA] px-3 py-1.5 text-xs font-semibold text-[#B91C1C] hover:bg-[#FEF2F2] whitespace-nowrap shrink-0 dark:border-[#5B231E] dark:text-[#FCA5A5]"
                          >
                            Cancel
                          </button>
                        )}
                      </div>
                    </div>

                    <div className="mt-3 border-t border-[#EAE5DB] pt-3 text-xs text-[#617364] dark:border-[#263B2D] dark:text-[#A7B8AA]">
                      {order.items.map((i) => `${i.qty} × ${i.name}`).join(' · ')}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {me.role === 'CUSTOMER' && activeTab === 'profile' && (
          <CustomerProfileView
            db={db}
            me={me}
            onSaveProfile={onSaveCustomerProfile}
            onBrowseMatchingDishes={() => {
              setProfileFilterEnabled(true);
              setBrowseScope('all');
              onChangeTab('home');
            }}
          />
        )}

        {/* ================= RESTAURANT OWNER PORTAL ================= */}
        {me.role === 'OWNER' && !ownerRestaurant && (
          <div className="rounded-2xl border border-[#E3DED3] bg-white p-8 text-center dark:border-[#263B2D] dark:bg-[#142119]">
            <h2 className="font-display text-lg font-bold text-[#18261B] dark:text-[#F4F5EF]">
              No kitchen linked to this owner account
            </h2>
            <p className="mt-1 text-sm text-[#617364] dark:text-[#A7B8AA]">
              Sign out and register a new kitchen partner account, or restore baseline data from Admin.
            </p>
          </div>
        )}

        {me.role === 'OWNER' && activeTab === 'home' && ownerRestaurant && (
          <div className="grid gap-6">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div>
                <p className="text-xs font-semibold text-[#1E6B3A] dark:text-[#4ADE80]">
                  {ownerRestaurant.cuisine} · {ownerRestaurant.area}
                </p>
                <h1 className="font-display text-2xl font-bold text-[#18261B] dark:text-[#F4F5EF]">
                  {ownerRestaurant.name}
                </h1>
              </div>

              <div className="flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={() =>
                    onToggleRestaurant(ownerRestaurant.id, !ownerRestaurant.isOpen)
                  }
                  className={`rounded-xl px-4 py-2 text-xs font-semibold whitespace-nowrap shrink-0 ${
                    ownerRestaurant.isOpen
                      ? 'bg-[#1E6B3A] text-white dark:bg-[#4ADE80] dark:text-[#0D1510]'
                      : 'bg-[#B91C1C] text-white'
                  }`}
                >
                  {ownerRestaurant.isOpen
                    ? 'Kitchen Open (Click to Close)'
                    : 'Kitchen Closed (Click to Open)'}
                </button>
                <button
                  type="button"
                  onClick={() => onChangeTab('listings')}
                  className="rounded-xl bg-[#C2410C] px-4 py-2 text-xs font-semibold text-white hover:bg-[#9A3412] whitespace-nowrap shrink-0 dark:bg-[#F97316] dark:text-[#0D1510]"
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

            <div className="rounded-2xl border border-[#E3DED3] bg-white p-5 dark:border-[#263B2D] dark:bg-[#142119]">
              <div className="flex items-center justify-between pb-3">
                <h2 className="font-display text-lg font-bold text-[#18261B] dark:text-[#F4F5EF]">
                  Recent orders for {ownerRestaurant.name}
                </h2>
                <button
                  type="button"
                  onClick={() => onChangeTab('orders')}
                  className="text-xs font-semibold text-[#C2410C] hover:underline dark:text-[#FB923C]"
                >
                  Manage queue
                </button>
              </div>

              {ownerOrders.length === 0 ? (
                <p className="py-6 text-sm text-[#617364] dark:text-[#A7B8AA]">
                  No orders received yet.
                </p>
              ) : (
                <div className="overflow-x-auto">
                  <table className="w-full text-left text-xs">
                    <thead>
                      <tr className="border-b border-[#EAE5DB] text-[#617364] dark:border-[#263B2D] dark:text-[#A7B8AA]">
                        <th className="pb-2.5 font-medium">Order</th>
                        <th className="pb-2.5 font-medium">Customer</th>
                        <th className="pb-2.5 font-medium">Items</th>
                        <th className="pb-2.5 font-medium">Amount</th>
                        <th className="pb-2.5 font-medium">Status</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[#F3EFE7] dark:divide-[#192A20]">
                      {ownerOrders.slice(0, 6).map((o) => (
                        <tr key={o.id}>
                          <td className="font-mono-tabular py-3 font-semibold">{o.id}</td>
                          <td className="py-3">{o.customerName}</td>
                          <td className="py-3 text-[#617364] dark:text-[#A7B8AA]">
                            {o.items.map((i) => `${i.qty}× ${i.name}`).join(', ')}
                          </td>
                          <td className="font-mono-tabular py-3 font-semibold">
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
              className="grid gap-4 rounded-2xl border border-[#E3DED3] bg-white p-6 lg:col-span-5 dark:border-[#263B2D] dark:bg-[#142119]"
            >
              <div>
                <h2 className="font-display text-xl font-bold text-[#18261B] dark:text-[#F4F5EF]">
                  Add food listing
                </h2>
                <p className="mt-1 text-xs text-[#617364] dark:text-[#A7B8AA]">
                  Publish a new dish directly to {ownerRestaurant.name}.
                </p>
              </div>

              <div>
                <label className="mb-1 block text-xs font-medium text-[#4F6253] dark:text-[#A7B8AA]">
                  Dish name
                </label>
                <input
                  type="text"
                  required
                  value={dishName}
                  onChange={(e) => setDishName(e.target.value)}
                  placeholder="e.g. Hyderabadi Chicken Biryani"
                  className="w-full rounded-lg border border-[#E3DED3] bg-[#FAF8F4] px-3 py-2 text-sm text-[#18261B] focus-visible:outline-2 focus-visible:outline-[#C2410C] dark:border-[#263B2D] dark:bg-[#0D1510] dark:text-[#F4F5EF]"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="mb-1 block text-xs font-medium text-[#4F6253] dark:text-[#A7B8AA]">
                    Category
                  </label>
                  <input
                    type="text"
                    required
                    value={dishCategory}
                    onChange={(e) => setDishCategory(e.target.value)}
                    placeholder="Mains, Starters, Pizza"
                    className="w-full rounded-lg border border-[#E3DED3] bg-[#FAF8F4] px-3 py-2 text-sm text-[#18261B] focus-visible:outline-2 focus-visible:outline-[#C2410C] dark:border-[#263B2D] dark:bg-[#0D1510] dark:text-[#F4F5EF]"
                  />
                </div>
                <div>
                  <label className="mb-1 block text-xs font-medium text-[#4F6253] dark:text-[#A7B8AA]">
                    Price (₹)
                  </label>
                  <input
                    type="number"
                    min={1}
                    max={25000}
                    required
                    value={dishPrice}
                    onChange={(e) => setDishPrice(e.target.value)}
                    className="w-full rounded-lg border border-[#E3DED3] bg-[#FAF8F4] px-3 py-2 text-sm text-[#18261B] focus-visible:outline-2 focus-visible:outline-[#C2410C] dark:border-[#263B2D] dark:bg-[#0D1510] dark:text-[#F4F5EF]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-3 gap-3">
                <div>
                  <label className="mb-1 block text-xs font-medium text-[#4F6253] dark:text-[#A7B8AA]">
                    Prep (min)
                  </label>
                  <input
                    type="number"
                    min={3}
                    max={120}
                    required
                    value={dishPrepTime}
                    onChange={(e) => setDishPrepTime(e.target.value)}
                    className="w-full rounded-lg border border-[#E3DED3] bg-[#FAF8F4] px-3 py-2 text-sm text-[#18261B] focus-visible:outline-2 focus-visible:outline-[#C2410C] dark:border-[#263B2D] dark:bg-[#0D1510] dark:text-[#F4F5EF]"
                  />
                </div>
                <div>
                  <label className="mb-1 block text-xs font-medium text-[#4F6253] dark:text-[#A7B8AA]">
                    Spice
                  </label>
                  <select
                    value={dishSpice}
                    onChange={(e) => setDishSpice(e.target.value as SpiceLevel)}
                    className="w-full rounded-lg border border-[#E3DED3] bg-[#FAF8F4] px-3 py-2 text-sm text-[#18261B] focus-visible:outline-2 focus-visible:outline-[#C2410C] dark:border-[#263B2D] dark:bg-[#0D1510] dark:text-[#F4F5EF]"
                  >
                    <option value="None">None</option>
                    <option value="Mild">Mild</option>
                    <option value="Medium">Medium</option>
                    <option value="Hot">Hot</option>
                  </select>
                </div>
                <div>
                  <label className="mb-1 block text-xs font-medium text-[#4F6253] dark:text-[#A7B8AA]">
                    Dietary
                  </label>
                  <select
                    value={dishVeg ? 'veg' : 'nonveg'}
                    onChange={(e) => setDishVeg(e.target.value === 'veg')}
                    className="w-full rounded-lg border border-[#E3DED3] bg-[#FAF8F4] px-3 py-2 text-sm text-[#18261B] focus-visible:outline-2 focus-visible:outline-[#C2410C] dark:border-[#263B2D] dark:bg-[#0D1510] dark:text-[#F4F5EF]"
                  >
                    <option value="veg">Veg</option>
                    <option value="nonveg">Non-Veg</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="mb-1 block text-xs font-medium text-[#4F6253] dark:text-[#A7B8AA]">
                    Calories (kcal, optional)
                  </label>
                  <input
                    type="number"
                    min={1}
                    max={5000}
                    value={dishCalories}
                    onChange={(e) => setDishCalories(e.target.value)}
                    placeholder="e.g. 340"
                    className="w-full rounded-lg border border-[#E3DED3] bg-[#FAF8F4] px-3 py-2 text-sm text-[#18261B] focus-visible:outline-2 focus-visible:outline-[#C2410C] dark:border-[#263B2D] dark:bg-[#0D1510] dark:text-[#F4F5EF]"
                  />
                </div>
                <div className="flex items-end pb-2 text-xs text-[#617364] dark:text-[#A7B8AA]">
                  Used for customer calorie &amp; allergen filters.
                </div>
              </div>

              <div>
                <span className="mb-1.5 block text-xs font-medium text-[#4F6253] dark:text-[#A7B8AA]">
                  Contains allergens
                </span>
                <div className="flex flex-wrap gap-1.5">
                  {COMMON_ALLERGENS.map((allergen) => {
                    const checked = dishAllergens.includes(allergen);
                    return (
                      <button
                        key={allergen}
                        type="button"
                        onClick={() =>
                          setDishAllergens((prev) =>
                            checked
                              ? prev.filter((a) => a !== allergen)
                              : [...prev, allergen]
                          )
                        }
                        className={`rounded-lg border px-2.5 py-1 text-xs font-medium transition-colors ${
                          checked
                            ? 'border-[#B91C1C] bg-[#FEF2F2] text-[#B91C1C] dark:border-[#FCA5A5] dark:bg-[#3A1614] dark:text-[#FCA5A5]'
                            : 'border-[#E3DED3] bg-[#FAF8F4] text-[#617364] dark:border-[#263B2D] dark:bg-[#0D1510] dark:text-[#A7B8AA]'
                        }`}
                      >
                        {allergen}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div>
                <span className="mb-1.5 block text-xs font-medium text-[#4F6253] dark:text-[#A7B8AA]">
                  Dietary &amp; health compatibility tags
                </span>
                <div className="flex flex-wrap gap-1.5">
                  {DIETARY_PREFERENCES.map((pref) => {
                    const checked = dishDietaryTags.includes(pref.id);
                    return (
                      <button
                        key={pref.id}
                        type="button"
                        onClick={() =>
                          setDishDietaryTags((prev) =>
                            checked
                              ? prev.filter((d) => d !== pref.id)
                              : [...prev, pref.id]
                          )
                        }
                        className={`rounded-lg border px-2.5 py-1 text-xs font-medium transition-colors ${
                          checked
                            ? 'border-[#1E6B3A] bg-[#ECF4EE] text-[#1E6B3A] dark:border-[#4ADE80] dark:bg-[#13261B] dark:text-[#4ADE80]'
                            : 'border-[#E3DED3] bg-[#FAF8F4] text-[#617364] dark:border-[#263B2D] dark:bg-[#0D1510] dark:text-[#A7B8AA]'
                        }`}
                      >
                        {pref.label}
                      </button>
                    );
                  })}
                  {HEALTH_RESTRICTIONS.map((res) => {
                    const checked = dishHealthTags.includes(res.id);
                    return (
                      <button
                        key={res.id}
                        type="button"
                        onClick={() =>
                          setDishHealthTags((prev) =>
                            checked
                              ? prev.filter((h) => h !== res.id)
                              : [...prev, res.id]
                          )
                        }
                        className={`rounded-lg border px-2.5 py-1 text-xs font-medium transition-colors ${
                          checked
                            ? 'border-[#C2410C] bg-[#FFF7ED] text-[#C2410C] dark:border-[#F97316] dark:bg-[#1D2418] dark:text-[#FB923C]'
                            : 'border-[#E3DED3] bg-[#FAF8F4] text-[#617364] dark:border-[#263B2D] dark:bg-[#0D1510] dark:text-[#A7B8AA]'
                        }`}
                      >
                        {res.label}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div>
                <label className="mb-1 block text-xs font-medium text-[#4F6253] dark:text-[#A7B8AA]">
                  Description
                </label>
                <textarea
                  rows={3}
                  required
                  value={dishDesc}
                  onChange={(e) => setDishDesc(e.target.value)}
                  placeholder="Describe ingredients, cooking method, and accompaniments"
                  className="w-full rounded-lg border border-[#E3DED3] bg-[#FAF8F4] px-3 py-2 text-sm text-[#18261B] focus-visible:outline-2 focus-visible:outline-[#C2410C] dark:border-[#263B2D] dark:bg-[#0D1510] dark:text-[#F4F5EF]"
                />
              </div>

              <button
                type="submit"
                className="w-full rounded-xl bg-[#C2410C] px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#9A3412] dark:bg-[#F97316] dark:text-[#0D1510] dark:hover:bg-[#FB923C]"
              >
                Publish dish to menu
              </button>
            </form>

            <div className="grid gap-4 lg:col-span-7">
              <div className="flex items-center justify-between">
                <h2 className="font-display text-xl font-bold text-[#18261B] dark:text-[#F4F5EF]">
                  Current menu ({ownerMenuItems.length})
                </h2>
              </div>

              {ownerMenuItems.map((item) => (
                <div
                  key={item.id}
                  className="flex items-start justify-between gap-4 rounded-2xl border border-[#E3DED3] bg-white p-4 dark:border-[#263B2D] dark:bg-[#142119]"
                >
                  <div className="min-w-0">
                    <div className="flex flex-wrap items-center gap-2 text-xs text-[#617364] dark:text-[#A7B8AA]">
                      <span
                        className={`font-semibold ${
                          item.isVeg
                            ? 'text-[#1E6B3A] dark:text-[#4ADE80]'
                            : 'text-[#C2410C] dark:text-[#FB923C]'
                        }`}
                      >
                        {item.isVeg ? 'Veg' : 'Non-Veg'}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span>{item.category}</span>
                      <span aria-hidden="true">·</span>
                      <span>{item.prepTimeMins} min</span>
                      <span aria-hidden="true">·</span>
                      <StatusLabel status={item.isAvailable ? 'Available' : 'Sold out'} />
                    </div>
                    <h3 className="mt-1 text-base font-bold text-[#18261B] dark:text-[#F4F5EF]">
                      {item.name}
                    </h3>
                    <p className="mt-1 text-xs text-[#617364] dark:text-[#A7B8AA]">
                      {item.description}
                    </p>
                  </div>

                  <div className="flex flex-col items-end gap-2 shrink-0">
                    <span className="font-mono-tabular text-sm font-bold text-[#18261B] dark:text-[#F4F5EF]">
                      {formatInr(item.price)}
                    </span>
                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => onToggleMenuItem(item.id)}
                        className="rounded-lg border border-[#E3DED3] px-2.5 py-1 text-xs font-semibold text-[#18261B] hover:bg-[#ECF4EE] whitespace-nowrap shrink-0 dark:border-[#263B2D] dark:text-[#F4F5EF] dark:hover:bg-[#192A20]"
                      >
                        {item.isAvailable ? 'Mark sold out' : 'Mark available'}
                      </button>
                      <button
                        type="button"
                        aria-label={`Delete ${item.name}`}
                        onClick={() => onDeleteMenuItem(item.id)}
                        className="rounded-lg border border-[#FECACA] p-1.5 text-[#B91C1C] hover:bg-[#FEF2F2] dark:border-[#5B231E] dark:text-[#FCA5A5]"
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
              <h1 className="font-display text-2xl font-bold text-[#18261B] dark:text-[#F4F5EF]">
                Incoming kitchen orders
              </h1>
              <p className="mt-1 text-sm text-[#617364] dark:text-[#A7B8AA]">
                Advance orders from preparation through delivery handoff.
              </p>
            </div>

            {ownerOrders.map((order) => (
              <div
                key={order.id}
                className="rounded-2xl border border-[#E3DED3] bg-white p-5 dark:border-[#263B2D] dark:bg-[#142119]"
              >
                <div className="flex flex-wrap items-start justify-between gap-4">
                  <div>
                    <div className="flex items-center gap-3">
                      <span className="font-mono-tabular text-xs font-semibold">
                        {order.id}
                      </span>
                      <StatusLabel status={order.status} />
                    </div>
                    <h3 className="mt-1 text-base font-bold text-[#18261B] dark:text-[#F4F5EF]">
                      {order.customerName} · {order.customerPhone}
                    </h3>
                    <p className="mt-0.5 text-xs text-[#617364] dark:text-[#A7B8AA]">
                      Deliver to: {order.deliveryAddress}
                    </p>
                  </div>

                  <div className="flex flex-wrap items-center gap-2">
                    <span className="font-mono-tabular mr-2 text-sm font-bold">
                      {formatInr(order.total)}
                    </span>
                    {order.status === 'Placed' && (
                      <button
                        type="button"
                        onClick={() => onUpdateOrderStatus(order.id, 'Preparing')}
                        className="rounded-lg bg-[#C2410C] px-3 py-1.5 text-xs font-semibold text-white whitespace-nowrap shrink-0 dark:bg-[#F97316] dark:text-[#0D1510]"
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
                        className="rounded-lg bg-[#1E6B3A] px-3 py-1.5 text-xs font-semibold text-white whitespace-nowrap shrink-0 dark:bg-[#4ADE80] dark:text-[#0D1510]"
                      >
                        Dispatch rider
                      </button>
                    )}
                    {order.status === 'Out for Delivery' && (
                      <button
                        type="button"
                        onClick={() => onUpdateOrderStatus(order.id, 'Delivered')}
                        className="rounded-lg bg-[#1E6B3A] px-3 py-1.5 text-xs font-semibold text-white whitespace-nowrap shrink-0 dark:bg-[#4ADE80] dark:text-[#0D1510]"
                      >
                        Mark delivered
                      </button>
                    )}
                    <button
                      type="button"
                      onClick={() => onShowOrder(order)}
                      className="rounded-lg border border-[#E3DED3] px-3 py-1.5 text-xs font-semibold whitespace-nowrap shrink-0 hover:bg-[#ECF4EE] dark:border-[#263B2D]"
                    >
                      Receipt
                    </button>
                  </div>
                </div>

                <div className="mt-3 border-t border-[#EAE5DB] pt-3 text-xs text-[#617364] dark:border-[#263B2D] dark:text-[#A7B8AA]">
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
              <h1 className="font-display text-2xl font-bold text-[#18261B] dark:text-[#F4F5EF]">
                Platform operations overview
              </h1>
              <p className="mt-1 text-sm text-[#617364] dark:text-[#A7B8AA]">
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

            <div className="rounded-2xl border border-[#E3DED3] bg-white p-5 dark:border-[#263B2D] dark:bg-[#142119]">
              <h2 className="font-display mb-4 text-lg font-bold text-[#18261B] dark:text-[#F4F5EF]">
                All platform orders
              </h2>
              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs">
                  <thead>
                    <tr className="border-b border-[#EAE5DB] text-[#617364] dark:border-[#263B2D] dark:text-[#A7B8AA]">
                      <th className="pb-2.5 font-medium">Order</th>
                      <th className="pb-2.5 font-medium">Customer</th>
                      <th className="pb-2.5 font-medium">Restaurant</th>
                      <th className="pb-2.5 font-medium">Total</th>
                      <th className="pb-2.5 font-medium">Status</th>
                      <th className="pb-2.5 text-right font-medium">Action</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#F3EFE7] dark:divide-[#192A20]">
                    {db.orders.map((o) => (
                      <tr key={o.id}>
                        <td className="font-mono-tabular py-3 font-semibold">{o.id}</td>
                        <td className="py-3">{o.customerName}</td>
                        <td className="py-3">{o.restaurantName}</td>
                        <td className="font-mono-tabular py-3 font-semibold">
                          {formatInr(o.total)}
                        </td>
                        <td className="py-3">
                          <StatusLabel status={o.status} />
                        </td>
                        <td className="py-3 text-right">
                          <button
                            type="button"
                            onClick={() => onShowOrder(o)}
                            className="text-xs font-semibold text-[#C2410C] hover:underline dark:text-[#FB923C]"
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
                <h1 className="font-display text-2xl font-bold text-[#18261B] dark:text-[#F4F5EF]">
                  User logins &amp; account access
                </h1>
                <p className="mt-1 text-sm text-[#617364] dark:text-[#A7B8AA]">
                  Access customer, restaurant owner, and admin accounts stored in the database.
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                <input
                  type="search"
                  value={userSearch}
                  onChange={(e) => setUserSearch(e.target.value)}
                  placeholder="Search user, email, phone"
                  className="rounded-xl border border-[#E3DED3] bg-white px-3 py-1.5 text-xs text-[#18261B] dark:border-[#263B2D] dark:bg-[#142119] dark:text-[#F4F5EF]"
                />
                {(['ALL', 'CUSTOMER', 'OWNER', 'ADMIN'] as const).map((r) => (
                  <button
                    key={r}
                    type="button"
                    onClick={() => setRoleFilter(r)}
                    className={`rounded-lg px-3 py-1.5 text-xs font-semibold whitespace-nowrap shrink-0 ${
                      roleFilter === r
                        ? 'bg-[#C2410C] text-white dark:bg-[#F97316] dark:text-[#0D1510]'
                        : 'border border-[#E3DED3] bg-white text-[#617364] hover:bg-[#ECF4EE] dark:border-[#263B2D] dark:bg-[#142119] dark:text-[#A7B8AA]'
                    }`}
                  >
                    {r === 'ALL' ? 'All roles' : r}
                  </button>
                ))}
              </div>
            </div>

            <div className="rounded-2xl border border-[#E3DED3] bg-white p-5 dark:border-[#263B2D] dark:bg-[#142119]">
              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs">
                  <thead>
                    <tr className="border-b border-[#EAE5DB] text-[#617364] dark:border-[#263B2D] dark:text-[#A7B8AA]">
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
                  <tbody className="divide-y divide-[#F3EFE7] dark:divide-[#192A20]">
                    {filteredUsers.map((u) => {
                      const rest = u.restaurantId
                        ? db.restaurants.find((r) => r.id === u.restaurantId)
                        : null;
                      return (
                        <tr key={u.id}>
                          <td className="py-3 font-semibold text-[#18261B] dark:text-[#F4F5EF]">
                            <div>{u.name}</div>
                            {rest && (
                              <div className="text-[11px] font-normal text-[#617364] dark:text-[#A7B8AA]">
                                Kitchen: {rest.name}
                              </div>
                            )}
                          </td>
                          <td className="py-3">
                            <div>{u.user}</div>
                            {u.email !== u.user && (
                              <div className="text-[11px] text-[#617364] dark:text-[#A7B8AA]">
                                {u.email}
                              </div>
                            )}
                          </td>
                          <td className="font-mono-tabular py-3">{u.phone}</td>
                          <td className="py-3 font-semibold">{u.role}</td>
                          <td className="font-mono-tabular py-3">{u.loginCount}</td>
                          <td className="py-3 text-[#617364] dark:text-[#A7B8AA]">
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
                                className="rounded-lg border border-[#E3DED3] px-2.5 py-1 text-xs font-semibold hover:bg-[#ECF4EE] whitespace-nowrap shrink-0 dark:border-[#263B2D] dark:hover:bg-[#192A20]"
                              >
                                {u.active ? 'Suspend' : 'Activate'}
                              </button>
                            ) : (
                              <span className="text-[#617364] dark:text-[#A7B8AA]">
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
            <div className="rounded-2xl border border-[#E3DED3] bg-white p-5 dark:border-[#263B2D] dark:bg-[#142119]">
              <div className="flex items-center justify-between pb-3">
                <div>
                  <h2 className="font-display text-lg font-bold text-[#18261B] dark:text-[#F4F5EF]">
                    Supabase authentication login events
                  </h2>
                  <p className="text-xs text-[#617364] dark:text-[#A7B8AA]">
                    Live rows from `public.login_events` when Supabase Auth is active.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={onRefreshSupabaseEvents}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-[#E3DED3] px-3 py-1.5 text-xs font-semibold hover:bg-[#ECF4EE] whitespace-nowrap shrink-0 dark:border-[#263B2D] dark:hover:bg-[#192A20]"
                >
                  <RefreshCw className="h-3.5 w-3.5" />
                  Refresh
                </button>
              </div>

              {supabaseEvents.length === 0 ? (
                <p className="py-4 text-xs text-[#617364] dark:text-[#A7B8AA]">
                  No remote Supabase Auth login events returned for the current session. Local portal login counts above remain fully tracked.
                </p>
              ) : (
                <div className="overflow-x-auto">
                  <table className="w-full text-left text-xs">
                    <thead>
                      <tr className="border-b border-[#EAE5DB] text-[#617364] dark:border-[#263B2D] dark:text-[#A7B8AA]">
                        <th className="pb-2 font-medium">Email</th>
                        <th className="pb-2 font-medium">Role</th>
                        <th className="pb-2 font-medium">Time</th>
                        <th className="pb-2 font-medium">Client</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[#F3EFE7] dark:divide-[#192A20]">
                      {supabaseEvents.map((ev) => (
                        <tr key={ev.id}>
                          <td className="py-2.5">{ev.email}</td>
                          <td className="py-2.5">{ev.role}</td>
                          <td className="py-2.5">
                            {new Date(ev.logged_in_at).toLocaleString()}
                          </td>
                          <td className="max-w-xs truncate py-2.5 text-[#617364] dark:text-[#A7B8AA]">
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
              <h1 className="font-display text-2xl font-bold text-[#18261B] dark:text-[#F4F5EF]">
                Restaurants &amp; food listings
              </h1>
              <p className="mt-1 text-sm text-[#617364] dark:text-[#A7B8AA]">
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
                    className="rounded-2xl border border-[#E3DED3] bg-white p-5 dark:border-[#263B2D] dark:bg-[#142119]"
                  >
                    <div className="flex items-start justify-between gap-4">
                      <div>
                        <h3 className="font-display text-lg font-bold text-[#18261B] dark:text-[#F4F5EF]">
                          {rest.name}
                        </h3>
                        <p className="text-xs text-[#617364] dark:text-[#A7B8AA]">
                          {rest.cuisine} · {rest.area} · Owner: {owner?.name || 'Unknown'}
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() => onToggleRestaurant(rest.id, !rest.isOpen)}
                        className="rounded-lg border border-[#E3DED3] px-3 py-1.5 text-xs font-semibold whitespace-nowrap shrink-0 hover:bg-[#ECF4EE] dark:border-[#263B2D] dark:hover:bg-[#192A20]"
                      >
                        {rest.isOpen ? 'Close kitchen' : 'Open kitchen'}
                      </button>
                    </div>

                    <div className="mt-3 flex items-center gap-3 text-xs text-[#617364] dark:text-[#A7B8AA]">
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
                <h1 className="font-display text-2xl font-bold text-[#18261B] dark:text-[#F4F5EF]">
                  System audit log
                </h1>
                <p className="mt-1 text-sm text-[#617364] dark:text-[#A7B8AA]">
                  Chronological record of logins, registrations, menu changes, and orders.
                </p>
              </div>
              <button
                type="button"
                onClick={onResetDemo}
                className="rounded-xl border border-[#E3DED3] bg-white px-4 py-2 text-xs font-semibold text-[#18261B] hover:bg-[#ECF4EE] whitespace-nowrap shrink-0 dark:border-[#263B2D] dark:bg-[#142119] dark:text-[#F4F5EF]"
              >
                Reset baseline data
              </button>
            </div>

            <div className="rounded-2xl border border-[#E3DED3] bg-white p-5 dark:border-[#263B2D] dark:bg-[#142119]">
              <div className="divide-y divide-[#F3EFE7] dark:divide-[#192A20]">
                {db.log.map((entry) => (
                  <div
                    key={entry.id}
                    className="flex flex-wrap items-center justify-between gap-2 py-3 text-xs"
                  >
                    <div>
                      <span className="font-mono-tabular font-bold text-[#1E6B3A] dark:text-[#4ADE80]">
                        {entry.act}
                      </span>{' '}
                      <span className="font-semibold text-[#18261B] dark:text-[#F4F5EF]">
                        {entry.who}
                      </span>{' '}
                      <span className="text-[#617364] dark:text-[#A7B8AA]">
                        ({entry.role}) — {entry.det}
                      </span>
                    </div>
                    <span className="font-mono-tabular text-[#617364] dark:text-[#A7B8AA]">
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
