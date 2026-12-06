// // export type Role = 'CUSTOMER' | 'OWNER' | 'ADMIN';

// // export type OrderStatus =
// //   | 'Placed'
// //   | 'Preparing'
// //   | 'Out for Delivery'
// //   | 'Delivered'
// //   | 'Cancelled';

// // export type PaymentMethod = 'UPI' | 'Card' | 'Cash on Delivery';

// // export type SpiceLevel = 'None' | 'Mild' | 'Medium' | 'Hot';

// // export interface User {
// //   id: string;
// //   user: string;
// //   pw: string;
// //   role: Role;
// //   name: string;
// //   email: string;
// //   phone: string;
// //   address?: string;
// //   active: boolean;
// //   restaurantId?: string;
// //   lastLoginAt?: string;
// //   loginCount: number;
// // }

// // export type SessionUser = Omit<User, 'pw'>;

// // export interface Restaurant {
// //   id: string;
// //   ownerId: string;
// //   name: string;
// //   cuisine: string;
// //   city: string;
// //   area: string;
// //   deliveryTimeMins: number;
// //   rating: number;
// //   minOrder: number;
// //   deliveryFee: number;
// //   isOpen: boolean;
// //   bannerUrl: string;
// //   description: string;
// // }

// // export interface MenuItem {
// //   id: string;
// //   restaurantId: string;
// //   name: string;
// //   category: string;
// //   description: string;
// //   price: number;
// //   isVeg: boolean;
// //   isAvailable: boolean;
// //   prepTimeMins: number;
// //   spiceLevel: SpiceLevel;
// //   imageUrl?: string;
// // }

// // export interface CartItem {
// //   menuItemId: string;
// //   restaurantId: string;
// //   name: string;
// //   price: number;
// //   qty: number;
// //   isVeg: boolean;
// // }

// // export interface OrderItem {
// //   menuItemId: string;
// //   name: string;
// //   price: number;
// //   qty: number;
// //   isVeg: boolean;
// // }

// // export interface Order {
// //   id: string;
// //   customerId: string;
// //   customerName: string;
// //   customerPhone: string;
// //   deliveryAddress: string;
// //   restaurantId: string;
// //   restaurantName: string;
// //   items: OrderItem[];
// //   subtotal: number;
// //   deliveryFee: number;
// //   tax: number;
// //   total: number;
// //   paymentMethod: PaymentMethod;
// //   status: OrderStatus;
// //   notes?: string;
// //   placedAt: string;
// // }

// // export interface AuditLogEntry {
// //   id: string;
// //   ts: string;
// //   role: Role | 'SYSTEM' | 'ANON';
// //   who: string;
// //   act: string;
// //   det: string;
// // }

// // export interface DeliveryDB {
// //   users: User[];
// //   restaurants: Restaurant[];
// //   menuItems: MenuItem[];
// //   orders: Order[];
// //   log: AuditLogEntry[];
// // }

// // export interface CustomerRegistrationInput {
// //   name: string;
// //   email: string;
// //   phone: string;
// //   address: string;
// //   password: string;
// //   confirmPassword?: string;
// //   consent?: boolean;
// // }

// // export interface OwnerRegistrationInput {
// //   name: string;
// //   email: string;
// //   phone: string;
// //   restaurantName: string;
// //   cuisine: string;
// //   area: string;
// //   deliveryTimeMins: number | string;
// //   minOrder: number | string;
// //   description: string;
// //   password: string;
// //   confirmPassword?: string;
// //   consent?: boolean;
// // }

// // export interface NewMenuItemInput {
// //   restaurantId: string;
// //   name: string;
// //   category: string;
// //   description: string;
// //   price: number | string;
// //   isVeg: boolean;
// //   prepTimeMins: number | string;
// //   spiceLevel: SpiceLevel;
// //   imageUrl?: string;
// // }

// // export type ValidationErrors = Partial<
// //   Record<
// //     | keyof CustomerRegistrationInput
// //     | keyof OwnerRegistrationInput
// //     | keyof NewMenuItemInput
// //     | 'form',
// //     string
// //   >
// // >;

// // export interface RegistrationResult {
// //   ok: boolean;
// //   user?: SessionUser;
// //   restaurant?: Restaurant;
// //   errors?: ValidationErrors;
// //   errorMessage?: string;
// // }

// // export interface SupabaseLoginEvent {
// //   id: number;
// //   email: string | null;
// //   role: string | null;
// //   user_agent: string | null;
// //   logged_in_at: string;
// // }
// export type Role = 'CUSTOMER' | 'OWNER' | 'ADMIN';

// export type OrderStatus =
//   | 'Placed'
//   | 'Preparing'
//   | 'Out for Delivery'
//   | 'Delivered'
//   | 'Cancelled';

// export type PaymentMethod = 'UPI' | 'Card' | 'Cash on Delivery';

// export type SpiceLevel = 'None' | 'Mild' | 'Medium' | 'Hot';

// export interface CustomerHealthProfile {
//   allergies: string[];
//   dietaryPreferences: string[];
//   healthRestrictions: string[];
//   healthNotes?: string;
//   updatedAt?: string;
// }

// export interface DishCompatibility {
//   isSafe: boolean;
//   matchesPreferences: boolean;
//   isRecommended: boolean;
//   allergyConflicts: string[];
//   dietaryConflicts: string[];
//   healthConflicts: string[];
// }

// export interface User {
//   id: string;
//   user: string;
//   pw: string;
//   role: Role;
//   name: string;
//   email: string;
//   phone: string;
//   address?: string;
//   active: boolean;
//   restaurantId?: string;
//   healthProfile?: CustomerHealthProfile;
//   lastLoginAt?: string;
//   loginCount: number;
// }

// export type SessionUser = Omit<User, 'pw'>;

// export interface Restaurant {
//   id: string;
//   ownerId: string;
//   name: string;
//   cuisine: string;
//   city: string;
//   area: string;
//   deliveryTimeMins: number;
//   rating: number;
//   minOrder: number;
//   deliveryFee: number;
//   isOpen: boolean;
//   bannerUrl: string;
//   description: string;
// }

// export interface MenuItem {
//   id: string;
//   restaurantId: string;
//   name: string;
//   category: string;
//   description: string;
//   price: number;
//   isVeg: boolean;
//   isAvailable: boolean;
//   prepTimeMins: number;
//   spiceLevel: SpiceLevel;
//   imageUrl?: string;
//   allergens?: string[];
//   dietaryTags?: string[];
//   healthTags?: string[];
//   ingredients?: string[];
//   calories?: number;
// }

// export interface CartItem {
//   menuItemId: string;
//   restaurantId: string;
//   name: string;
//   price: number;
//   qty: number;
//   isVeg: boolean;
// }

// export interface OrderItem {
//   menuItemId: string;
//   name: string;
//   price: number;
//   qty: number;
//   isVeg: boolean;
// }

// export interface Order {
//   id: string;
//   customerId: string;
//   customerName: string;
//   customerPhone: string;
//   deliveryAddress: string;
//   restaurantId: string;
//   restaurantName: string;
//   items: OrderItem[];
//   subtotal: number;
//   deliveryFee: number;
//   tax: number;
//   total: number;
//   paymentMethod: PaymentMethod;
//   status: OrderStatus;
//   notes?: string;
//   placedAt: string;
// }

// export interface AuditLogEntry {
//   id: string;
//   ts: string;
//   role: Role | 'SYSTEM' | 'ANON';
//   who: string;
//   act: string;
//   det: string;
// }

// export interface DeliveryDB {
//   users: User[];
//   restaurants: Restaurant[];
//   menuItems: MenuItem[];
//   orders: Order[];
//   log: AuditLogEntry[];
// }

// export interface CustomerRegistrationInput {
//   name: string;
//   email: string;
//   phone: string;
//   address: string;
//   password: string;
//   confirmPassword?: string;
//   consent?: boolean;
// }

// export interface OwnerRegistrationInput {
//   name: string;
//   email: string;
//   phone: string;
//   restaurantName: string;
//   cuisine: string;
//   area: string;
//   deliveryTimeMins: number | string;
//   minOrder: number | string;
//   description: string;
//   password: string;
//   confirmPassword?: string;
//   consent?: boolean;
// }

// export interface NewMenuItemInput {
//   restaurantId: string;
//   name: string;
//   category: string;
//   description: string;
//   price: number | string;
//   isVeg: boolean;
//   prepTimeMins: number | string;
//   spiceLevel: SpiceLevel;
//   imageUrl?: string;
//   allergens?: string[];
//   dietaryTags?: string[];
//   healthTags?: string[];
//   calories?: number | string;
// }

// export interface CustomerProfileUpdateInput {
//   phone: string;
//   address: string;
//   healthProfile: CustomerHealthProfile;
// }

// export type ValidationErrors = Partial<
//   Record<
//     | keyof CustomerRegistrationInput
//     | keyof OwnerRegistrationInput
//     | keyof NewMenuItemInput
//     | 'form',
//     string
//   >
// >;

// export interface RegistrationResult {
//   ok: boolean;
//   user?: SessionUser;
//   restaurant?: Restaurant;
//   errors?: ValidationErrors;
//   errorMessage?: string;
// }

// export interface SupabaseLoginEvent {
//   id: number;
//   email: string | null;
//   role: string | null;
//   user_agent: string | null;
//   logged_in_at: string;
// }


import test from 'node:test';
import assert from 'node:assert/strict';
import {
  addMenuItem,
  authenticateUser,
  evaluateDishForCustomer,
  hashPassword,
  placeOrder,
  reconcileSeededDemoUsers,
  registerCustomerSelf,
  registerOwnerSelf,
  seedDatabase,
  toggleUserStatus,
  updateCustomerProfile,
  updateOrderStatus,
} from '../src/lib/deliveryStore.ts';

test('Customer registration, login, and order placement flow', () => {
  let db = seedDatabase();

  const reg = registerCustomerSelf(db, {
    name: 'Ananya Rao',
    email: 'ananya.rao@example.com',
    phone: '+91 99001 11223',
    address: '15, Church Street, Shanthala Nagar, Bengaluru 560001',
    password: 'Password@123',
    confirmPassword: 'Password@123',
    consent: true,
  });

  assert.equal(reg.result.ok, true);
  assert.ok(reg.result.user);
  db = reg.db;

  const auth = authenticateUser(
    db,
    'ananya.rao@example.com',
    'Password@123',
    'CUSTOMER'
  );
  assert.ok(auth.user);
  db = auth.db;

  const orderRes = placeOrder(db, auth.user, {
    restaurantId: 'REST-101',
    cartItems: [
      {
        menuItemId: 'ITEM-1001',
        restaurantId: 'REST-101',
        name: 'Old Delhi Butter Chicken',
        price: 385,
        qty: 1,
        isVeg: false,
      },
    ],
    deliveryAddress: '15, Church Street, Shanthala Nagar, Bengaluru 560001',
    paymentMethod: 'UPI',
  });

  assert.ok(orderRes.order);
  assert.equal(orderRes.order.status, 'Placed');
  assert.equal(orderRes.order.subtotal, 385);
});

test('Restaurant owner registration, adding food listing, and order progression', () => {
  let db = seedDatabase();

  const ownerReg = registerOwnerSelf(db, {
    name: 'Vikram Shetty',
    email: 'vikram@coastalcurry.in',
    phone: '+91 99002 33445',
    restaurantName: 'Coastal Curry House',
    cuisine: 'Mangalorean',
    area: 'Jayanagar',
    deliveryTimeMins: 30,
    minOrder: 150,
    description: 'Authentic ghee roast and neer dosa.',
    password: 'OwnerPassword@1',
    confirmPassword: 'OwnerPassword@1',
    consent: true,
  });

  assert.equal(ownerReg.result.ok, true);
  assert.ok(ownerReg.result.user);
  assert.ok(ownerReg.result.restaurant);
  db = ownerReg.db;

  const itemRes = addMenuItem(db, ownerReg.result.user, {
    restaurantId: ownerReg.result.restaurant.id,
    name: 'Kori Rotti & Chicken Ghee Roast',
    category: 'Mains',
    description: 'Crisp rice wafers served with fiery Kundapur ghee roast.',
    price: 420,
    isVeg: false,
    prepTimeMins: 18,
    spiceLevel: 'Hot',
  });

  assert.ok(itemRes.item);
  assert.equal(itemRes.item.price, 420);
  db = itemRes.db;

  const custAuth = authenticateUser(
    db,
    'rohan.mehta@gmail.com',
    'Crave@2026',
    'CUSTOMER'
  );
  assert.ok(custAuth.user);

  const placed = placeOrder(db, custAuth.user, {
    restaurantId: ownerReg.result.restaurant.id,
    cartItems: [
      {
        menuItemId: itemRes.item.id,
        restaurantId: ownerReg.result.restaurant.id,
        name: itemRes.item.name,
        price: itemRes.item.price,
        qty: 1,
        isVeg: false,
      },
    ],
    deliveryAddress: '42, 12th Main Rd, Indiranagar, Bengaluru',
    paymentMethod: 'Card',
  });

  assert.ok(placed.order);
  db = placed.db;

  const prep = updateOrderStatus(
    db,
    ownerReg.result.user,
    placed.order.id,
    'Preparing'
  );
  assert.equal(prep.order?.status, 'Preparing');
});

test('Admin login and user access control', () => {
  let db = seedDatabase();

  const adminAuth = authenticateUser(db, 'POOJITHA', 'poojitha123', 'ADMIN');
  assert.ok(adminAuth.user);
  assert.equal(adminAuth.user.role, 'ADMIN');
  assert.equal(adminAuth.user.name, 'POOJITHA');
  db = adminAuth.db;

  const suspended = toggleUserStatus(db, adminAuth.user, 'U-C2');
  assert.equal(suspended.user?.active, false);
  db = suspended.db;

  const blockedLogin = authenticateUser(
    db,
    'priya.nair@gmail.com',
    'Crave@2026',
    'CUSTOMER'
  );
  assert.ok(blockedLogin.error);
});

test('Stale demo credentials reconcile cleanly while preserving custom accounts and suspensions', () => {
  const seeded = seedDatabase();
  const staleUsers = [
    {
      ...seeded.users.find((u) => u.id === 'U-ADM')!,
      user: 'admin',
      pw: hashPassword('old-admin-pw'),
      name: 'Old Admin',
    },
    {
      ...seeded.users.find((u) => u.id === 'U-C1')!,
      user: 'old.customer@example.com',
      pw: hashPassword('old-cust-pw'),
      active: false,
    },
    {
      id: 'U-C-9999',
      user: 'custom@example.com',
      pw: hashPassword('Custom@123'),
      role: 'CUSTOMER' as const,
      name: 'Custom User',
      email: 'custom@example.com',
      phone: '+91 90000 00000',
      active: true,
      loginCount: 1,
    },
  ];

  const { users, changed } = reconcileSeededDemoUsers(staleUsers, seeded.users);
  assert.equal(changed, true);

  const reconciledDb = { ...seeded, users };
  assert.ok(authenticateUser(reconciledDb, 'POOJITHA', 'poojitha123', 'ADMIN').user);
  assert.ok(
    authenticateUser(reconciledDb, 'kitchen.spice@cravelane.in', 'Kitchen@2026', 'OWNER')
      .user
  );
  assert.ok(authenticateUser(reconciledDb, 'custom@example.com', 'Custom@123', 'CUSTOMER').user);
  assert.ok(
    authenticateUser(reconciledDb, 'rohan.mehta@gmail.com', 'Crave@2026', 'CUSTOMER').error
  );
});

test('Customer dietary profile updates allergies, preferences, and health restrictions and filters dishes accurately', () => {
  let db = seedDatabase();
  const custAuth = authenticateUser(
    db,
    'rohan.mehta@gmail.com',
    'Crave@2026',
    'CUSTOMER'
  );
  assert.ok(custAuth.user);
  db = custAuth.db;

  const updated = updateCustomerProfile(db, custAuth.user, {
    phone: '+91 98801 44556',
    address: '42, 12th Main Rd, HAL 2nd Stage, Indiranagar, Bengaluru 560008',
    healthProfile: {
      allergies: ['Dairy', 'Mushroom'],
      dietaryPreferences: ['Vegan'],
      healthRestrictions: ['Gluten-Free', 'Low-Sodium', 'Diabetic-Friendly'],
      healthNotes: 'No cross-contamination with dairy or gluten.',
    },
  });

  assert.ok(updated.user);
  assert.equal(updated.user.healthProfile?.allergies.length, 2);
  assert.deepEqual(updated.user.healthProfile?.dietaryPreferences, ['Vegan']);
  assert.deepEqual(updated.user.healthProfile?.healthRestrictions, [
    'Gluten-Free',
    'Low-Sodium',
    'Diabetic-Friendly',
  ]);

  db = updated.db;
  const profile = updated.user.healthProfile!;

  // Avocado & Sesame Tofu Harvest Bowl is Vegan, Gluten-Free, Low-Sodium, Diabetic-Friendly, Dairy-Free
  const harvestBowl = db.menuItems.find((m) => m.id === 'ITEM-4001')!;
  const bowlCompat = evaluateDishForCustomer(harvestBowl, profile);
  assert.equal(bowlCompat.isRecommended, true);
  assert.equal(bowlCompat.isSafe, true);

  // Truffle Mushroom Tagliatelle contains Dairy, Gluten, Eggs, AND custom allergy Mushroom
  const mushroomPasta = db.menuItems.find((m) => m.id === 'ITEM-2003')!;
  const pastaCompat = evaluateDishForCustomer(mushroomPasta, profile);
  assert.equal(pastaCompat.isRecommended, false);
  assert.equal(pastaCompat.isSafe, false);
  assert.ok(pastaCompat.allergyConflicts.includes('Dairy'));
  assert.ok(pastaCompat.allergyConflicts.includes('Mushroom'));
  assert.ok(pastaCompat.healthConflicts.includes('Contains Gluten'));

  // Old Delhi Butter Chicken is Non-Veg and contains Dairy
  const butterChicken = db.menuItems.find((m) => m.id === 'ITEM-1001')!;
  const chickenCompat = evaluateDishForCustomer(butterChicken, profile);
  assert.equal(chickenCompat.isRecommended, false);
  assert.ok(chickenCompat.dietaryConflicts.includes('Not Vegan'));
  assert.ok(chickenCompat.allergyConflicts.includes('Dairy'));
});

