// import {
//   AuditLogEntry,
//   CartItem,
//   CustomerRegistrationInput,
//   DeliveryDB,
//   MenuItem,
//   NewMenuItemInput,
//   Order,
//   OrderStatus,
//   OwnerRegistrationInput,
//   PaymentMethod,
//   RegistrationResult,
//   Restaurant,
//   Role,
//   SessionUser,
//   User,
// } from '../types/delivery';
// import {
//   normalizeEmail,
//   validateCustomerRegistration,
//   validateNewMenuItem,
//   validateOwnerRegistration,
// } from './validation';

// export const STORAGE_KEY = 'cravelane_delivery_v2';
// export const SESSION_KEY = 'cl_me';
// export const THEME_KEY = 'cl_theme';

// export const HERO_BANNER_IMAGE =
//   '/src/assets/images/hero_artisan_feast_1796577387892.jpg';

// export const RESTAURANT_IMAGES: Record<string, string> = {
//   'REST-101': '/src/assets/images/rest_spice_atelier_1796577388220.jpg',
//   'REST-102': '/src/assets/images/rest_crust_ember_1796577388202.jpg',
//   'REST-103': '/src/assets/images/rest_tokyo_broth_1796577390728.jpg',
//   'REST-104': '/src/assets/images/rest_green_harvest_1796577388889.jpg',
// };

// export const DEMO_CREDENTIALS: Record<Role, { user: string; pw: string }> = {
//   CUSTOMER: { user: 'rohan.mehta@gmail.com', pw: 'Crave@2026' },
//   OWNER: { user: 'kitchen.spice@cravelane.in', pw: 'Kitchen@2026' },
//   ADMIN: { user: 'POOJITHA', pw: 'poojitha123' },
// };

// export function hashPassword(password: string): string {
//   let h = 5381;
//   for (const c of 'cl26|' + password) {
//     h = ((h << 5) + h + c.charCodeAt(0)) >>> 0;
//   }
//   return h.toString(16);
// }

// export function formatInr(amount: number): string {
//   return '₹' + Number(amount).toLocaleString('en-IN');
// }

// export function randomId(prefix: string): string {
//   return `${prefix}-${Math.floor(1000 + Math.random() * 9000)}`;
// }

// export function isoTimestampOffset(minutesAgo = 0): string {
//   const d = new Date(Date.now() - minutesAgo * 60_000);
//   return d.toISOString();
// }

// export function seedDatabase(): DeliveryDB {
//   const now = new Date().toISOString();

//   const users: User[] = [
//     {
//       id: 'U-ADM',
//       user: 'POOJITHA',
//       pw: hashPassword('poojitha123'),
//       role: 'ADMIN',
//       name: 'POOJITHA',
//       email: 'poojitha@cravelane.in',
//       phone: '+91 98450 00001',
//       active: true,
//       lastLoginAt: now,
//       loginCount: 4,
//     },
//     {
//       id: 'U-O1',
//       user: 'kitchen.spice@cravelane.in',
//       pw: hashPassword('Kitchen@2026'),
//       role: 'OWNER',
//       name: 'Raghavendra Rao',
//       email: 'kitchen.spice@cravelane.in',
//       phone: '+91 98451 11223',
//       active: true,
//       restaurantId: 'REST-101',
//       lastLoginAt: isoTimestampOffset(45),
//       loginCount: 7,
//     },
//     {
//       id: 'U-O2',
//       user: 'owner.crust@cravelane.in',
//       pw: hashPassword('Kitchen@2026'),
//       role: 'OWNER',
//       name: 'Meera D’Souza',
//       email: 'owner.crust@cravelane.in',
//       phone: '+91 98452 22334',
//       active: true,
//       restaurantId: 'REST-102',
//       lastLoginAt: isoTimestampOffset(110),
//       loginCount: 5,
//     },
//     {
//       id: 'U-O3',
//       user: 'owner.tokyo@cravelane.in',
//       pw: hashPassword('Kitchen@2026'),
//       role: 'OWNER',
//       name: 'Kenji Takahashi',
//       email: 'owner.tokyo@cravelane.in',
//       phone: '+91 98453 33445',
//       active: true,
//       restaurantId: 'REST-103',
//       lastLoginAt: isoTimestampOffset(210),
//       loginCount: 3,
//     },
//     {
//       id: 'U-O4',
//       user: 'owner.harvest@cravelane.in',
//       pw: hashPassword('Kitchen@2026'),
//       role: 'OWNER',
//       name: 'Kavya Hegde',
//       email: 'owner.harvest@cravelane.in',
//       phone: '+91 98454 44556',
//       active: true,
//       restaurantId: 'REST-104',
//       lastLoginAt: isoTimestampOffset(320),
//       loginCount: 2,
//     },
//     {
//       id: 'U-C1',
//       user: 'rohan.mehta@gmail.com',
//       pw: hashPassword('Crave@2026'),
//       role: 'CUSTOMER',
//       name: 'Rohan Mehta',
//       email: 'rohan.mehta@gmail.com',
//       phone: '+91 98801 44556',
//       address: '42, 12th Main Rd, HAL 2nd Stage, Indiranagar, Bengaluru 560008',
//       active: true,
//       lastLoginAt: isoTimestampOffset(18),
//       loginCount: 9,
//     },
//     {
//       id: 'U-C2',
//       user: 'priya.nair@gmail.com',
//       pw: hashPassword('Crave@2026'),
//       role: 'CUSTOMER',
//       name: 'Priya Nair',
//       email: 'priya.nair@gmail.com',
//       phone: '+91 98802 77889',
//       address: '19, 4th Block, Koramangala, Bengaluru 560034',
//       active: true,
//       lastLoginAt: isoTimestampOffset(95),
//       loginCount: 6,
//     },
//   ];

//   const restaurants: Restaurant[] = [
//     {
//       id: 'REST-101',
//       ownerId: 'U-O1',
//       name: 'Spice Atelier',
//       cuisine: 'North Indian & Biryani',
//       city: 'Bengaluru',
//       area: 'Indiranagar',
//       deliveryTimeMins: 28,
//       rating: 4.8,
//       minOrder: 199,
//       deliveryFee: 35,
//       isOpen: true,
//       bannerUrl: RESTAURANT_IMAGES['REST-101'],
//       description:
//         'Slow-simmered copper-pot curries, aged basmati dum biryanis, and hand-stretched tandoori breads.',
//     },
//     {
//       id: 'REST-102',
//       ownerId: 'U-O2',
//       name: 'Crust & Ember',
//       cuisine: 'Wood-Fired Pizza',
//       city: 'Bengaluru',
//       area: 'Koramangala',
//       deliveryTimeMins: 32,
//       rating: 4.7,
//       minOrder: 249,
//       deliveryFee: 40,
//       isOpen: true,
//       bannerUrl: RESTAURANT_IMAGES['REST-102'],
//       description:
//         '48-hour fermented sourdough pies blistered in an oak-fired brick oven with San Marzano tomatoes.',
//     },
//     {
//       id: 'REST-103',
//       ownerId: 'U-O3',
//       name: 'Tokyo Broth House',
//       cuisine: 'Ramen & Japanese',
//       city: 'Bengaluru',
//       area: 'Lavelle Road',
//       deliveryTimeMins: 35,
//       rating: 4.9,
//       minOrder: 299,
//       deliveryFee: 45,
//       isOpen: true,
//       bannerUrl: RESTAURANT_IMAGES['REST-103'],
//       description:
//         '18-hour simmered bone and shiitake broths, house-pulled alkaline noodles, and crispy gyoza.',
//     },
//     {
//       id: 'REST-104',
//       ownerId: 'U-O4',
//       name: 'Green Harvest Kitchen',
//       cuisine: 'Bowls & Salads',
//       city: 'Bengaluru',
//       area: 'HSR Layout',
//       deliveryTimeMins: 24,
//       rating: 4.6,
//       minOrder: 149,
//       deliveryFee: 25,
//       isOpen: true,
//       bannerUrl: RESTAURANT_IMAGES['REST-104'],
//       description:
//         'Farm-sourced grain bowls, roasted root vegetables, cold-pressed dressings, and high-protein greens.',
//     },
//   ];

//   const menuItems: MenuItem[] = [
//     {
//       id: 'ITEM-1001',
//       restaurantId: 'REST-101',
//       name: 'Old Delhi Butter Chicken',
//       category: 'Mains',
//       description:
//         'Char-grilled chicken tikka folded into velvety heirloom tomato makhani gravy with fenugreek.',
//       price: 385,
//       isVeg: false,
//       isAvailable: true,
//       prepTimeMins: 18,
//       spiceLevel: 'Mild',
//       imageUrl: RESTAURANT_IMAGES['REST-101'],
//     },
//     {
//       id: 'ITEM-1002',
//       restaurantId: 'REST-101',
//       name: 'Awadhi Subz Dum Biryani',
//       category: 'Biryani',
//       description:
//         'Saffron-infused basmati layered with roasted jackfruit, paneer, and caramelized onions; served with burani raita.',
//       price: 340,
//       isVeg: true,
//       isAvailable: true,
//       prepTimeMins: 20,
//       spiceLevel: 'Medium',
//     },
//     {
//       id: 'ITEM-1003',
//       restaurantId: 'REST-101',
//       name: 'Charred Garlic Butter Naan',
//       category: 'Breads',
//       description:
//         'Tandoor-blistered leavened flatbread brushed with cultured butter and roasted garlic.',
//       price: 95,
//       isVeg: true,
//       isAvailable: true,
//       prepTimeMins: 8,
//       spiceLevel: 'None',
//     },
//     {
//       id: 'ITEM-1004',
//       restaurantId: 'REST-101',
//       name: 'Smoked Paneer Tikka Skewers',
//       category: 'Starters',
//       description:
//         'Cottage cheese marinated in hung curd, Kashmiri chilli, and roasted ajwain with mint chutney.',
//       price: 295,
//       isVeg: true,
//       isAvailable: true,
//       prepTimeMins: 15,
//       spiceLevel: 'Medium',
//     },
//     {
//       id: 'ITEM-2001',
//       restaurantId: 'REST-102',
//       name: 'Burrata Margherita Pie',
//       category: 'Wood-Fired Pizza',
//       description:
//         'Crushed San Marzano tomatoes, fresh pugliese burrata, basil oil, and blistered sourdough crust.',
//       price: 495,
//       isVeg: true,
//       isAvailable: true,
//       prepTimeMins: 16,
//       spiceLevel: 'None',
//       imageUrl: RESTAURANT_IMAGES['REST-102'],
//     },
//     {
//       id: 'ITEM-2002',
//       restaurantId: 'REST-102',
//       name: 'Diavola Pepperoni & Hot Honey',
//       category: 'Wood-Fired Pizza',
//       description:
//         'Crisp smoked pepperoni, fior di latte mozzarella, Calabrian chili oil, and wildflower hot honey.',
//       price: 565,
//       isVeg: false,
//       isAvailable: true,
//       prepTimeMins: 16,
//       spiceLevel: 'Hot',
//     },
//     {
//       id: 'ITEM-2003',
//       restaurantId: 'REST-102',
//       name: 'Truffle Mushroom Tagliatelle',
//       category: 'Pasta',
//       description:
//         'Hand-cut egg ribbon pasta tossed with cremini mushrooms, aged parmesan, and black truffle butter.',
//       price: 445,
//       isVeg: true,
//       isAvailable: true,
//       prepTimeMins: 18,
//       spiceLevel: 'None',
//     },
//     {
//       id: 'ITEM-2004',
//       restaurantId: 'REST-102',
//       name: 'Classic Espresso Tiramisu',
//       category: 'Desserts',
//       description:
//         'Savoiardi biscuits soaked in single-origin espresso layered with whipped mascarpone.',
//       price: 260,
//       isVeg: true,
//       isAvailable: true,
//       prepTimeMins: 5,
//       spiceLevel: 'None',
//     },
//     {
//       id: 'ITEM-3001',
//       restaurantId: 'REST-103',
//       name: 'Signature Shoyu Chashu Ramen',
//       category: 'Ramen',
//       description:
//         'Double-stock dashi and tare broth, seared pork belly, ajitama egg, nori, and bamboo shoots.',
//       price: 520,
//       isVeg: false,
//       isAvailable: true,
//       prepTimeMins: 15,
//       spiceLevel: 'Mild',
//       imageUrl: RESTAURANT_IMAGES['REST-103'],
//     },
//     {
//       id: 'ITEM-3002',
//       restaurantId: 'REST-103',
//       name: 'Spicy Miso Shiitake Ramen',
//       category: 'Ramen',
//       description:
//         'Red miso sesame broth topped with roasted shiitake, sweet corn, bok choy, and chili oil.',
//       price: 460,
//       isVeg: true,
//       isAvailable: true,
//       prepTimeMins: 15,
//       spiceLevel: 'Medium',
//     },
//     {
//       id: 'ITEM-3003',
//       restaurantId: 'REST-103',
//       name: 'Crispy Edamame Gyoza (6 pcs)',
//       category: 'Small Plates',
//       description:
//         'Pan-seared dumplings filled with spiced edamame, water chestnut, and ponzu dipping sauce.',
//       price: 275,
//       isVeg: true,
//       isAvailable: true,
//       prepTimeMins: 12,
//       spiceLevel: 'Mild',
//     },
//     {
//       id: 'ITEM-4001',
//       restaurantId: 'REST-104',
//       name: 'Avocado & Sesame Tofu Harvest Bowl',
//       category: 'Signature Bowls',
//       description:
//         'Warm quinoa & brown rice, charred sweet potato, crispy sesame tofu, pickled cabbage, and herb tahini.',
//       price: 365,
//       isVeg: true,
//       isAvailable: true,
//       prepTimeMins: 12,
//       spiceLevel: 'None',
//       imageUrl: RESTAURANT_IMAGES['REST-104'],
//     },
//     {
//       id: 'ITEM-4002',
//       restaurantId: 'REST-104',
//       name: 'Peri-Peri Grilled Chicken Bowl',
//       category: 'Signature Bowls',
//       description:
//         'Herb-marinated chicken breast, smoky corn salsa, black beans, baby spinach, and lime yogurt.',
//       price: 410,
//       isVeg: false,
//       isAvailable: true,
//       prepTimeMins: 14,
//       spiceLevel: 'Medium',
//     },
//     {
//       id: 'ITEM-4003',
//       restaurantId: 'REST-104',
//       name: 'Cold-Pressed Ginger Mint Cooler',
//       category: 'Beverages',
//       description:
//         'Fresh green apple, cucumber, muddled mint, and ginger pressed daily with zero added sugar.',
//       price: 160,
//       isVeg: true,
//       isAvailable: true,
//       prepTimeMins: 5,
//       spiceLevel: 'None',
//     },
//   ];

//   const orders: Order[] = [
//     {
//       id: 'ORD-9001',
//       customerId: 'U-C1',
//       customerName: 'Rohan Mehta',
//       customerPhone: '+91 98801 44556',
//       deliveryAddress: '42, 12th Main Rd, HAL 2nd Stage, Indiranagar, Bengaluru 560008',
//       restaurantId: 'REST-101',
//       restaurantName: 'Spice Atelier',
//       items: [
//         { menuItemId: 'ITEM-1001', name: 'Old Delhi Butter Chicken', price: 385, qty: 1, isVeg: false },
//         { menuItemId: 'ITEM-1003', name: 'Charred Garlic Butter Naan', price: 95, qty: 2, isVeg: true },
//       ],
//       subtotal: 575,
//       deliveryFee: 35,
//       tax: 29,
//       total: 639,
//       paymentMethod: 'UPI',
//       status: 'Delivered',
//       notes: 'Leave at reception desk if unavailable.',
//       placedAt: isoTimestampOffset(145),
//     },
//     {
//       id: 'ORD-9002',
//       customerId: 'U-C2',
//       customerName: 'Priya Nair',
//       customerPhone: '+91 98802 77889',
//       deliveryAddress: '19, 4th Block, Koramangala, Bengaluru 560034',
//       restaurantId: 'REST-102',
//       restaurantName: 'Crust & Ember',
//       items: [
//         { menuItemId: 'ITEM-2001', name: 'Burrata Margherita Pie', price: 495, qty: 1, isVeg: true },
//         { menuItemId: 'ITEM-2004', name: 'Classic Espresso Tiramisu', price: 260, qty: 1, isVeg: true },
//       ],
//       subtotal: 755,
//       deliveryFee: 40,
//       tax: 38,
//       total: 833,
//       paymentMethod: 'Card',
//       status: 'Preparing',
//       placedAt: isoTimestampOffset(14),
//     },
//     {
//       id: 'ORD-9003',
//       customerId: 'U-C1',
//       customerName: 'Rohan Mehta',
//       customerPhone: '+91 98801 44556',
//       deliveryAddress: '42, 12th Main Rd, HAL 2nd Stage, Indiranagar, Bengaluru 560008',
//       restaurantId: 'REST-103',
//       restaurantName: 'Tokyo Broth House',
//       items: [
//         { menuItemId: 'ITEM-3002', name: 'Spicy Miso Shiitake Ramen', price: 460, qty: 1, isVeg: true },
//       ],
//       subtotal: 460,
//       deliveryFee: 45,
//       tax: 23,
//       total: 528,
//       paymentMethod: 'UPI',
//       status: 'Out for Delivery',
//       placedAt: isoTimestampOffset(24),
//     },
//   ];

//   const log: AuditLogEntry[] = [
//     {
//       id: 'LOG-1001',
//       ts: isoTimestampOffset(145),
//       role: 'CUSTOMER',
//       who: 'Rohan Mehta',
//       act: 'ORDER_PLACED',
//       det: 'Placed order ORD-9001 at Spice Atelier (₹639).',
//     },
//     {
//       id: 'LOG-1002',
//       ts: isoTimestampOffset(45),
//       role: 'OWNER',
//       who: 'Raghavendra Rao',
//       act: 'LOGIN',
//       det: 'Signed into Restaurant Owner portal (Spice Atelier).',
//     },
//     {
//       id: 'LOG-1003',
//       ts: isoTimestampOffset(14),
//       role: 'CUSTOMER',
//       who: 'Priya Nair',
//       act: 'ORDER_PLACED',
//       det: 'Placed order ORD-9002 at Crust & Ember (₹833).',
//     },
//   ];

//   return { users, restaurants, menuItems, orders, log };
// }

// export function reconcileSeededDemoUsers(
//   users: User[],
//   seededUsers: User[] = seedDatabase().users
// ): { users: User[]; changed: boolean } {
//   const seededById = new Map(seededUsers.map((u) => [u.id, u]));
//   let changed = false;

//   const updated = users.map((u) => {
//     const seeded = seededById.get(u.id);
//     if (!seeded) return u;
//     if (
//       u.user !== seeded.user ||
//       u.pw !== seeded.pw ||
//       u.role !== seeded.role ||
//       u.name !== seeded.name ||
//       u.email !== seeded.email
//     ) {
//       changed = true;
//       return {
//         ...u,
//         user: seeded.user,
//         pw: seeded.pw,
//         role: seeded.role,
//         name: seeded.name,
//         email: seeded.email,
//         restaurantId: u.restaurantId ?? seeded.restaurantId,
//       };
//     }
//     return u;
//   });

//   const existingIds = new Set(updated.map((u) => u.id));
//   for (const seeded of seededUsers) {
//     if (!existingIds.has(seeded.id)) {
//       updated.push(seeded);
//       changed = true;
//     }
//   }

//   return { users: updated, changed };
// }

// export function loadDatabase(): DeliveryDB {
//   const seeded = seedDatabase();
//   try {
//     const raw = localStorage.getItem(STORAGE_KEY);
//     if (raw) {
//       const parsed = JSON.parse(raw) as Partial<DeliveryDB>;
//       if (
//         Array.isArray(parsed.users) &&
//         Array.isArray(parsed.restaurants) &&
//         Array.isArray(parsed.menuItems) &&
//         Array.isArray(parsed.orders)
//       ) {
//         const reconciled =
//           parsed.users.length > 0
//             ? reconcileSeededDemoUsers(parsed.users, seeded.users)
//             : { users: seeded.users, changed: true };

//         const hydrated: DeliveryDB = {
//           users: reconciled.users,
//           restaurants:
//             parsed.restaurants.length > 0
//               ? parsed.restaurants
//               : seeded.restaurants,
//           menuItems:
//             parsed.menuItems.length > 0 ? parsed.menuItems : seeded.menuItems,
//           orders: parsed.orders,
//           log: Array.isArray(parsed.log) ? parsed.log : seeded.log,
//         };
//         if (reconciled.changed) {
//           saveDatabase(hydrated);
//         }
//         return hydrated;
//       }
//     }
//   } catch {
//     // Fallback to clean seed
//   }
//   saveDatabase(seeded);
//   return seeded;
// }

// export function saveDatabase(db: DeliveryDB): void {
//   try {
//     localStorage.setItem(STORAGE_KEY, JSON.stringify(db));
//   } catch {
//     // Ignore storage quota errors
//   }
// }

// export function toSessionUser(user: User): SessionUser {
//   const { pw: _pw, ...session } = user;
//   return session;
// }

// export function appendAudit(
//   db: DeliveryDB,
//   act: string,
//   det: string,
//   role: AuditLogEntry['role'] = 'SYSTEM',
//   who = 'System'
// ): DeliveryDB {
//   const entry: AuditLogEntry = {
//     id: randomId('LOG'),
//     ts: new Date().toISOString(),
//     role,
//     who,
//     act,
//     det,
//   };
//   return {
//     ...db,
//     log: [entry, ...db.log].slice(0, 150),
//   };
// }

// export function authenticateUser(
//   db: DeliveryDB,
//   identifier: string,
//   password: string,
//   expectedRole?: Role
// ): {
//   db: DeliveryDB;
//   user?: SessionUser;
//   error?: string;
// } {
//   const trimmed = identifier.trim();
//   if (!trimmed || !password) {
//     return { db, error: 'Enter both your login ID / email and password.' };
//   }

//   const pwHash = hashPassword(password);
//   const normalized = normalizeEmail(trimmed);

//   const match = db.users.find((u) => {
//     const idMatch =
//       normalizeEmail(u.user) === normalized ||
//       normalizeEmail(u.email) === normalized ||
//       u.user.toLowerCase() === trimmed.toLowerCase();
//     return idMatch && u.pw === pwHash;
//   });

//   if (!match) {
//     return { db, error: 'Invalid login credentials. Check your ID/email and password.' };
//   }

//   if (!match.active) {
//     return {
//       db,
//       error: 'This account has been suspended by the platform administrator.',
//     };
//   }

//   if (expectedRole && match.role !== expectedRole) {
//     return {
//       db,
//       error: `This account belongs to the ${match.role.toLowerCase()} portal, not ${expectedRole.toLowerCase()}.`,
//     };
//   }

//   const now = new Date().toISOString();
//   const updatedUser: User = {
//     ...match,
//     lastLoginAt: now,
//     loginCount: (match.loginCount || 0) + 1,
//   };

//   let nextDb: DeliveryDB = {
//     ...db,
//     users: db.users.map((u) => (u.id === match.id ? updatedUser : u)),
//   };
//   nextDb = appendAudit(
//     nextDb,
//     'LOGIN',
//     `Signed into ${match.role.toLowerCase()} portal.`,
//     match.role,
//     match.name
//   );

//   return { db: nextDb, user: toSessionUser(updatedUser) };
// }

// export function registerCustomerSelf(
//   db: DeliveryDB,
//   input: CustomerRegistrationInput
// ): { db: DeliveryDB; result: RegistrationResult } {
//   const errors = validateCustomerRegistration(input, db.users);
//   if (Object.keys(errors).length > 0) {
//     return {
//       db,
//       result: {
//         ok: false,
//         errors,
//         errorMessage: Object.values(errors)[0],
//       },
//     };
//   }

//   const userId = randomId('U-C');
//   const email = normalizeEmail(input.email);
//   const now = new Date().toISOString();

//   const newUser: User = {
//     id: userId,
//     user: email,
//     pw: hashPassword(input.password),
//     role: 'CUSTOMER',
//     name: input.name.trim(),
//     email,
//     phone: input.phone.trim(),
//     address: input.address.trim(),
//     active: true,
//     lastLoginAt: now,
//     loginCount: 1,
//   };

//   let nextDb: DeliveryDB = {
//     ...db,
//     users: [...db.users, newUser],
//   };
//   nextDb = appendAudit(
//     nextDb,
//     'CUSTOMER_REGISTERED',
//     `New customer account created (${email}).`,
//     'CUSTOMER',
//     newUser.name
//   );

//   return {
//     db: nextDb,
//     result: {
//       ok: true,
//       user: toSessionUser(newUser),
//     },
//   };
// }

// export function registerOwnerSelf(
//   db: DeliveryDB,
//   input: OwnerRegistrationInput
// ): { db: DeliveryDB; result: RegistrationResult } {
//   const errors = validateOwnerRegistration(input, db.users);
//   if (Object.keys(errors).length > 0) {
//     return {
//       db,
//       result: {
//         ok: false,
//         errors,
//         errorMessage: Object.values(errors)[0],
//       },
//     };
//   }

//   const userId = randomId('U-O');
//   const restaurantId = randomId('REST');
//   const email = normalizeEmail(input.email);
//   const now = new Date().toISOString();

//   const newUser: User = {
//     id: userId,
//     user: email,
//     pw: hashPassword(input.password),
//     role: 'OWNER',
//     name: input.name.trim(),
//     email,
//     phone: input.phone.trim(),
//     active: true,
//     restaurantId,
//     lastLoginAt: now,
//     loginCount: 1,
//   };

//   const newRestaurant: Restaurant = {
//     id: restaurantId,
//     ownerId: userId,
//     name: input.restaurantName.trim(),
//     cuisine: input.cuisine.trim(),
//     city: 'Bengaluru',
//     area: input.area.trim(),
//     deliveryTimeMins: Number(input.deliveryTimeMins),
//     rating: 4.5,
//     minOrder: Number(input.minOrder),
//     deliveryFee: 35,
//     isOpen: true,
//     bannerUrl: RESTAURANT_IMAGES['REST-101'],
//     description:
//       input.description.trim() ||
//       'Freshly prepared neighborhood kitchen delivering directly to your doorstep.',
//   };

//   let nextDb: DeliveryDB = {
//     ...db,
//     users: [...db.users, newUser],
//     restaurants: [...db.restaurants, newRestaurant],
//   };
//   nextDb = appendAudit(
//     nextDb,
//     'OWNER_REGISTERED',
//     `Registered kitchen "${newRestaurant.name}" (${newRestaurant.area}).`,
//     'OWNER',
//     newUser.name
//   );

//   return {
//     db: nextDb,
//     result: {
//       ok: true,
//       user: toSessionUser(newUser),
//       restaurant: newRestaurant,
//     },
//   };
// }

// export function addMenuItem(
//   db: DeliveryDB,
//   actor: SessionUser | null,
//   input: NewMenuItemInput
// ): { db: DeliveryDB; item?: MenuItem; errors?: Record<string, string>; error?: string } {
//   if (!actor || (actor.role !== 'OWNER' && actor.role !== 'ADMIN')) {
//     return { db, error: 'Only restaurant owners or admins can add food listings.' };
//   }

//   const restaurant = db.restaurants.find((r) => r.id === input.restaurantId);
//   if (!restaurant) {
//     return { db, error: 'Target restaurant not found.' };
//   }
//   if (actor.role === 'OWNER' && restaurant.ownerId !== actor.id && actor.restaurantId !== restaurant.id) {
//     return { db, error: 'You can only add dishes to your own restaurant.' };
//   }

//   const errors = validateNewMenuItem(input);
//   if (Object.keys(errors).length > 0) {
//     return {
//       db,
//       errors: errors as Record<string, string>,
//       error: Object.values(errors)[0],
//     };
//   }

//   const item: MenuItem = {
//     id: randomId('ITEM'),
//     restaurantId: restaurant.id,
//     name: input.name.trim(),
//     category: input.category.trim(),
//     description: input.description.trim(),
//     price: Math.round(Number(input.price)),
//     isVeg: input.isVeg,
//     isAvailable: true,
//     prepTimeMins: Math.round(Number(input.prepTimeMins)),
//     spiceLevel: input.spiceLevel,
//     imageUrl: input.imageUrl?.trim() || undefined,
//   };

//   let nextDb: DeliveryDB = {
//     ...db,
//     menuItems: [item, ...db.menuItems],
//   };
//   nextDb = appendAudit(
//     nextDb,
//     'MENU_ITEM_ADDED',
//     `Added "${item.name}" (${formatInr(item.price)}) to ${restaurant.name}.`,
//     actor.role,
//     actor.name
//   );

//   return { db: nextDb, item };
// }

// export function toggleMenuItemAvailability(
//   db: DeliveryDB,
//   actor: SessionUser | null,
//   itemId: string
// ): { db: DeliveryDB; item?: MenuItem; error?: string } {
//   if (!actor || (actor.role !== 'OWNER' && actor.role !== 'ADMIN')) {
//     return { db, error: 'Unauthorized.' };
//   }
//   const existing = db.menuItems.find((m) => m.id === itemId);
//   if (!existing) return { db, error: 'Dish not found.' };

//   if (actor.role === 'OWNER' && actor.restaurantId !== existing.restaurantId) {
//     return { db, error: 'You can only manage your own menu items.' };
//   }

//   const updated: MenuItem = { ...existing, isAvailable: !existing.isAvailable };
//   let nextDb: DeliveryDB = {
//     ...db,
//     menuItems: db.menuItems.map((m) => (m.id === itemId ? updated : m)),
//   };
//   nextDb = appendAudit(
//     nextDb,
//     'MENU_AVAILABILITY',
//     `Marked "${updated.name}" as ${updated.isAvailable ? 'Available' : 'Sold out'}.`,
//     actor.role,
//     actor.name
//   );
//   return { db: nextDb, item: updated };
// }

// export function deleteMenuItem(
//   db: DeliveryDB,
//   actor: SessionUser | null,
//   itemId: string
// ): { db: DeliveryDB; error?: string } {
//   if (!actor || (actor.role !== 'OWNER' && actor.role !== 'ADMIN')) {
//     return { db, error: 'Unauthorized.' };
//   }
//   const existing = db.menuItems.find((m) => m.id === itemId);
//   if (!existing) return { db, error: 'Dish not found.' };

//   if (actor.role === 'OWNER' && actor.restaurantId !== existing.restaurantId) {
//     return { db, error: 'You can only remove dishes from your own menu.' };
//   }

//   let nextDb: DeliveryDB = {
//     ...db,
//     menuItems: db.menuItems.filter((m) => m.id !== itemId),
//   };
//   nextDb = appendAudit(
//     nextDb,
//     'MENU_ITEM_REMOVED',
//     `Removed "${existing.name}" from menu.`,
//     actor.role,
//     actor.name
//   );
//   return { db: nextDb };
// }

// export function updateRestaurantStatus(
//   db: DeliveryDB,
//   actor: SessionUser | null,
//   restaurantId: string,
//   isOpen: boolean
// ): { db: DeliveryDB; restaurant?: Restaurant; error?: string } {
//   if (!actor || (actor.role !== 'OWNER' && actor.role !== 'ADMIN')) {
//     return { db, error: 'Unauthorized.' };
//   }
//   const existing = db.restaurants.find((r) => r.id === restaurantId);
//   if (!existing) return { db, error: 'Restaurant not found.' };

//   if (actor.role === 'OWNER' && existing.ownerId !== actor.id && actor.restaurantId !== restaurantId) {
//     return { db, error: 'You can only update your own kitchen status.' };
//   }

//   const updated: Restaurant = { ...existing, isOpen };
//   let nextDb: DeliveryDB = {
//     ...db,
//     restaurants: db.restaurants.map((r) => (r.id === restaurantId ? updated : r)),
//   };
//   nextDb = appendAudit(
//     nextDb,
//     'KITCHEN_STATUS',
//     `Set ${updated.name} status to ${isOpen ? 'Open for orders' : 'Temporarily closed'}.`,
//     actor.role,
//     actor.name
//   );
//   return { db: nextDb, restaurant: updated };
// }

// export function placeOrder(
//   db: DeliveryDB,
//   actor: SessionUser | null,
//   params: {
//     restaurantId: string;
//     cartItems: CartItem[];
//     deliveryAddress: string;
//     paymentMethod: PaymentMethod;
//     notes?: string;
//   }
// ): { db: DeliveryDB; order?: Order; error?: string } {
//   if (!actor || actor.role !== 'CUSTOMER') {
//     return { db, error: 'Sign in with a customer account to place an order.' };
//   }

//   const restaurant = db.restaurants.find((r) => r.id === params.restaurantId);
//   if (!restaurant) {
//     return { db, error: 'Selected restaurant could not be found.' };
//   }
//   if (!restaurant.isOpen) {
//     return { db, error: `${restaurant.name} is currently closed for orders.` };
//   }

//   if (params.cartItems.length === 0) {
//     return { db, error: 'Your cart is empty. Add at least one dish.' };
//   }

//   const address = params.deliveryAddress.trim();
//   if (address.length < 8) {
//     return { db, error: 'Enter a valid delivery address (at least 8 characters).' };
//   }

//   const orderItems = params.cartItems.map((c) => {
//     const liveDish = db.menuItems.find((m) => m.id === c.menuItemId);
//     return {
//       menuItemId: c.menuItemId,
//       name: liveDish ? liveDish.name : c.name,
//       price: liveDish ? liveDish.price : c.price,
//       qty: Math.max(1, Math.round(c.qty)),
//       isVeg: liveDish ? liveDish.isVeg : c.isVeg,
//     };
//   });
import {
  AuditLogEntry,
  CartItem,
  CustomerHealthProfile,
  CustomerProfileUpdateInput,
  CustomerRegistrationInput,
  DeliveryDB,
  DishCompatibility,
  MenuItem,
  NewMenuItemInput,
  Order,
  OrderStatus,
  OwnerRegistrationInput,
  PaymentMethod,
  RegistrationResult,
  Restaurant,
  Role,
  SessionUser,
  User,
} from '../types/delivery';
import {
  normalizeEmail,
  validateCustomerRegistration,
  validateNewMenuItem,
  validateOwnerRegistration,
  validatePhone,
} from './validation';

export const STORAGE_KEY = 'cravelane_delivery_v2';
export const SESSION_KEY = 'cl_me';
export const THEME_KEY = 'cl_theme';

export const COMMON_ALLERGENS = [
  'Peanuts',
  'Tree Nuts',
  'Dairy',
  'Gluten',
  'Eggs',
  'Soy',
  'Sesame',
  'Shellfish',
  'Mustard',
  'Garlic & Onion',
] as const;

export const DIETARY_PREFERENCES = [
  {
    id: 'Vegetarian',
    label: 'Vegetarian',
    description: 'Plant-based and dairy/egg dishes without meat or seafood.',
  },
  {
    id: 'Vegan',
    label: 'Vegan',
    description: '100% plant-based with no meat, dairy, eggs, or honey.',
  },
  {
    id: 'Eggetarian',
    label: 'Eggetarian',
    description: 'Vegetarian meals including egg-based pasta, desserts, or bowls.',
  },
  {
    id: 'Pescatarian',
    label: 'Pescatarian',
    description: 'Vegetarian and seafood dishes; excludes poultry and red meat.',
  },
  {
    id: 'Jain',
    label: 'Jain',
    description: 'Strict vegetarian without garlic, onion, or root vegetables.',
  },
  {
    id: 'High-Protein',
    label: 'High-Protein',
    description: 'Protein-forward bowls, grills, paneer, tofu, and ramen.',
  },
  {
    id: 'Low-Carb',
    label: 'Low-Carb',
    description: 'Reduced refined grains, breads, and starchy bases.',
  },
] as const;

export const HEALTH_RESTRICTIONS = [
  {
    id: 'Low-Sodium',
    label: 'Low-Sodium',
    description: 'Reduced salt preparation; avoids soy/miso broths and cured meats.',
  },
  {
    id: 'Diabetic-Friendly',
    label: 'Diabetic-Friendly',
    description: 'Low-glycemic, zero added sugar, and balanced complex carbs.',
  },
  {
    id: 'Heart-Healthy',
    label: 'Heart-Healthy',
    description: 'Lean proteins, whole grains, and low saturated fat.',
  },
  {
    id: 'Gluten-Free',
    label: 'Gluten-Free',
    description: 'Excludes wheat, naan, sourdough, pasta, and soy-wheat noodles.',
  },
  {
    id: 'Lactose-Free',
    label: 'Lactose-Free',
    description: 'Excludes milk, butter, cream, paneer, burrata, and cheese.',
  },
  {
    id: 'Mild-Spice-Only',
    label: 'Mild Spice Only',
    description: 'Gentle on digestion (None or Mild spice levels only).',
  },
  {
    id: 'Low-Calorie',
    label: 'Low-Calorie',
    description: 'Lighter meals and beverages at or under 350 kcal.',
  },
] as const;

export function emptyHealthProfile(): CustomerHealthProfile {
  return {
    allergies: [],
    dietaryPreferences: [],
    healthRestrictions: [],
    healthNotes: '',
  };
}

export const HERO_BANNER_IMAGE =
  '/src/assets/images/hero_artisan_feast_1796577387892.jpg';

export const RESTAURANT_IMAGES: Record<string, string> = {
  'REST-101': '/src/assets/images/rest_spice_atelier_1796577388220.jpg',
  'REST-102': '/src/assets/images/rest_crust_ember_1796577388202.jpg',
  'REST-103': '/src/assets/images/rest_tokyo_broth_1796577390728.jpg',
  'REST-104': '/src/assets/images/rest_green_harvest_1796577388889.jpg',
};

export const DEMO_CREDENTIALS: Record<Role, { user: string; pw: string }> = {
  CUSTOMER: { user: 'rohan.mehta@gmail.com', pw: 'Crave@2026' },
  OWNER: { user: 'kitchen.spice@cravelane.in', pw: 'Kitchen@2026' },
  ADMIN: { user: 'POOJITHA', pw: 'poojitha123' },
};

export function hashPassword(password: string): string {
  let h = 5381;
  for (const c of 'cl26|' + password) {
    h = ((h << 5) + h + c.charCodeAt(0)) >>> 0;
  }
  return h.toString(16);
}

export function formatInr(amount: number): string {
  return '₹' + Number(amount).toLocaleString('en-IN');
}

export function randomId(prefix: string): string {
  return `${prefix}-${Math.floor(1000 + Math.random() * 9000)}`;
}

export function isoTimestampOffset(minutesAgo = 0): string {
  const d = new Date(Date.now() - minutesAgo * 60_000);
  return d.toISOString();
}

export function seedDatabase(): DeliveryDB {
  const now = new Date().toISOString();

  const users: User[] = [
    {
      id: 'U-ADM',
      user: 'POOJITHA',
      pw: hashPassword('poojitha123'),
      role: 'ADMIN',
      name: 'POOJITHA',
      email: 'poojitha@cravelane.in',
      phone: '+91 98450 00001',
      active: true,
      lastLoginAt: now,
      loginCount: 4,
    },
    {
      id: 'U-O1',
      user: 'kitchen.spice@cravelane.in',
      pw: hashPassword('Kitchen@2026'),
      role: 'OWNER',
      name: 'Raghavendra Rao',
      email: 'kitchen.spice@cravelane.in',
      phone: '+91 98451 11223',
      active: true,
      restaurantId: 'REST-101',
      lastLoginAt: isoTimestampOffset(45),
      loginCount: 7,
    },
    {
      id: 'U-O2',
      user: 'owner.crust@cravelane.in',
      pw: hashPassword('Kitchen@2026'),
      role: 'OWNER',
      name: 'Meera D’Souza',
      email: 'owner.crust@cravelane.in',
      phone: '+91 98452 22334',
      active: true,
      restaurantId: 'REST-102',
      lastLoginAt: isoTimestampOffset(110),
      loginCount: 5,
    },
    {
      id: 'U-O3',
      user: 'owner.tokyo@cravelane.in',
      pw: hashPassword('Kitchen@2026'),
      role: 'OWNER',
      name: 'Kenji Takahashi',
      email: 'owner.tokyo@cravelane.in',
      phone: '+91 98453 33445',
      active: true,
      restaurantId: 'REST-103',
      lastLoginAt: isoTimestampOffset(210),
      loginCount: 3,
    },
    {
      id: 'U-O4',
      user: 'owner.harvest@cravelane.in',
      pw: hashPassword('Kitchen@2026'),
      role: 'OWNER',
      name: 'Kavya Hegde',
      email: 'owner.harvest@cravelane.in',
      phone: '+91 98454 44556',
      active: true,
      restaurantId: 'REST-104',
      lastLoginAt: isoTimestampOffset(320),
      loginCount: 2,
    },
    {
      id: 'U-C1',
      user: 'rohan.mehta@gmail.com',
      pw: hashPassword('Crave@2026'),
      role: 'CUSTOMER',
      name: 'Rohan Mehta',
      email: 'rohan.mehta@gmail.com',
      phone: '+91 98801 44556',
      address: '42, 12th Main Rd, HAL 2nd Stage, Indiranagar, Bengaluru 560008',
      active: true,
      healthProfile: emptyHealthProfile(),
      lastLoginAt: isoTimestampOffset(18),
      loginCount: 9,
    },
    {
      id: 'U-C2',
      user: 'priya.nair@gmail.com',
      pw: hashPassword('Crave@2026'),
      role: 'CUSTOMER',
      name: 'Priya Nair',
      email: 'priya.nair@gmail.com',
      phone: '+91 98802 77889',
      address: '19, 4th Block, Koramangala, Bengaluru 560034',
      active: true,
      healthProfile: emptyHealthProfile(),
      lastLoginAt: isoTimestampOffset(95),
      loginCount: 6,
    },
  ];

  const restaurants: Restaurant[] = [
    {
      id: 'REST-101',
      ownerId: 'U-O1',
      name: 'Spice Atelier',
      cuisine: 'North Indian & Biryani',
      city: 'Bengaluru',
      area: 'Indiranagar',
      deliveryTimeMins: 28,
      rating: 4.8,
      minOrder: 199,
      deliveryFee: 35,
      isOpen: true,
      bannerUrl: RESTAURANT_IMAGES['REST-101'],
      description:
        'Slow-simmered copper-pot curries, aged basmati dum biryanis, and hand-stretched tandoori breads.',
    },
    {
      id: 'REST-102',
      ownerId: 'U-O2',
      name: 'Crust & Ember',
      cuisine: 'Wood-Fired Pizza',
      city: 'Bengaluru',
      area: 'Koramangala',
      deliveryTimeMins: 32,
      rating: 4.7,
      minOrder: 249,
      deliveryFee: 40,
      isOpen: true,
      bannerUrl: RESTAURANT_IMAGES['REST-102'],
      description:
        '48-hour fermented sourdough pies blistered in an oak-fired brick oven with San Marzano tomatoes.',
    },
    {
      id: 'REST-103',
      ownerId: 'U-O3',
      name: 'Tokyo Broth House',
      cuisine: 'Ramen & Japanese',
      city: 'Bengaluru',
      area: 'Lavelle Road',
      deliveryTimeMins: 35,
      rating: 4.9,
      minOrder: 299,
      deliveryFee: 45,
      isOpen: true,
      bannerUrl: RESTAURANT_IMAGES['REST-103'],
      description:
        '18-hour simmered bone and shiitake broths, house-pulled alkaline noodles, and crispy gyoza.',
    },
    {
      id: 'REST-104',
      ownerId: 'U-O4',
      name: 'Green Harvest Kitchen',
      cuisine: 'Bowls & Salads',
      city: 'Bengaluru',
      area: 'HSR Layout',
      deliveryTimeMins: 24,
      rating: 4.6,
      minOrder: 149,
      deliveryFee: 25,
      isOpen: true,
      bannerUrl: RESTAURANT_IMAGES['REST-104'],
      description:
        'Farm-sourced grain bowls, roasted root vegetables, cold-pressed dressings, and high-protein greens.',
    },
  ];

  const menuItems: MenuItem[] = [
    {
      id: 'ITEM-1001',
      restaurantId: 'REST-101',
      name: 'Old Delhi Butter Chicken',
      category: 'Mains',
      description:
        'Char-grilled chicken tikka folded into velvety heirloom tomato makhani gravy with fenugreek.',
      price: 385,
      isVeg: false,
      isAvailable: true,
      prepTimeMins: 18,
      spiceLevel: 'Mild',
      imageUrl: RESTAURANT_IMAGES['REST-101'],
      allergens: ['Dairy', 'Tree Nuts', 'Garlic & Onion'],
      dietaryTags: ['High-Protein', 'Low-Carb'],
      healthTags: ['Gluten-Free', 'Mild-Spice-Only'],
      ingredients: ['chicken', 'butter', 'cream', 'tomato', 'cashew', 'fenugreek', 'garlic'],
      calories: 540,
    },
    {
      id: 'ITEM-1002',
      restaurantId: 'REST-101',
      name: 'Awadhi Subz Dum Biryani',
      category: 'Biryani',
      description:
        'Saffron-infused basmati layered with roasted jackfruit, paneer, and caramelized onions; served with burani raita.',
      price: 340,
      isVeg: true,
      isAvailable: true,
      prepTimeMins: 20,
      spiceLevel: 'Medium',
      allergens: ['Dairy', 'Tree Nuts', 'Garlic & Onion'],
      dietaryTags: ['Vegetarian', 'Eggetarian'],
      healthTags: ['Gluten-Free'],
      ingredients: ['basmati rice', 'jackfruit', 'paneer', 'yogurt', 'almond', 'onion', 'garlic', 'saffron'],
      calories: 510,
    },
    {
      id: 'ITEM-1003',
      restaurantId: 'REST-101',
      name: 'Charred Garlic Butter Naan',
      category: 'Breads',
      description:
        'Tandoor-blistered leavened flatbread brushed with cultured butter and roasted garlic.',
      price: 95,
      isVeg: true,
      isAvailable: true,
      prepTimeMins: 8,
      spiceLevel: 'None',
      allergens: ['Gluten', 'Dairy', 'Garlic & Onion'],
      dietaryTags: ['Vegetarian', 'Eggetarian'],
      healthTags: ['Mild-Spice-Only', 'Low-Calorie'],
      ingredients: ['wheat flour', 'butter', 'yogurt', 'garlic'],
      calories: 260,
    },
    {
      id: 'ITEM-1004',
      restaurantId: 'REST-101',
      name: 'Smoked Paneer Tikka Skewers',
      category: 'Starters',
      description:
        'Cottage cheese marinated in hung curd, Kashmiri chilli, and roasted ajwain with mint chutney.',
      price: 295,
      isVeg: true,
      isAvailable: true,
      prepTimeMins: 15,
      spiceLevel: 'Medium',
      allergens: ['Dairy'],
      dietaryTags: ['Vegetarian', 'Eggetarian', 'High-Protein', 'Low-Carb'],
      healthTags: ['Gluten-Free', 'Diabetic-Friendly', 'Low-Calorie'],
      ingredients: ['paneer', 'hung curd', 'kashmiri chilli', 'ajwain', 'mint'],
      calories: 340,
    },
    {
      id: 'ITEM-2001',
      restaurantId: 'REST-102',
      name: 'Burrata Margherita Pie',
      category: 'Wood-Fired Pizza',
      description:
        'Crushed San Marzano tomatoes, fresh pugliese burrata, basil oil, and blistered sourdough crust.',
      price: 495,
      isVeg: true,
      isAvailable: true,
      prepTimeMins: 16,
      spiceLevel: 'None',
      imageUrl: RESTAURANT_IMAGES['REST-102'],
      allergens: ['Gluten', 'Dairy'],
      dietaryTags: ['Vegetarian', 'Eggetarian'],
      healthTags: ['Mild-Spice-Only'],
      ingredients: ['wheat sourdough', 'burrata cheese', 'tomato', 'basil', 'olive oil'],
      calories: 620,
    },
    {
      id: 'ITEM-2002',
      restaurantId: 'REST-102',
      name: 'Diavola Pepperoni & Hot Honey',
      category: 'Wood-Fired Pizza',
      description:
        'Crisp smoked pepperoni, fior di latte mozzarella, Calabrian chili oil, and wildflower hot honey.',
      price: 565,
      isVeg: false,
      isAvailable: true,
      prepTimeMins: 16,
      spiceLevel: 'Hot',
      allergens: ['Gluten', 'Dairy'],
      dietaryTags: ['High-Protein'],
      healthTags: [],
      ingredients: ['wheat sourdough', 'pepperoni', 'pork', 'mozzarella', 'chili oil', 'honey'],
      calories: 680,
    },
    {
      id: 'ITEM-2003',
      restaurantId: 'REST-102',
      name: 'Truffle Mushroom Tagliatelle',
      category: 'Pasta',
      description:
        'Hand-cut egg ribbon pasta tossed with cremini mushrooms, aged parmesan, and black truffle butter.',
      price: 445,
      isVeg: true,
      isAvailable: true,
      prepTimeMins: 18,
      spiceLevel: 'None',
      allergens: ['Gluten', 'Dairy', 'Eggs'],
      dietaryTags: ['Vegetarian', 'Eggetarian'],
      healthTags: ['Mild-Spice-Only'],
      ingredients: ['wheat pasta', 'egg', 'mushroom', 'parmesan', 'truffle butter'],
      calories: 590,
    },
    {
      id: 'ITEM-2004',
      restaurantId: 'REST-102',
      name: 'Classic Espresso Tiramisu',
      category: 'Desserts',
      description:
        'Savoiardi biscuits soaked in single-origin espresso layered with whipped mascarpone.',
      price: 260,
      isVeg: true,
      isAvailable: true,
      prepTimeMins: 5,
      spiceLevel: 'None',
      allergens: ['Gluten', 'Dairy', 'Eggs'],
      dietaryTags: ['Vegetarian', 'Eggetarian'],
      healthTags: ['Mild-Spice-Only'],
      ingredients: ['wheat biscuit', 'mascarpone', 'egg', 'espresso', 'sugar', 'cocoa'],
      calories: 380,
    },
    {
      id: 'ITEM-3001',
      restaurantId: 'REST-103',
      name: 'Signature Shoyu Chashu Ramen',
      category: 'Ramen',
      description:
        'Double-stock dashi and tare broth, seared pork belly, ajitama egg, nori, and bamboo shoots.',
      price: 520,
      isVeg: false,
      isAvailable: true,
      prepTimeMins: 15,
      spiceLevel: 'Mild',
      imageUrl: RESTAURANT_IMAGES['REST-103'],
      allergens: ['Gluten', 'Soy', 'Eggs', 'Sesame', 'Garlic & Onion'],
      dietaryTags: ['High-Protein'],
      healthTags: ['Lactose-Free', 'Mild-Spice-Only'],
      ingredients: ['wheat noodles', 'pork belly', 'soy sauce', 'egg', 'sesame', 'garlic', 'scallion'],
      calories: 580,
    },
    {
      id: 'ITEM-3002',
      restaurantId: 'REST-103',
      name: 'Spicy Miso Shiitake Ramen',
      category: 'Ramen',
      description:
        'Red miso sesame broth topped with roasted shiitake, sweet corn, bok choy, and chili oil.',
      price: 460,
      isVeg: true,
      isAvailable: true,
      prepTimeMins: 15,
      spiceLevel: 'Medium',
      allergens: ['Gluten', 'Soy', 'Sesame', 'Garlic & Onion'],
      dietaryTags: ['Vegetarian', 'Vegan'],
      healthTags: ['Lactose-Free'],
      ingredients: ['wheat noodles', 'miso', 'soy', 'sesame', 'shiitake mushroom', 'corn', 'bok choy', 'garlic'],
      calories: 470,
    },
    {
      id: 'ITEM-3003',
      restaurantId: 'REST-103',
      name: 'Crispy Edamame Gyoza (6 pcs)',
      category: 'Small Plates',
      description:
        'Pan-seared dumplings filled with spiced edamame, water chestnut, and ponzu dipping sauce.',
      price: 275,
      isVeg: true,
      isAvailable: true,
      prepTimeMins: 12,
      spiceLevel: 'Mild',
      allergens: ['Gluten', 'Soy', 'Sesame'],
      dietaryTags: ['Vegetarian', 'Vegan'],
      healthTags: ['Lactose-Free', 'Heart-Healthy', 'Mild-Spice-Only', 'Low-Calorie'],
      ingredients: ['wheat wrapper', 'edamame', 'soy', 'water chestnut', 'sesame oil'],
      calories: 290,
    },
    {
      id: 'ITEM-4001',
      restaurantId: 'REST-104',
      name: 'Avocado & Sesame Tofu Harvest Bowl',
      category: 'Signature Bowls',
      description:
        'Warm quinoa & brown rice, charred sweet potato, crispy sesame tofu, pickled cabbage, and herb tahini.',
      price: 365,
      isVeg: true,
      isAvailable: true,
      prepTimeMins: 12,
      spiceLevel: 'None',
      imageUrl: RESTAURANT_IMAGES['REST-104'],
      allergens: ['Soy', 'Sesame'],
      dietaryTags: ['Vegetarian', 'Vegan', 'High-Protein', 'Jain'],
      healthTags: [
        'Gluten-Free',
        'Lactose-Free',
        'Low-Sodium',
        'Diabetic-Friendly',
        'Heart-Healthy',
        'Mild-Spice-Only',
      ],
      ingredients: ['quinoa', 'brown rice', 'avocado', 'tofu', 'soy', 'sesame', 'tahini', 'cabbage'],
      calories: 420,
    },
    {
      id: 'ITEM-4002',
      restaurantId: 'REST-104',
      name: 'Peri-Peri Grilled Chicken Bowl',
      category: 'Signature Bowls',
      description:
        'Herb-marinated chicken breast, smoky corn salsa, black beans, baby spinach, and lime yogurt.',
      price: 410,
      isVeg: false,
      isAvailable: true,
      prepTimeMins: 14,
      spiceLevel: 'Medium',
      allergens: ['Dairy'],
      dietaryTags: ['High-Protein', 'Low-Carb'],
      healthTags: ['Gluten-Free', 'Low-Sodium', 'Diabetic-Friendly', 'Heart-Healthy'],
      ingredients: ['chicken breast', 'corn', 'black beans', 'spinach', 'yogurt', 'lime'],
      calories: 440,
    },
    {
      id: 'ITEM-4003',
      restaurantId: 'REST-104',
      name: 'Cold-Pressed Ginger Mint Cooler',
      category: 'Beverages',
      description:
        'Fresh green apple, cucumber, muddled mint, and ginger pressed daily with zero added sugar.',
      price: 160,
      isVeg: true,
      isAvailable: true,
      prepTimeMins: 5,
      spiceLevel: 'None',
      allergens: [],
      dietaryTags: ['Vegetarian', 'Vegan', 'Low-Carb', 'Jain'],
      healthTags: [
        'Gluten-Free',
        'Lactose-Free',
        'Low-Sodium',
        'Diabetic-Friendly',
        'Heart-Healthy',
        'Mild-Spice-Only',
        'Low-Calorie',
      ],
      ingredients: ['green apple', 'cucumber', 'mint', 'ginger'],
      calories: 85,
    },
  ];

  const orders: Order[] = [
    {
      id: 'ORD-9001',
      customerId: 'U-C1',
      customerName: 'Rohan Mehta',
      customerPhone: '+91 98801 44556',
      deliveryAddress: '42, 12th Main Rd, HAL 2nd Stage, Indiranagar, Bengaluru 560008',
      restaurantId: 'REST-101',
      restaurantName: 'Spice Atelier',
      items: [
        { menuItemId: 'ITEM-1001', name: 'Old Delhi Butter Chicken', price: 385, qty: 1, isVeg: false },
        { menuItemId: 'ITEM-1003', name: 'Charred Garlic Butter Naan', price: 95, qty: 2, isVeg: true },
      ],
      subtotal: 575,
      deliveryFee: 35,
      tax: 29,
      total: 639,
      paymentMethod: 'UPI',
      status: 'Delivered',
      notes: 'Leave at reception desk if unavailable.',
      placedAt: isoTimestampOffset(145),
    },
    {
      id: 'ORD-9002',
      customerId: 'U-C2',
      customerName: 'Priya Nair',
      customerPhone: '+91 98802 77889',
      deliveryAddress: '19, 4th Block, Koramangala, Bengaluru 560034',
      restaurantId: 'REST-102',
      restaurantName: 'Crust & Ember',
      items: [
        { menuItemId: 'ITEM-2001', name: 'Burrata Margherita Pie', price: 495, qty: 1, isVeg: true },
        { menuItemId: 'ITEM-2004', name: 'Classic Espresso Tiramisu', price: 260, qty: 1, isVeg: true },
      ],
      subtotal: 755,
      deliveryFee: 40,
      tax: 38,
      total: 833,
      paymentMethod: 'Card',
      status: 'Preparing',
      placedAt: isoTimestampOffset(14),
    },
    {
      id: 'ORD-9003',
      customerId: 'U-C1',
      customerName: 'Rohan Mehta',
      customerPhone: '+91 98801 44556',
      deliveryAddress: '42, 12th Main Rd, HAL 2nd Stage, Indiranagar, Bengaluru 560008',
      restaurantId: 'REST-103',
      restaurantName: 'Tokyo Broth House',
      items: [
        { menuItemId: 'ITEM-3002', name: 'Spicy Miso Shiitake Ramen', price: 460, qty: 1, isVeg: true },
      ],
      subtotal: 460,
      deliveryFee: 45,
      tax: 23,
      total: 528,
      paymentMethod: 'UPI',
      status: 'Out for Delivery',
      placedAt: isoTimestampOffset(24),
    },
  ];

  const log: AuditLogEntry[] = [
    {
      id: 'LOG-1001',
      ts: isoTimestampOffset(145),
      role: 'CUSTOMER',
      who: 'Rohan Mehta',
      act: 'ORDER_PLACED',
      det: 'Placed order ORD-9001 at Spice Atelier (₹639).',
    },
    {
      id: 'LOG-1002',
      ts: isoTimestampOffset(45),
      role: 'OWNER',
      who: 'Raghavendra Rao',
      act: 'LOGIN',
      det: 'Signed into Restaurant Owner portal (Spice Atelier).',
    },
    {
      id: 'LOG-1003',
      ts: isoTimestampOffset(14),
      role: 'CUSTOMER',
      who: 'Priya Nair',
      act: 'ORDER_PLACED',
      det: 'Placed order ORD-9002 at Crust & Ember (₹833).',
    },
  ];

  return { users, restaurants, menuItems, orders, log };
}

export function reconcileSeededDemoUsers(
  users: User[],
  seededUsers: User[] = seedDatabase().users
): { users: User[]; changed: boolean } {
  const seededById = new Map(seededUsers.map((u) => [u.id, u]));
  let changed = false;

  const updated = users.map((u) => {
    const seeded = seededById.get(u.id);
    if (!seeded) return u;
    if (
      u.user !== seeded.user ||
      u.pw !== seeded.pw ||
      u.role !== seeded.role ||
      u.name !== seeded.name ||
      u.email !== seeded.email
    ) {
      changed = true;
      return {
        ...u,
        user: seeded.user,
        pw: seeded.pw,
        role: seeded.role,
        name: seeded.name,
        email: seeded.email,
        restaurantId: u.restaurantId ?? seeded.restaurantId,
      };
    }
    return u;
  });

  const existingIds = new Set(updated.map((u) => u.id));
  for (const seeded of seededUsers) {
    if (!existingIds.has(seeded.id)) {
      updated.push(seeded);
      changed = true;
    }
  }

  return { users: updated, changed };
}

export function hydrateMenuItemsWithDefaults(
  items: MenuItem[],
  seededItems: MenuItem[] = seedDatabase().menuItems
): { items: MenuItem[]; changed: boolean } {
  const seededMap = new Map(seededItems.map((m) => [m.id, m]));
  let changed = false;
  const hydrated = items.map((item) => {
    const seeded = seededMap.get(item.id);
    if (!seeded) return item;
    if (
      item.allergens === undefined ||
      item.dietaryTags === undefined ||
      item.healthTags === undefined
    ) {
      changed = true;
      return {
        ...item,
        allergens: item.allergens ?? seeded.allergens,
        dietaryTags: item.dietaryTags ?? seeded.dietaryTags,
        healthTags: item.healthTags ?? seeded.healthTags,
        ingredients: item.ingredients ?? seeded.ingredients,
        calories: item.calories ?? seeded.calories,
      };
    }
    return item;
  });
  return { items: hydrated, changed };
}

export function loadDatabase(): DeliveryDB {
  const seeded = seedDatabase();
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw) as Partial<DeliveryDB>;
      if (
        Array.isArray(parsed.users) &&
        Array.isArray(parsed.restaurants) &&
        Array.isArray(parsed.menuItems) &&
        Array.isArray(parsed.orders)
      ) {
        const reconciled =
          parsed.users.length > 0
            ? reconcileSeededDemoUsers(parsed.users, seeded.users)
            : { users: seeded.users, changed: true };

        const hydratedMenu =
          parsed.menuItems.length > 0
            ? hydrateMenuItemsWithDefaults(parsed.menuItems, seeded.menuItems)
            : { items: seeded.menuItems, changed: true };

        const hydrated: DeliveryDB = {
          users: reconciled.users,
          restaurants:
            parsed.restaurants.length > 0
              ? parsed.restaurants
              : seeded.restaurants,
          menuItems: hydratedMenu.items,
          orders: parsed.orders,
          log: Array.isArray(parsed.log) ? parsed.log : seeded.log,
        };
        if (reconciled.changed || hydratedMenu.changed) {
          saveDatabase(hydrated);
        }
        return hydrated;
      }
    }
  } catch {
    // Fallback to clean seed
  }
  saveDatabase(seeded);
  return seeded;
}

export function saveDatabase(db: DeliveryDB): void {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(db));
  } catch {
    // Ignore storage quota errors
  }
}

export function toSessionUser(user: User): SessionUser {
  const { pw: _pw, ...session } = user;
  return session;
}

export function appendAudit(
  db: DeliveryDB,
  act: string,
  det: string,
  role: AuditLogEntry['role'] = 'SYSTEM',
  who = 'System'
): DeliveryDB {
  const entry: AuditLogEntry = {
    id: randomId('LOG'),
    ts: new Date().toISOString(),
    role,
    who,
    act,
    det,
  };
  return {
    ...db,
    log: [entry, ...db.log].slice(0, 150),
  };
}

export function authenticateUser(
  db: DeliveryDB,
  identifier: string,
  password: string,
  expectedRole?: Role
): {
  db: DeliveryDB;
  user?: SessionUser;
  error?: string;
} {
  const trimmed = identifier.trim();
  if (!trimmed || !password) {
    return { db, error: 'Enter both your login ID / email and password.' };
  }

  const pwHash = hashPassword(password);
  const normalized = normalizeEmail(trimmed);

  const match = db.users.find((u) => {
    const idMatch =
      normalizeEmail(u.user) === normalized ||
      normalizeEmail(u.email) === normalized ||
      u.user.toLowerCase() === trimmed.toLowerCase();
    return idMatch && u.pw === pwHash;
  });

  if (!match) {
    return { db, error: 'Invalid login credentials. Check your ID/email and password.' };
  }

  if (!match.active) {
    return {
      db,
      error: 'This account has been suspended by the platform administrator.',
    };
  }

  if (expectedRole && match.role !== expectedRole) {
    return {
      db,
      error: `This account belongs to the ${match.role.toLowerCase()} portal, not ${expectedRole.toLowerCase()}.`,
    };
  }

  const now = new Date().toISOString();
  const updatedUser: User = {
    ...match,
    lastLoginAt: now,
    loginCount: (match.loginCount || 0) + 1,
  };

  let nextDb: DeliveryDB = {
    ...db,
    users: db.users.map((u) => (u.id === match.id ? updatedUser : u)),
  };
  nextDb = appendAudit(
    nextDb,
    'LOGIN',
    `Signed into ${match.role.toLowerCase()} portal.`,
    match.role,
    match.name
  );

  return { db: nextDb, user: toSessionUser(updatedUser) };
}

export function registerCustomerSelf(
  db: DeliveryDB,
  input: CustomerRegistrationInput
): { db: DeliveryDB; result: RegistrationResult } {
  const errors = validateCustomerRegistration(input, db.users);
  if (Object.keys(errors).length > 0) {
    return {
      db,
      result: {
        ok: false,
        errors,
        errorMessage: Object.values(errors)[0],
      },
    };
  }

  const userId = randomId('U-C');
  const email = normalizeEmail(input.email);
  const now = new Date().toISOString();

  const newUser: User = {
    id: userId,
    user: email,
    pw: hashPassword(input.password),
    role: 'CUSTOMER',
    name: input.name.trim(),
    email,
    phone: input.phone.trim(),
    address: input.address.trim(),
    active: true,
    lastLoginAt: now,
    loginCount: 1,
  };

  let nextDb: DeliveryDB = {
    ...db,
    users: [...db.users, newUser],
  };
  nextDb = appendAudit(
    nextDb,
    'CUSTOMER_REGISTERED',
    `New customer account created (${email}).`,
    'CUSTOMER',
    newUser.name
  );

  return {
    db: nextDb,
    result: {
      ok: true,
      user: toSessionUser(newUser),
    },
  };
}

export function registerOwnerSelf(
  db: DeliveryDB,
  input: OwnerRegistrationInput
): { db: DeliveryDB; result: RegistrationResult } {
  const errors = validateOwnerRegistration(input, db.users);
  if (Object.keys(errors).length > 0) {
    return {
      db,
      result: {
        ok: false,
        errors,
        errorMessage: Object.values(errors)[0],
      },
    };
  }

  const userId = randomId('U-O');
  const restaurantId = randomId('REST');
  const email = normalizeEmail(input.email);
  const now = new Date().toISOString();

  const newUser: User = {
    id: userId,
    user: email,
    pw: hashPassword(input.password),
    role: 'OWNER',
    name: input.name.trim(),
    email,
    phone: input.phone.trim(),
    active: true,
    restaurantId,
    lastLoginAt: now,
    loginCount: 1,
  };

  const newRestaurant: Restaurant = {
    id: restaurantId,
    ownerId: userId,
    name: input.restaurantName.trim(),
    cuisine: input.cuisine.trim(),
    city: 'Bengaluru',
    area: input.area.trim(),
    deliveryTimeMins: Number(input.deliveryTimeMins),
    rating: 4.5,
    minOrder: Number(input.minOrder),
    deliveryFee: 35,
    isOpen: true,
    bannerUrl: RESTAURANT_IMAGES['REST-101'],
    description:
      input.description.trim() ||
      'Freshly prepared neighborhood kitchen delivering directly to your doorstep.',
  };

  let nextDb: DeliveryDB = {
    ...db,
    users: [...db.users, newUser],
    restaurants: [...db.restaurants, newRestaurant],
  };
  nextDb = appendAudit(
    nextDb,
    'OWNER_REGISTERED',
    `Registered kitchen "${newRestaurant.name}" (${newRestaurant.area}).`,
    'OWNER',
    newUser.name
  );

  return {
    db: nextDb,
    result: {
      ok: true,
      user: toSessionUser(newUser),
      restaurant: newRestaurant,
    },
  };
}

export function addMenuItem(
  db: DeliveryDB,
  actor: SessionUser | null,
  input: NewMenuItemInput
): { db: DeliveryDB; item?: MenuItem; errors?: Record<string, string>; error?: string } {
  if (!actor || (actor.role !== 'OWNER' && actor.role !== 'ADMIN')) {
    return { db, error: 'Only restaurant owners or admins can add food listings.' };
  }

  const restaurant = db.restaurants.find((r) => r.id === input.restaurantId);
  if (!restaurant) {
    return { db, error: 'Target restaurant not found.' };
  }
  if (actor.role === 'OWNER' && restaurant.ownerId !== actor.id && actor.restaurantId !== restaurant.id) {
    return { db, error: 'You can only add dishes to your own restaurant.' };
  }

  const errors = validateNewMenuItem(input);
  if (Object.keys(errors).length > 0) {
    return {
      db,
      errors: errors as Record<string, string>,
      error: Object.values(errors)[0],
    };
  }

  const item: MenuItem = {
    id: randomId('ITEM'),
    restaurantId: restaurant.id,
    name: input.name.trim(),
    category: input.category.trim(),
    description: input.description.trim(),
    price: Math.round(Number(input.price)),
    isVeg: input.isVeg,
    isAvailable: true,
    prepTimeMins: Math.round(Number(input.prepTimeMins)),
    spiceLevel: input.spiceLevel,
    imageUrl: input.imageUrl?.trim() || undefined,
    allergens: input.allergens ? [...input.allergens] : [],
    dietaryTags: input.dietaryTags
      ? [...input.dietaryTags]
      : input.isVeg
        ? ['Vegetarian']
        : [],
    healthTags: input.healthTags ? [...input.healthTags] : [],
    calories:
      input.calories !== undefined && Number(input.calories) > 0
        ? Math.round(Number(input.calories))
        : undefined,
  };

  let nextDb: DeliveryDB = {
    ...db,
    menuItems: [item, ...db.menuItems],
  };
  nextDb = appendAudit(
    nextDb,
    'MENU_ITEM_ADDED',
    `Added "${item.name}" (${formatInr(item.price)}) to ${restaurant.name}.`,
    actor.role,
    actor.name
  );

  return { db: nextDb, item };
}

export function toggleMenuItemAvailability(
  db: DeliveryDB,
  actor: SessionUser | null,
  itemId: string
): { db: DeliveryDB; item?: MenuItem; error?: string } {
  if (!actor || (actor.role !== 'OWNER' && actor.role !== 'ADMIN')) {
    return { db, error: 'Unauthorized.' };
  }
  const existing = db.menuItems.find((m) => m.id === itemId);
  if (!existing) return { db, error: 'Dish not found.' };

  if (actor.role === 'OWNER' && actor.restaurantId !== existing.restaurantId) {
    return { db, error: 'You can only manage your own menu items.' };
  }

  const updated: MenuItem = { ...existing, isAvailable: !existing.isAvailable };
  let nextDb: DeliveryDB = {
    ...db,
    menuItems: db.menuItems.map((m) => (m.id === itemId ? updated : m)),
  };
  nextDb = appendAudit(
    nextDb,
    'MENU_AVAILABILITY',
    `Marked "${updated.name}" as ${updated.isAvailable ? 'Available' : 'Sold out'}.`,
    actor.role,
    actor.name
  );
  return { db: nextDb, item: updated };
}

export function deleteMenuItem(
  db: DeliveryDB,
  actor: SessionUser | null,
  itemId: string
): { db: DeliveryDB; error?: string } {
  if (!actor || (actor.role !== 'OWNER' && actor.role !== 'ADMIN')) {
    return { db, error: 'Unauthorized.' };
  }
  const existing = db.menuItems.find((m) => m.id === itemId);
  if (!existing) return { db, error: 'Dish not found.' };

  if (actor.role === 'OWNER' && actor.restaurantId !== existing.restaurantId) {
    return { db, error: 'You can only remove dishes from your own menu.' };
  }

  let nextDb: DeliveryDB = {
    ...db,
    menuItems: db.menuItems.filter((m) => m.id !== itemId),
  };
  nextDb = appendAudit(
    nextDb,
    'MENU_ITEM_REMOVED',
    `Removed "${existing.name}" from menu.`,
    actor.role,
    actor.name
  );
  return { db: nextDb };
}

export function updateRestaurantStatus(
  db: DeliveryDB,
  actor: SessionUser | null,
  restaurantId: string,
  isOpen: boolean
): { db: DeliveryDB; restaurant?: Restaurant; error?: string } {
  if (!actor || (actor.role !== 'OWNER' && actor.role !== 'ADMIN')) {
    return { db, error: 'Unauthorized.' };
  }
  const existing = db.restaurants.find((r) => r.id === restaurantId);
  if (!existing) return { db, error: 'Restaurant not found.' };

  if (actor.role === 'OWNER' && existing.ownerId !== actor.id && actor.restaurantId !== restaurantId) {
    return { db, error: 'You can only update your own kitchen status.' };
  }

  const updated: Restaurant = { ...existing, isOpen };
  let nextDb: DeliveryDB = {
    ...db,
    restaurants: db.restaurants.map((r) => (r.id === restaurantId ? updated : r)),
  };
  nextDb = appendAudit(
    nextDb,
    'KITCHEN_STATUS',
    `Set ${updated.name} status to ${isOpen ? 'Open for orders' : 'Temporarily closed'}.`,
    actor.role,
    actor.name
  );
  return { db: nextDb, restaurant: updated };
}

export function placeOrder(
  db: DeliveryDB,
  actor: SessionUser | null,
  params: {
    restaurantId: string;
    cartItems: CartItem[];
    deliveryAddress: string;
    paymentMethod: PaymentMethod;
    notes?: string;
  }
): { db: DeliveryDB; order?: Order; error?: string } {
  if (!actor || actor.role !== 'CUSTOMER') {
    return { db, error: 'Sign in with a customer account to place an order.' };
  }

  const restaurant = db.restaurants.find((r) => r.id === params.restaurantId);
  if (!restaurant) {
    return { db, error: 'Selected restaurant could not be found.' };
  }
  if (!restaurant.isOpen) {
    return { db, error: `${restaurant.name} is currently closed for orders.` };
  }

  if (params.cartItems.length === 0) {
    return { db, error: 'Your cart is empty. Add at least one dish.' };
  }

  const address = params.deliveryAddress.trim();
  if (address.length < 8) {
    return { db, error: 'Enter a valid delivery address (at least 8 characters).' };
  }

  const orderItems = params.cartItems.map((c) => {
    const liveDish = db.menuItems.find((m) => m.id === c.menuItemId);
    return {
      menuItemId: c.menuItemId,
      name: liveDish ? liveDish.name : c.name,
      price: liveDish ? liveDish.price : c.price,
      qty: Math.max(1, Math.round(c.qty)),
      isVeg: liveDish ? liveDish.isVeg : c.isVeg,
    };
  });

  const subtotal = orderItems.reduce((sum, item) => sum + item.price * item.qty, 0);
  if (subtotal < restaurant.minOrder) {
    return {
      db,
      error: `Minimum order for ${restaurant.name} is ${formatInr(restaurant.minOrder)}.`,
    };
  }

  const deliveryFee = restaurant.deliveryFee;
  const tax = Math.round(subtotal * 0.05);
  const total = subtotal + deliveryFee + tax;

  const order: Order = {
    id: randomId('ORD'),
    customerId: actor.id,
    customerName: actor.name,
    customerPhone: actor.phone,
    deliveryAddress: address,
    restaurantId: restaurant.id,
    restaurantName: restaurant.name,
    items: orderItems,
    subtotal,
    deliveryFee,
    tax,
    total,
    paymentMethod: params.paymentMethod,
    status: 'Placed',
    notes: params.notes?.trim() || undefined,
    placedAt: new Date().toISOString(),
  };

  let nextDb: DeliveryDB = {
    ...db,
    orders: [order, ...db.orders],
  };
  nextDb = appendAudit(
    nextDb,
    'ORDER_PLACED',
    `Placed ${order.id} at ${restaurant.name} (${formatInr(total)}).`,
    actor.role,
    actor.name
  );

  return { db: nextDb, order };
}

export function updateOrderStatus(
  db: DeliveryDB,
  actor: SessionUser | null,
  orderId: string,
  status: OrderStatus
): { db: DeliveryDB; order?: Order; error?: string } {
  if (!actor) return { db, error: 'Unauthorized.' };

  const existing = db.orders.find((o) => o.id === orderId);
  if (!existing) return { db, error: 'Order not found.' };

  if (actor.role === 'CUSTOMER') {
    if (existing.customerId !== actor.id || status !== 'Cancelled' || existing.status !== 'Placed') {
      return { db, error: 'Customers can only cancel orders before preparation starts.' };
    }
  } else if (actor.role === 'OWNER') {
    if (actor.restaurantId !== existing.restaurantId) {
      return { db, error: 'You can only update orders for your own restaurant.' };
    }
  }

  const updated: Order = { ...existing, status };
  let nextDb: DeliveryDB = {
    ...db,
    orders: db.orders.map((o) => (o.id === orderId ? updated : o)),
  };
  nextDb = appendAudit(
    nextDb,
    'ORDER_STATUS',
    `Updated ${orderId} to "${status}".`,
    actor.role,
    actor.name
  );

  return { db: nextDb, order: updated };
}

export function toggleUserStatus(
  db: DeliveryDB,
  actor: SessionUser | null,
  userId: string
): { db: DeliveryDB; user?: User; error?: string } {
  if (!actor || actor.role !== 'ADMIN') {
    return { db, error: 'Only admins can modify user access.' };
  }
  const existing = db.users.find((u) => u.id === userId);
  if (!existing) return { db, error: 'User not found.' };
  if (existing.id === actor.id) {
    return { db, error: 'You cannot suspend your own active admin account.' };
  }

  const updated: User = { ...existing, active: !existing.active };
  let nextDb: DeliveryDB = {
    ...db,
    users: db.users.map((u) => (u.id === userId ? updated : u)),
  };
  nextDb = appendAudit(
    nextDb,
    'USER_ACCESS',
    `${updated.active ? 'Activated' : 'Suspended'} ${updated.name} (${updated.role}).`,
    actor.role,
    actor.name
  );
  return { db: nextDb, user: updated };
}

const ALLERGEN_SYNONYMS: Record<string, string[]> = {
  dairy: ['dairy', 'milk', 'butter', 'cheese', 'paneer', 'cream', 'curd', 'yogurt', 'raita', 'burrata', 'mozzarella', 'parmesan', 'mascarpone'],
  gluten: ['gluten', 'wheat', 'naan', 'sourdough', 'pasta', 'tagliatelle', 'noodles', 'dumpling', 'gyoza', 'biscuit', 'savoiardi'],
  'tree nuts': ['tree nuts', 'almond', 'cashew', 'walnut', 'pistachio', 'hazelnut', 'pecan'],
  peanuts: ['peanut', 'peanuts', 'groundnut'],
  eggs: ['egg', 'eggs', 'ajitama', 'mayo', 'mayonnaise'],
  soy: ['soy', 'tofu', 'edamame', 'miso', 'shoyu', 'tamari'],
  sesame: ['sesame', 'tahini'],
  shellfish: ['shellfish', 'shrimp', 'prawn', 'crab', 'lobster'],
  mustard: ['mustard', 'kasundi'],
  'garlic & onion': ['garlic & onion', 'garlic', 'onion', 'shallot', 'scallion', 'burani'],
};

export function evaluateDishForCustomer(
  dish: MenuItem,
  profile?: CustomerHealthProfile | null
): DishCompatibility {
  if (!profile) {
    return {
      isSafe: true,
      matchesPreferences: true,
      isRecommended: true,
      allergyConflicts: [],
      dietaryConflicts: [],
      healthConflicts: [],
    };
  }

  const dishAllergens = (dish.allergens ?? []).map((a) => a.toLowerCase());
  const dishDietary = (dish.dietaryTags ?? []).map((t) => t.toLowerCase());
  const dishHealth = (dish.healthTags ?? []).map((t) => t.toLowerCase());
  const searchableText = [
    dish.name,
    dish.description,
    dish.category,
    ...(dish.ingredients ?? []),
    ...(dish.allergens ?? []),
  ]
    .join(' ')
    .toLowerCase();

  const allergyConflicts: string[] = [];
  for (const rawAllergy of profile.allergies) {
    const allergy = rawAllergy.trim();
    if (!allergy) continue;
    const key = allergy.toLowerCase();
    const synonyms = ALLERGEN_SYNONYMS[key] || [key];

    const directAllergenHit = dishAllergens.some(
      (a) => a === key || synonyms.some((syn) => a.includes(syn))
    );
    const textHit = synonyms.some((syn) => {
      const escaped = syn.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
      return new RegExp(`\\b${escaped}s?\\b`, 'i').test(searchableText);
    });

    if (directAllergenHit || textHit) {
      allergyConflicts.push(allergy);
    }
  }

  const dietaryConflicts: string[] = [];
  for (const pref of profile.dietaryPreferences) {
    const p = pref.toLowerCase();
    if (p === 'vegetarian') {
      if (!dish.isVeg) dietaryConflicts.push('Not Vegetarian');
    } else if (p === 'vegan') {
      const hasAnimalAllergen =
        dishAllergens.includes('dairy') || dishAllergens.includes('eggs');
      if (!dish.isVeg || hasAnimalAllergen || (!dishDietary.includes('vegan') && /honey|butter|cheese|paneer|egg|milk|curd/.test(searchableText))) {
        dietaryConflicts.push('Not Vegan');
      }
    } else if (p === 'eggetarian') {
      if (!dish.isVeg) dietaryConflicts.push('Contains meat/poultry');
    } else if (p === 'pescatarian') {
      const hasLandMeat =
        !dish.isVeg && !/fish|prawn|shrimp|salmon|tuna|crab|seafood/.test(searchableText);
      if (hasLandMeat) dietaryConflicts.push('Contains meat/poultry');
    } else if (p === 'jain') {
      const hasRootOrAllium =
        dishAllergens.includes('garlic & onion') ||
        /\b(garlic|onion|potato|sweet potato|carrot|radish)\b/i.test(searchableText);
      if (!dish.isVeg || (hasRootOrAllium && !dishDietary.includes('jain'))) {
        dietaryConflicts.push('Not Jain-compatible');
      }
    } else if (p === 'high-protein') {
      if (!dishDietary.includes('high-protein')) {
        dietaryConflicts.push('Not tagged High-Protein');
      }
    } else if (p === 'low-carb') {
      if (!dishDietary.includes('low-carb')) {
        dietaryConflicts.push('Higher-carb dish');
      }
    }
  }

  const healthConflicts: string[] = [];
  for (const restriction of profile.healthRestrictions) {
    const r = restriction.toLowerCase();
    if (r === 'gluten-free') {
      if (dishAllergens.includes('gluten') && !dishHealth.includes('gluten-free')) {
        healthConflicts.push('Contains Gluten');
      } else if (!dishHealth.includes('gluten-free') && dishAllergens.includes('gluten')) {
        healthConflicts.push('Contains Gluten');
      }
    } else if (r === 'lactose-free') {
      if (dishAllergens.includes('dairy')) {
        healthConflicts.push('Contains Dairy/Lactose');
      }
    } else if (r === 'mild-spice-only') {
      if (dish.spiceLevel === 'Medium' || dish.spiceLevel === 'Hot') {
        healthConflicts.push(`Spice level is ${dish.spiceLevel}`);
      }
    } else if (r === 'low-sodium') {
      if (!dishHealth.includes('low-sodium')) {
        healthConflicts.push('Not Low-Sodium');
      }
    } else if (r === 'diabetic-friendly') {
      if (!dishHealth.includes('diabetic-friendly')) {
        healthConflicts.push('Not Diabetic-Friendly');
      }
    } else if (r === 'heart-healthy') {
      if (!dishHealth.includes('heart-healthy')) {
        healthConflicts.push('Not Heart-Healthy tagged');
      }
    } else if (r === 'low-calorie') {
      const tooHighCal = dish.calories !== undefined && dish.calories > 350;
      if (!dishHealth.includes('low-calorie') && (tooHighCal || dish.calories === undefined)) {
        healthConflicts.push(
          dish.calories ? `${dish.calories} kcal (>350 kcal)` : 'Not Low-Calorie tagged'
        );
      }
    }
  }

  const isSafe = allergyConflicts.length === 0 && healthConflicts.length === 0;
  const matchesPreferences = dietaryConflicts.length === 0;
  return {
    isSafe,
    matchesPreferences,
    isRecommended: isSafe && matchesPreferences,
    allergyConflicts,
    dietaryConflicts,
    healthConflicts,
  };
}

export function updateCustomerProfile(
  db: DeliveryDB,
  actor: SessionUser | null,
  input: CustomerProfileUpdateInput
): { db: DeliveryDB; user?: SessionUser; error?: string } {
  if (!actor || actor.role !== 'CUSTOMER') {
    return { db, error: 'Sign in as a customer to update your dietary profile.' };
  }

  const existing = db.users.find((u) => u.id === actor.id);
  if (!existing) {
    return { db, error: 'Customer account not found.' };
  }

  const phoneErr = validatePhone(input.phone);
  if (phoneErr) {
    return { db, error: phoneErr };
  }

  const trimmedAddress = input.address.trim();
  if (trimmedAddress.length < 8) {
    return { db, error: 'Enter a complete delivery address (at least 8 characters).' };
  }

  const uniqueNormalized = (arr: string[]) => {
    const seen = new Set<string>();
    const out: string[] = [];
    for (const raw of arr) {
      const clean = raw.trim();
      if (!clean) continue;
      const key = clean.toLowerCase();
      if (!seen.has(key)) {
        seen.add(key);
        out.push(clean);
      }
    }
    return out;
  };

  const nextProfile: CustomerHealthProfile = {
    allergies: uniqueNormalized(input.healthProfile.allergies).slice(0, 20),
    dietaryPreferences: uniqueNormalized(input.healthProfile.dietaryPreferences).slice(0, 10),
    healthRestrictions: uniqueNormalized(input.healthProfile.healthRestrictions).slice(0, 10),
    healthNotes: input.healthProfile.healthNotes?.trim().slice(0, 300) || '',
    updatedAt: new Date().toISOString(),
  };

  const updatedUser: User = {
    ...existing,
    phone: input.phone.trim(),
    address: trimmedAddress,
    healthProfile: nextProfile,
  };

  let nextDb: DeliveryDB = {
    ...db,
    users: db.users.map((u) => (u.id === existing.id ? updatedUser : u)),
  };

  const summaryParts = [
    `${nextProfile.allergies.length} allerg${nextProfile.allergies.length === 1 ? 'y' : 'ies'}`,
    `${nextProfile.dietaryPreferences.length} dietary pref(s)`,
    `${nextProfile.healthRestrictions.length} health restriction(s)`,
  ];

  nextDb = appendAudit(
    nextDb,
    'PROFILE_UPDATED',
    `Updated health & allergy profile (${summaryParts.join(', ')}).`,
    actor.role,
    actor.name
  );

  return { db: nextDb, user: toSessionUser(updatedUser) };
}



//   const subtotal = orderItems.reduce((sum, item) => sum + item.price * item.qty, 0);
//   if (subtotal < restaurant.minOrder) {
//     return {
//       db,
//       error: `Minimum order for ${restaurant.name} is ${formatInr(restaurant.minOrder)}.`,
//     };
//   }

//   const deliveryFee = restaurant.deliveryFee;
//   const tax = Math.round(subtotal * 0.05);
//   const total = subtotal + deliveryFee + tax;

//   const order: Order = {
//     id: randomId('ORD'),
//     customerId: actor.id,
//     customerName: actor.name,
//     customerPhone: actor.phone,
//     deliveryAddress: address,
//     restaurantId: restaurant.id,
//     restaurantName: restaurant.name,
//     items: orderItems,
//     subtotal,
//     deliveryFee,
//     tax,
//     total,
//     paymentMethod: params.paymentMethod,
//     status: 'Placed',
//     notes: params.notes?.trim() || undefined,
//     placedAt: new Date().toISOString(),
//   };

//   let nextDb: DeliveryDB = {
//     ...db,
//     orders: [order, ...db.orders],
//   };
//   nextDb = appendAudit(
//     nextDb,
//     'ORDER_PLACED',
//     `Placed ${order.id} at ${restaurant.name} (${formatInr(total)}).`,
//     actor.role,
//     actor.name
//   );

//   return { db: nextDb, order };
// }

// export function updateOrderStatus(
//   db: DeliveryDB,
//   actor: SessionUser | null,
//   orderId: string,
//   status: OrderStatus
// ): { db: DeliveryDB; order?: Order; error?: string } {
//   if (!actor) return { db, error: 'Unauthorized.' };

//   const existing = db.orders.find((o) => o.id === orderId);
//   if (!existing) return { db, error: 'Order not found.' };

//   if (actor.role === 'CUSTOMER') {
//     if (existing.customerId !== actor.id || status !== 'Cancelled' || existing.status !== 'Placed') {
//       return { db, error: 'Customers can only cancel orders before preparation starts.' };
//     }
//   } else if (actor.role === 'OWNER') {
//     if (actor.restaurantId !== existing.restaurantId) {
//       return { db, error: 'You can only update orders for your own restaurant.' };
//     }
//   }

//   const updated: Order = { ...existing, status };
//   let nextDb: DeliveryDB = {
//     ...db,
//     orders: db.orders.map((o) => (o.id === orderId ? updated : o)),
//   };
//   nextDb = appendAudit(
//     nextDb,
//     'ORDER_STATUS',
//     `Updated ${orderId} to "${status}".`,
//     actor.role,
//     actor.name
//   );

//   return { db: nextDb, order: updated };
// }

// export function toggleUserStatus(
//   db: DeliveryDB,
//   actor: SessionUser | null,
//   userId: string
// ): { db: DeliveryDB; user?: User; error?: string } {
//   if (!actor || actor.role !== 'ADMIN') {
//     return { db, error: 'Only admins can modify user access.' };
//   }
//   const existing = db.users.find((u) => u.id === userId);
//   if (!existing) return { db, error: 'User not found.' };
//   if (existing.id === actor.id) {
//     return { db, error: 'You cannot suspend your own active admin account.' };
//   }

//   const updated: User = { ...existing, active: !existing.active };
//   let nextDb: DeliveryDB = {
//     ...db,
//     users: db.users.map((u) => (u.id === userId ? updated : u)),
//   };
//   nextDb = appendAudit(
//     nextDb,
//     'USER_ACCESS',
//     `${updated.active ? 'Activated' : 'Suspended'} ${updated.name} (${updated.role}).`,
//     actor.role,
//     actor.name
//   );
//   return { db: nextDb, user: updated };
// }
