import test from 'node:test';
import assert from 'node:assert/strict';
import {
  addMenuItem,
  authenticateUser,
  hashPassword,
  placeOrder,
  reconcileSeededDemoUsers,
  registerCustomerSelf,
  registerOwnerSelf,
  seedDatabase,
  toggleUserStatus,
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
