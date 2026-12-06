// import { Component, type ReactNode, useEffect, useState } from 'react';
// import {
//   CartItem,
//   CustomerRegistrationInput,
//   DeliveryDB,
//   NewMenuItemInput,
//   Order,
//   OrderStatus,
//   OwnerRegistrationInput,
//   PaymentMethod,
//   RegistrationResult,
//   Role,
//   SessionUser,
//   SupabaseLoginEvent,
// } from './types/delivery';
// import {
//   SESSION_KEY,
//   THEME_KEY,
//   addMenuItem,
//   appendAudit,
//   authenticateUser,
//   deleteMenuItem,
//   loadDatabase,
//   placeOrder,
//   registerCustomerSelf,
//   registerOwnerSelf,
//   saveDatabase,
//   seedDatabase,
//   toggleMenuItemAvailability,
//   toggleUserStatus,
//   updateOrderStatus,
//   updateRestaurantStatus,
// } from './lib/deliveryStore';
// import {
//   fetchSupabaseLoginEvents,
//   logInWithSupabase,
//   logOutWithSupabase,
//   signUpWithSupabase,
// } from './lib/supabaseClient';
// import {
//   deleteMenuItemFromSupabase,
//   loadDeliveryDBFromSupabase,
//   resetDeliveryDBInSupabase,
//   syncAuditEntryToSupabase,
//   syncMenuItemToSupabase,
//   syncOrderToSupabase,
//   syncRestaurantStatusToSupabase,
//   syncUserLoginToSupabase,
//   syncUserRegistrationToSupabase,
//   syncUserStatusToSupabase,
// } from './lib/supabaseStore';
// import { LandingPage } from './components/LandingPage';
// import { AuthModal } from './components/AuthModal';
// import { PortalShell } from './components/PortalShell';
// import { OrderReceiptModal } from './components/FoodModals';

// interface ToastItem {
//   id: number;
//   message: string;
//   isError: boolean;
// }

// interface ErrorBoundaryState {
//   hasError: boolean;
// }

// class PortalErrorBoundary extends Component<
//   { children: ReactNode },
//   ErrorBoundaryState
// > {
//   state: ErrorBoundaryState = { hasError: false };

//   static getDerivedStateFromError(): ErrorBoundaryState {
//     return { hasError: true };
//   }

//   render() {
//     if (this.state.hasError) {
//       return (
//         <div className="flex min-h-screen items-center justify-center bg-[#FAF8F4] p-6 text-[#18261B] dark:bg-[#0D1510] dark:text-[#F4F5EF]">
//           <div className="max-w-md rounded-2xl border border-[#E3DED3] bg-white p-6 text-center dark:border-[#263B2D] dark:bg-[#142119]">
//             <h1 className="font-display text-xl font-bold">
//               Unable to render portal view
//             </h1>
//             <p className="mt-2 text-sm text-[#4F6253] dark:text-[#A7B8AA]">
//               Local cached data may be out of sync with your database schema.
//             </p>
//             <button
//               type="button"
//               onClick={() => {
//                 localStorage.clear();
//                 sessionStorage.clear();
//                 window.location.reload();
//               }}
//               className="mt-4 rounded-xl bg-[#C2410C] px-4 py-2 text-sm font-semibold text-white hover:bg-[#9A3412] dark:bg-[#F97316] dark:text-[#0D1510] dark:hover:bg-[#FB923C]"
//             >
//               Reset cache &amp; reload
//             </button>
//           </div>
//         </div>
//       );
//     }
//     return this.props.children;
//   }
// }

// function AppInner() {
//   const [db, setDb] = useState<DeliveryDB>(() => loadDatabase());
//   const [me, setMe] = useState<SessionUser | null>(() => {
//     try {
//       const raw = sessionStorage.getItem(SESSION_KEY);
//       return raw ? (JSON.parse(raw) as SessionUser) : null;
//     } catch {
//       return null;
//     }
//   });
//   const [dark, setDark] = useState<boolean>(() => {
//     try {
//       const saved = localStorage.getItem(THEME_KEY);
//       if (saved === 'dark') return true;
//       if (saved === 'light') return false;
//       return window.matchMedia('(prefers-color-scheme: dark)').matches;
//     } catch {
//       return false;
//     }
//   });
//   const [tab, setTab] = useState('home');
//   const [authModal, setAuthModal] = useState<{
//     open: boolean;
//     role: Role;
//     mode: 'login' | 'register';
//   }>({ open: false, role: 'CUSTOMER', mode: 'login' });
//   const [activeOrderId, setActiveOrderId] = useState<string | null>(null);
//   const [supabaseEvents, setSupabaseEvents] = useState<SupabaseLoginEvent[]>([]);
//   const [toasts, setToasts] = useState<ToastItem[]>([]);

//   useEffect(() => {
//     const root = document.documentElement;
//     if (dark) {
//       root.classList.add('dark');
//       localStorage.setItem(THEME_KEY, 'dark');
//     } else {
//       root.classList.remove('dark');
//       localStorage.setItem(THEME_KEY, 'light');
//     }
//   }, [dark]);

//   useEffect(() => {
//     let active = true;
//     void loadDeliveryDBFromSupabase().then((remoteDb) => {
//       if (active && remoteDb) {
//         setDb(remoteDb);
//       }
//     });
//     return () => {
//       active = false;
//     };
//   }, []);

//   useEffect(() => {
//     if (me?.role === 'ADMIN') {
//       void fetchSupabaseLoginEvents().then(setSupabaseEvents);
//     }
//   }, [me?.role]);

//   const pushToast = (message: string, isError = false) => {
//     const id = Date.now() + Math.floor(Math.random() * 1000);
//     setToasts((prev) => [...prev, { id, message, isError }]);
//     setTimeout(() => {
//       setToasts((prev) => prev.filter((t) => t.id !== id));
//     }, 3400);
//   };

//   const updateDb = (next: DeliveryDB) => {
//     setDb(next);
//     saveDatabase(next);
//   };

//   const persistMe = (sessionUser: SessionUser | null) => {
//     setMe(sessionUser);
//     try {
//       if (sessionUser) {
//         sessionStorage.setItem(SESSION_KEY, JSON.stringify(sessionUser));
//       } else {
//         sessionStorage.removeItem(SESSION_KEY);
//       }
//     } catch {
//       // Ignore storage errors
//     }
//   };

//   const handleLogin = (
//     identifier: string,
//     password: string,
//     role: Role
//   ): string | null => {
//     const res = authenticateUser(db, identifier, password, role);
//     if (res.error || !res.user) {
//       return res.error || 'Authentication failed.';
//     }

//     updateDb(res.db);
//     void syncUserLoginToSupabase({
//       userId: res.user.id,
//       lastLoginAt: res.user.lastLoginAt || new Date().toISOString(),
//       loginCount: res.user.loginCount,
//       audit: res.db.log[0],
//     });
//     void logInWithSupabase(res.user.email, password);
//     persistMe(res.user);
//     setTab('home');
//     setAuthModal((prev) => ({ ...prev, open: false }));
//     pushToast(`Welcome, ${res.user.name}.`);
//     return null;
//   };

//   const handleLogout = () => {
//     if (me) {
//       const next = appendAudit(db, 'LOGOUT', 'Signed out.', me.role, me.name);
//       updateDb(next);
//       if (next.log[0]) {
//         void syncAuditEntryToSupabase(next.log[0]);
//       }
//     }
//     void logOutWithSupabase();
//     persistMe(null);
//     setTab('home');
//     pushToast('Signed out.');
//   };

//   const handleRegisterCustomer = (
//     input: CustomerRegistrationInput
//   ): RegistrationResult => {
//     const { db: nextDb, result } = registerCustomerSelf(db, input);
//     if (result.ok && result.user) {
//       updateDb(nextDb);
//       const createdUser = nextDb.users.find((u) => u.id === result.user?.id);
//       if (createdUser) {
//         void syncUserRegistrationToSupabase({
//           user: createdUser,
//           audit: nextDb.log[0],
//         });
//       }
//       if (input.password) {
//         void signUpWithSupabase({
//           email: result.user.email,
//           password: input.password,
//           fullName: result.user.name,
//           phone: result.user.phone,
//           role: 'customer',
//         });
//       }
//       pushToast(`Welcome to Savora, ${result.user.name}.`);
//     } else if (result.errorMessage) {
//       pushToast(result.errorMessage, true);
//     }
//     return result;
//   };

//   const handleRegisterOwner = (
//     input: OwnerRegistrationInput
//   ): RegistrationResult => {
//     const { db: nextDb, result } = registerOwnerSelf(db, input);
//     if (result.ok && result.user) {
//       updateDb(nextDb);
//       const createdUser = nextDb.users.find((u) => u.id === result.user?.id);
//       if (createdUser) {
//         void syncUserRegistrationToSupabase({
//           user: createdUser,
//           restaurant: result.restaurant,
//           audit: nextDb.log[0],
//         });
//       }
//       if (input.password) {
//         void signUpWithSupabase({
//           email: result.user.email,
//           password: input.password,
//           fullName: result.user.name,
//           phone: result.user.phone,
//           role: 'owner',
//         });
//       }
//       pushToast(
//         result.restaurant
//           ? `Registered ${result.restaurant.name}.`
//           : 'Restaurant owner account created.'
//       );
//     } else if (result.errorMessage) {
//       pushToast(result.errorMessage, true);
//     }
//     return result;
//   };

//   const handleQuickEnterPortal = (user: SessionUser) => {
//     persistMe(user);
//     setTab('home');
//     setAuthModal((prev) => ({ ...prev, open: false }));
//     pushToast(`Signed in as ${user.name}.`);
//   };

//   const handlePlaceOrder = (params: {
//     restaurantId: string;
//     cartItems: CartItem[];
//     deliveryAddress: string;
//     paymentMethod: PaymentMethod;
//     notes?: string;
//   }): boolean => {
//     const res = placeOrder(db, me, params);
//     if (res.error || !res.order) {
//       pushToast(res.error || 'Could not place order.', true);
//       return false;
//     }
//     updateDb(res.db);
//     void syncOrderToSupabase({
//       order: res.order,
//       audit: res.db.log[0],
//     });
//     pushToast(`Order ${res.order.id} placed at ${res.order.restaurantName}.`);
//     setTab('orders');
//     return true;
//   };

//   const handleUpdateOrderStatus = (orderId: string, status: OrderStatus) => {
//     const res = updateOrderStatus(db, me, orderId, status);
//     if (res.error || !res.order) {
//       pushToast(res.error || 'Could not update order.', true);
//       return;
//     }
//     updateDb(res.db);
//     void syncOrderToSupabase({
//       order: res.order,
//       audit: res.db.log[0],
//     });
//     pushToast(`Order ${orderId} marked ${status}.`);
//   };

//   const handleAddMenuItem = (input: NewMenuItemInput): boolean => {
//     const res = addMenuItem(db, me, input);
//     if (res.error || !res.item) {
//       pushToast(res.error || 'Could not add food listing.', true);
//       return false;
//     }
//     updateDb(res.db);
//     void syncMenuItemToSupabase({
//       item: res.item,
//       audit: res.db.log[0],
//     });
//     pushToast(`Added "${res.item.name}" to the menu.`);
//     return true;
//   };

//   const handleToggleMenuItem = (itemId: string) => {
//     const res = toggleMenuItemAvailability(db, me, itemId);
//     if (res.error || !res.item) {
//       pushToast(res.error || 'Could not update item.', true);
//       return;
//     }
//     updateDb(res.db);
//     void syncMenuItemToSupabase({
//       item: res.item,
//       audit: res.db.log[0],
//     });
//   };

//   const handleDeleteMenuItem = (itemId: string) => {
//     const res = deleteMenuItem(db, me, itemId);
//     if (res.error) {
//       pushToast(res.error, true);
//       return;
//     }
//     updateDb(res.db);
//     void deleteMenuItemFromSupabase({
//       itemId,
//       audit: res.db.log[0],
//     });
//     pushToast('Dish removed from menu.');
//   };

//   const handleToggleRestaurant = (restaurantId: string, isOpen: boolean) => {
//     const res = updateRestaurantStatus(db, me, restaurantId, isOpen);
//     if (res.error || !res.restaurant) {
//       pushToast(res.error || 'Could not update kitchen status.', true);
//       return;
//     }
//     updateDb(res.db);
//     void syncRestaurantStatusToSupabase({
//       restaurantId,
//       isOpen,
//       audit: res.db.log[0],
//     });
//     pushToast(
//       `${res.restaurant.name} is now ${isOpen ? 'open for orders' : 'closed'}.`
//     );
//   };

//   const handleToggleUser = (userId: string) => {
//     const res = toggleUserStatus(db, me, userId);
//     if (res.error || !res.user) {
//       pushToast(res.error || 'Could not update account.', true);
//       return;
//     }
//     updateDb(res.db);
//     void syncUserStatusToSupabase({
//       userId,
//       active: res.user.active,
//       audit: res.db.log[0],
//     });
//     pushToast(
//       `${res.user.name} ${res.user.active ? 'activated' : 'suspended'}.`
//     );
//   };

//   const handleRefreshSupabaseEvents = () => {
//     void fetchSupabaseLoginEvents().then((events) => {
//       setSupabaseEvents(events);
//       pushToast(`Loaded ${events.length} Supabase login event(s).`);
//     });
//   };

//   const handleResetDemo = () => {
//     const baseline = appendAudit(
//       seedDatabase(),
//       'DATABASE_RESET',
//       'Baseline food delivery data restored.',
//       me?.role || 'ADMIN',
//       me?.name || 'Admin'
//     );
//     updateDb(baseline);
//     void resetDeliveryDBInSupabase(baseline);
//     pushToast('Baseline data restored.');
//   };

//   const activeOrder: Order | null = activeOrderId
//     ? db.orders.find((o) => o.id === activeOrderId) ?? null
//     : null;

//   return (
//     <>
//       <div
//         aria-live="polite"
//         className="no-print fixed right-4 top-4 z-[99] grid max-w-sm gap-2"
//       >
//         {toasts.map((t) => (
//           <div
//             key={t.id}
//             className={`rounded-xl px-4 py-2.5 text-sm font-semibold shadow-lg ${
//               t.isError
//                 ? 'bg-[#B91C1C] text-white dark:bg-[#FCA5A5] dark:text-[#0D1510]'
//                 : 'bg-[#1E6B3A] text-white dark:bg-[#4ADE80] dark:text-[#0D1510]'
//             }`}
//           >
//             {t.message}
//           </div>
//         ))}
//       </div>

//       {me ? (
//         <PortalShell
//           db={db}
//           me={me}
//           tab={tab}
//           dark={dark}
//           supabaseEvents={supabaseEvents}
//           onChangeTab={setTab}
//           onToggleTheme={() => setDark((d) => !d)}
//           onLogout={handleLogout}
//           onPlaceOrder={handlePlaceOrder}
//           onUpdateOrderStatus={handleUpdateOrderStatus}
//           onAddMenuItem={handleAddMenuItem}
//           onToggleMenuItem={handleToggleMenuItem}
//           onDeleteMenuItem={handleDeleteMenuItem}
//           onToggleRestaurant={handleToggleRestaurant}
//           onToggleUser={handleToggleUser}
//           onRefreshSupabaseEvents={handleRefreshSupabaseEvents}
//           onResetDemo={handleResetDemo}
//           onShowOrder={(ord) => setActiveOrderId(ord.id)}
//         />
//       ) : (
//         <LandingPage
//           db={db}
//           dark={dark}
//           onToggleTheme={() => setDark((d) => !d)}
//           onOpenPortal={(role, mode = 'login') =>
//             setAuthModal({ open: true, role, mode })
//           }
//           onRegisterCustomer={handleRegisterCustomer}
//           onRegisterOwner={handleRegisterOwner}
//           onQuickEnterPortal={handleQuickEnterPortal}
//         />
//       )}

//       <AuthModal
//         open={authModal.open}
//         initialRole={authModal.role}
//         initialMode={authModal.mode}
//         onClose={() => setAuthModal((prev) => ({ ...prev, open: false }))}
//         onLogin={handleLogin}
//         onRegisterCustomer={handleRegisterCustomer}
//         onRegisterOwner={handleRegisterOwner}
//         onQuickEnterPortal={handleQuickEnterPortal}
//       />

//       <OrderReceiptModal
//         order={activeOrder}
//         onClose={() => setActiveOrderId(null)}
//       />
//     </>
//   );
// }

// export default function App() {
//   return (
//     <PortalErrorBoundary>
//       <AppInner />
//     </PortalErrorBoundary>
//   );
// }

import { Component, type ReactNode, useEffect, useState } from 'react';
import {
  CartItem,
  CustomerProfileUpdateInput,
  CustomerRegistrationInput,
  DeliveryDB,
  NewMenuItemInput,
  Order,
  OrderStatus,
  OwnerRegistrationInput,
  PaymentMethod,
  RegistrationResult,
  Role,
  SessionUser,
  SupabaseLoginEvent,
} from './types/delivery';
import {
  SESSION_KEY,
  THEME_KEY,
  addMenuItem,
  appendAudit,
  authenticateUser,
  deleteMenuItem,
  loadDatabase,
  placeOrder,
  registerCustomerSelf,
  registerOwnerSelf,
  saveDatabase,
  seedDatabase,
  toggleMenuItemAvailability,
  toggleUserStatus,
  updateCustomerProfile,
  updateOrderStatus,
  updateRestaurantStatus,
} from './lib/deliveryStore';
import {
  fetchSupabaseLoginEvents,
  logInWithSupabase,
  logOutWithSupabase,
  signUpWithSupabase,
} from './lib/supabaseClient';
import {
  deleteMenuItemFromSupabase,
  loadDeliveryDBFromSupabase,
  resetDeliveryDBInSupabase,
  syncAuditEntryToSupabase,
  syncCustomerProfileToSupabase,
  syncMenuItemToSupabase,
  syncOrderToSupabase,
  syncRestaurantStatusToSupabase,
  syncUserLoginToSupabase,
  syncUserRegistrationToSupabase,
  syncUserStatusToSupabase,
} from './lib/supabaseStore';
import { LandingPage } from './components/LandingPage';
import { AuthModal } from './components/AuthModal';
import { PortalShell } from './components/PortalShell';
import { OrderReceiptModal } from './components/FoodModals';

interface ToastItem {
  id: number;
  message: string;
  isError: boolean;
}

interface ErrorBoundaryState {
  hasError: boolean;
}

class PortalErrorBoundary extends Component<
  { children: ReactNode },
  ErrorBoundaryState
> {
  state: ErrorBoundaryState = { hasError: false };

  static getDerivedStateFromError(): ErrorBoundaryState {
    return { hasError: true };
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="flex min-h-screen items-center justify-center bg-[#FAF8F4] p-6 text-[#18261B] dark:bg-[#0D1510] dark:text-[#F4F5EF]">
          <div className="max-w-md rounded-2xl border border-[#E3DED3] bg-white p-6 text-center dark:border-[#263B2D] dark:bg-[#142119]">
            <h1 className="font-display text-xl font-bold">
              Unable to render portal view
            </h1>
            <p className="mt-2 text-sm text-[#4F6253] dark:text-[#A7B8AA]">
              Local cached data may be out of sync with your database schema.
            </p>
            <button
              type="button"
              onClick={() => {
                localStorage.clear();
                sessionStorage.clear();
                window.location.reload();
              }}
              className="mt-4 rounded-xl bg-[#C2410C] px-4 py-2 text-sm font-semibold text-white hover:bg-[#9A3412] dark:bg-[#F97316] dark:text-[#0D1510] dark:hover:bg-[#FB923C]"
            >
              Reset cache &amp; reload
            </button>
          </div>
        </div>
      );
    }
    return this.props.children;
  }
}

function AppInner() {
  const [db, setDb] = useState<DeliveryDB>(() => loadDatabase());
  const [me, setMe] = useState<SessionUser | null>(() => {
    try {
      const raw = sessionStorage.getItem(SESSION_KEY);
      return raw ? (JSON.parse(raw) as SessionUser) : null;
    } catch {
      return null;
    }
  });
  const [dark, setDark] = useState<boolean>(() => {
    try {
      const saved = localStorage.getItem(THEME_KEY);
      if (saved === 'dark') return true;
      if (saved === 'light') return false;
      return window.matchMedia('(prefers-color-scheme: dark)').matches;
    } catch {
      return false;
    }
  });
  const [tab, setTab] = useState('home');
  const [authModal, setAuthModal] = useState<{
    open: boolean;
    role: Role;
    mode: 'login' | 'register';
  }>({ open: false, role: 'CUSTOMER', mode: 'login' });
  const [activeOrderId, setActiveOrderId] = useState<string | null>(null);
  const [supabaseEvents, setSupabaseEvents] = useState<SupabaseLoginEvent[]>([]);
  const [toasts, setToasts] = useState<ToastItem[]>([]);

  useEffect(() => {
    const root = document.documentElement;
    if (dark) {
      root.classList.add('dark');
      localStorage.setItem(THEME_KEY, 'dark');
    } else {
      root.classList.remove('dark');
      localStorage.setItem(THEME_KEY, 'light');
    }
  }, [dark]);

  useEffect(() => {
    let active = true;
    void loadDeliveryDBFromSupabase().then((remoteDb) => {
      if (active && remoteDb) {
        setDb(remoteDb);
      }
    });
    return () => {
      active = false;
    };
  }, []);

  useEffect(() => {
    if (me?.role === 'ADMIN') {
      void fetchSupabaseLoginEvents().then(setSupabaseEvents);
    }
  }, [me?.role]);

  const pushToast = (message: string, isError = false) => {
    const id = Date.now() + Math.floor(Math.random() * 1000);
    setToasts((prev) => [...prev, { id, message, isError }]);
    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 3400);
  };

  const updateDb = (next: DeliveryDB) => {
    setDb(next);
    saveDatabase(next);
  };

  const persistMe = (sessionUser: SessionUser | null) => {
    setMe(sessionUser);
    try {
      if (sessionUser) {
        sessionStorage.setItem(SESSION_KEY, JSON.stringify(sessionUser));
      } else {
        sessionStorage.removeItem(SESSION_KEY);
      }
    } catch {
      // Ignore storage errors
    }
  };

  const handleLogin = (
    identifier: string,
    password: string,
    role: Role
  ): string | null => {
    const res = authenticateUser(db, identifier, password, role);
    if (res.error || !res.user) {
      return res.error || 'Authentication failed.';
    }

    updateDb(res.db);
    void syncUserLoginToSupabase({
      userId: res.user.id,
      lastLoginAt: res.user.lastLoginAt || new Date().toISOString(),
      loginCount: res.user.loginCount,
      audit: res.db.log[0],
    });
    void logInWithSupabase(res.user.email, password);
    persistMe(res.user);
    setTab('home');
    setAuthModal((prev) => ({ ...prev, open: false }));
    pushToast(`Welcome, ${res.user.name}.`);
    return null;
  };

  const handleLogout = () => {
    if (me) {
      const next = appendAudit(db, 'LOGOUT', 'Signed out.', me.role, me.name);
      updateDb(next);
      if (next.log[0]) {
        void syncAuditEntryToSupabase(next.log[0]);
      }
    }
    void logOutWithSupabase();
    persistMe(null);
    setTab('home');
    pushToast('Signed out.');
  };

  const handleRegisterCustomer = (
    input: CustomerRegistrationInput
  ): RegistrationResult => {
    const { db: nextDb, result } = registerCustomerSelf(db, input);
    if (result.ok && result.user) {
      updateDb(nextDb);
      const createdUser = nextDb.users.find((u) => u.id === result.user?.id);
      if (createdUser) {
        void syncUserRegistrationToSupabase({
          user: createdUser,
          audit: nextDb.log[0],
        });
      }
      if (input.password) {
        void signUpWithSupabase({
          email: result.user.email,
          password: input.password,
          fullName: result.user.name,
          phone: result.user.phone,
          role: 'customer',
        });
      }
      pushToast(`Welcome to Savora, ${result.user.name}.`);
    } else if (result.errorMessage) {
      pushToast(result.errorMessage, true);
    }
    return result;
  };

  const handleRegisterOwner = (
    input: OwnerRegistrationInput
  ): RegistrationResult => {
    const { db: nextDb, result } = registerOwnerSelf(db, input);
    if (result.ok && result.user) {
      updateDb(nextDb);
      const createdUser = nextDb.users.find((u) => u.id === result.user?.id);
      if (createdUser) {
        void syncUserRegistrationToSupabase({
          user: createdUser,
          restaurant: result.restaurant,
          audit: nextDb.log[0],
        });
      }
      if (input.password) {
        void signUpWithSupabase({
          email: result.user.email,
          password: input.password,
          fullName: result.user.name,
          phone: result.user.phone,
          role: 'owner',
        });
      }
      pushToast(
        result.restaurant
          ? `Registered ${result.restaurant.name}.`
          : 'Restaurant owner account created.'
      );
    } else if (result.errorMessage) {
      pushToast(result.errorMessage, true);
    }
    return result;
  };

  const handleQuickEnterPortal = (user: SessionUser) => {
    persistMe(user);
    setTab('home');
    setAuthModal((prev) => ({ ...prev, open: false }));
    pushToast(`Signed in as ${user.name}.`);
  };

  const handlePlaceOrder = (params: {
    restaurantId: string;
    cartItems: CartItem[];
    deliveryAddress: string;
    paymentMethod: PaymentMethod;
    notes?: string;
  }): boolean => {
    const res = placeOrder(db, me, params);
    if (res.error || !res.order) {
      pushToast(res.error || 'Could not place order.', true);
      return false;
    }
    updateDb(res.db);
    void syncOrderToSupabase({
      order: res.order,
      audit: res.db.log[0],
    });
    pushToast(`Order ${res.order.id} placed at ${res.order.restaurantName}.`);
    setTab('orders');
    return true;
  };

  const handleUpdateOrderStatus = (orderId: string, status: OrderStatus) => {
    const res = updateOrderStatus(db, me, orderId, status);
    if (res.error || !res.order) {
      pushToast(res.error || 'Could not update order.', true);
      return;
    }
    updateDb(res.db);
    void syncOrderToSupabase({
      order: res.order,
      audit: res.db.log[0],
    });
    pushToast(`Order ${orderId} marked ${status}.`);
  };

  const handleAddMenuItem = (input: NewMenuItemInput): boolean => {
    const res = addMenuItem(db, me, input);
    if (res.error || !res.item) {
      pushToast(res.error || 'Could not add food listing.', true);
      return false;
    }
    updateDb(res.db);
    void syncMenuItemToSupabase({
      item: res.item,
      audit: res.db.log[0],
    });
    pushToast(`Added "${res.item.name}" to the menu.`);
    return true;
  };

  const handleToggleMenuItem = (itemId: string) => {
    const res = toggleMenuItemAvailability(db, me, itemId);
    if (res.error || !res.item) {
      pushToast(res.error || 'Could not update item.', true);
      return;
    }
    updateDb(res.db);
    void syncMenuItemToSupabase({
      item: res.item,
      audit: res.db.log[0],
    });
  };

  const handleDeleteMenuItem = (itemId: string) => {
    const res = deleteMenuItem(db, me, itemId);
    if (res.error) {
      pushToast(res.error, true);
      return;
    }
    updateDb(res.db);
    void deleteMenuItemFromSupabase({
      itemId,
      audit: res.db.log[0],
    });
    pushToast('Dish removed from menu.');
  };

  const handleToggleRestaurant = (restaurantId: string, isOpen: boolean) => {
    const res = updateRestaurantStatus(db, me, restaurantId, isOpen);
    if (res.error || !res.restaurant) {
      pushToast(res.error || 'Could not update kitchen status.', true);
      return;
    }
    updateDb(res.db);
    void syncRestaurantStatusToSupabase({
      restaurantId,
      isOpen,
      audit: res.db.log[0],
    });
    pushToast(
      `${res.restaurant.name} is now ${isOpen ? 'open for orders' : 'closed'}.`
    );
  };

  const handleToggleUser = (userId: string) => {
    const res = toggleUserStatus(db, me, userId);
    if (res.error || !res.user) {
      pushToast(res.error || 'Could not update account.', true);
      return;
    }
    updateDb(res.db);
    void syncUserStatusToSupabase({
      userId,
      active: res.user.active,
      audit: res.db.log[0],
    });
    pushToast(
      `${res.user.name} ${res.user.active ? 'activated' : 'suspended'}.`
    );
  };

  const handleSaveCustomerProfile = (
    input: CustomerProfileUpdateInput
  ): boolean => {
    const res = updateCustomerProfile(db, me, input);
    if (res.error || !res.user) {
      pushToast(res.error || 'Could not save profile.', true);
      return false;
    }
    updateDb(res.db);
    persistMe(res.user);
    const updatedUser = res.db.users.find((u) => u.id === res.user?.id);
    if (updatedUser) {
      void syncCustomerProfileToSupabase({
        user: updatedUser,
        audit: res.db.log[0],
      });
    }
    pushToast('Dietary & allergy profile saved.');
    return true;
  };

  const handleRefreshSupabaseEvents = () => {
    void fetchSupabaseLoginEvents().then((events) => {
      setSupabaseEvents(events);
      pushToast(`Loaded ${events.length} Supabase login event(s).`);
    });
  };

  const handleResetDemo = () => {
    const baseline = appendAudit(
      seedDatabase(),
      'DATABASE_RESET',
      'Baseline food delivery data restored.',
      me?.role || 'ADMIN',
      me?.name || 'Admin'
    );
    updateDb(baseline);
    void resetDeliveryDBInSupabase(baseline);
    pushToast('Baseline data restored.');
  };

  const activeOrder: Order | null = activeOrderId
    ? db.orders.find((o) => o.id === activeOrderId) ?? null
    : null;

  return (
    <>
      <div
        aria-live="polite"
        className="no-print fixed right-4 top-4 z-[99] grid max-w-sm gap-2"
      >
        {toasts.map((t) => (
          <div
            key={t.id}
            className={`rounded-xl px-4 py-2.5 text-sm font-semibold shadow-lg ${
              t.isError
                ? 'bg-[#B91C1C] text-white dark:bg-[#FCA5A5] dark:text-[#0D1510]'
                : 'bg-[#1E6B3A] text-white dark:bg-[#4ADE80] dark:text-[#0D1510]'
            }`}
          >
            {t.message}
          </div>
        ))}
      </div>

      {me ? (
        <PortalShell
          db={db}
          me={me}
          tab={tab}
          dark={dark}
          supabaseEvents={supabaseEvents}
          onChangeTab={setTab}
          onToggleTheme={() => setDark((d) => !d)}
          onLogout={handleLogout}
          onPlaceOrder={handlePlaceOrder}
          onUpdateOrderStatus={handleUpdateOrderStatus}
          onAddMenuItem={handleAddMenuItem}
          onToggleMenuItem={handleToggleMenuItem}
          onDeleteMenuItem={handleDeleteMenuItem}
          onToggleRestaurant={handleToggleRestaurant}
          onToggleUser={handleToggleUser}
          onSaveCustomerProfile={handleSaveCustomerProfile}
          onRefreshSupabaseEvents={handleRefreshSupabaseEvents}
          onResetDemo={handleResetDemo}
          onShowOrder={(ord) => setActiveOrderId(ord.id)}
        />
      ) : (
        <LandingPage
          db={db}
          dark={dark}
          onToggleTheme={() => setDark((d) => !d)}
          onOpenPortal={(role, mode = 'login') =>
            setAuthModal({ open: true, role, mode })
          }
          onRegisterCustomer={handleRegisterCustomer}
          onRegisterOwner={handleRegisterOwner}
          onQuickEnterPortal={handleQuickEnterPortal}
        />
      )}

      <AuthModal
        open={authModal.open}
        initialRole={authModal.role}
        initialMode={authModal.mode}
        onClose={() => setAuthModal((prev) => ({ ...prev, open: false }))}
        onLogin={handleLogin}
        onRegisterCustomer={handleRegisterCustomer}
        onRegisterOwner={handleRegisterOwner}
        onQuickEnterPortal={handleQuickEnterPortal}
      />

      <OrderReceiptModal
        order={activeOrder}
        onClose={() => setActiveOrderId(null)}
      />
    </>
  );
}

export default function App() {
  return (
    <PortalErrorBoundary>
      <AppInner />
    </PortalErrorBoundary>
  );
}
