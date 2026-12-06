// export type Role = 'CUSTOMER' | 'OWNER' | 'ADMIN';

// export type OrderStatus =
//   | 'Placed'
//   | 'Preparing'
//   | 'Out for Delivery'
//   | 'Delivered'
//   | 'Cancelled';

// export type PaymentMethod = 'UPI' | 'Card' | 'Cash on Delivery';

// export type SpiceLevel = 'None' | 'Mild' | 'Medium' | 'Hot';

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
export type Role = 'CUSTOMER' | 'OWNER' | 'ADMIN';

export type OrderStatus =
  | 'Placed'
  | 'Preparing'
  | 'Out for Delivery'
  | 'Delivered'
  | 'Cancelled';

export type PaymentMethod = 'UPI' | 'Card' | 'Cash on Delivery';

export type SpiceLevel = 'None' | 'Mild' | 'Medium' | 'Hot';

export interface CustomerHealthProfile {
  allergies: string[];
  dietaryPreferences: string[];
  healthRestrictions: string[];
  healthNotes?: string;
  updatedAt?: string;
}

export interface DishCompatibility {
  isSafe: boolean;
  matchesPreferences: boolean;
  isRecommended: boolean;
  allergyConflicts: string[];
  dietaryConflicts: string[];
  healthConflicts: string[];
}

export interface User {
  id: string;
  user: string;
  pw: string;
  role: Role;
  name: string;
  email: string;
  phone: string;
  address?: string;
  active: boolean;
  restaurantId?: string;
  healthProfile?: CustomerHealthProfile;
  lastLoginAt?: string;
  loginCount: number;
}

export type SessionUser = Omit<User, 'pw'>;

export interface Restaurant {
  id: string;
  ownerId: string;
  name: string;
  cuisine: string;
  city: string;
  area: string;
  deliveryTimeMins: number;
  rating: number;
  minOrder: number;
  deliveryFee: number;
  isOpen: boolean;
  bannerUrl: string;
  description: string;
}

export interface MenuItem {
  id: string;
  restaurantId: string;
  name: string;
  category: string;
  description: string;
  price: number;
  isVeg: boolean;
  isAvailable: boolean;
  prepTimeMins: number;
  spiceLevel: SpiceLevel;
  imageUrl?: string;
  allergens?: string[];
  dietaryTags?: string[];
  healthTags?: string[];
  ingredients?: string[];
  calories?: number;
}

export interface CartItem {
  menuItemId: string;
  restaurantId: string;
  name: string;
  price: number;
  qty: number;
  isVeg: boolean;
}

export interface OrderItem {
  menuItemId: string;
  name: string;
  price: number;
  qty: number;
  isVeg: boolean;
}

export interface Order {
  id: string;
  customerId: string;
  customerName: string;
  customerPhone: string;
  deliveryAddress: string;
  restaurantId: string;
  restaurantName: string;
  items: OrderItem[];
  subtotal: number;
  deliveryFee: number;
  tax: number;
  total: number;
  paymentMethod: PaymentMethod;
  status: OrderStatus;
  notes?: string;
  placedAt: string;
}

export interface AuditLogEntry {
  id: string;
  ts: string;
  role: Role | 'SYSTEM' | 'ANON';
  who: string;
  act: string;
  det: string;
}

export interface DeliveryDB {
  users: User[];
  restaurants: Restaurant[];
  menuItems: MenuItem[];
  orders: Order[];
  log: AuditLogEntry[];
}

export interface CustomerRegistrationInput {
  name: string;
  email: string;
  phone: string;
  address: string;
  password: string;
  confirmPassword?: string;
  consent?: boolean;
}

export interface OwnerRegistrationInput {
  name: string;
  email: string;
  phone: string;
  restaurantName: string;
  cuisine: string;
  area: string;
  deliveryTimeMins: number | string;
  minOrder: number | string;
  description: string;
  password: string;
  confirmPassword?: string;
  consent?: boolean;
}

export interface NewMenuItemInput {
  restaurantId: string;
  name: string;
  category: string;
  description: string;
  price: number | string;
  isVeg: boolean;
  prepTimeMins: number | string;
  spiceLevel: SpiceLevel;
  imageUrl?: string;
  allergens?: string[];
  dietaryTags?: string[];
  healthTags?: string[];
  calories?: number | string;
}

export interface CustomerProfileUpdateInput {
  phone: string;
  address: string;
  healthProfile: CustomerHealthProfile;
}

export type ValidationErrors = Partial<
  Record<
    | keyof CustomerRegistrationInput
    | keyof OwnerRegistrationInput
    | keyof NewMenuItemInput
    | 'form',
    string
  >
>;

export interface RegistrationResult {
  ok: boolean;
  user?: SessionUser;
  restaurant?: Restaurant;
  errors?: ValidationErrors;
  errorMessage?: string;
}

export interface SupabaseLoginEvent {
  id: number;
  email: string | null;
  role: string | null;
  user_agent: string | null;
  logged_in_at: string;
}
