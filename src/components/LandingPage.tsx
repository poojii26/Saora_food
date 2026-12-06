import { useState } from 'react';
import {
  UtensilsCrossed,
  Clock,
  Star,
  Store,
  ShieldCheck,
  Search,
  Sun,
  Moon,
  ArrowRight,
  Leaf,
} from 'lucide-react';
import {
  CustomerRegistrationInput,
  DeliveryDB,
  OwnerRegistrationInput,
  RegistrationResult,
  Role,
  SessionUser,
} from '../types/delivery';
import { HERO_BANNER_IMAGE, formatInr } from '../lib/deliveryStore';
import { RegistrationForm } from './RegistrationForm';

interface LandingPageProps {
  db: DeliveryDB;
  dark: boolean;
  onToggleTheme: () => void;
  onOpenPortal: (role: Role, mode?: 'login' | 'register') => void;
  onRegisterCustomer: (input: CustomerRegistrationInput) => RegistrationResult;
  onRegisterOwner: (input: OwnerRegistrationInput) => RegistrationResult;
  onQuickEnterPortal: (user: SessionUser) => void;
}

export function LandingPage({
  db,
  dark,
  onToggleTheme,
  onOpenPortal,
  onRegisterCustomer,
  onRegisterOwner,
  onQuickEnterPortal,
}: LandingPageProps) {
  const [selectedRestId, setSelectedRestId] = useState<string>(
    db.restaurants[0]?.id || 'REST-101'
  );
  const [searchQuery, setSearchQuery] = useState('');
  const [vegOnly, setVegOnly] = useState(false);

  const filteredRestaurants = db.restaurants.filter((r) => {
    const matchesSearch =
      !searchQuery.trim() ||
      r.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      r.cuisine.toLowerCase().includes(searchQuery.toLowerCase()) ||
      r.area.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesSearch;
  });

  const activeRestaurant =
    db.restaurants.find((r) => r.id === selectedRestId) ||
    filteredRestaurants[0] ||
    db.restaurants[0];

  const activeMenu = db.menuItems.filter(
    (m) =>
      m.restaurantId === activeRestaurant?.id &&
      m.isAvailable &&
      (!vegOnly || m.isVeg)
  );

  return (
    <div id="top" className="min-h-screen">
      {/* 3-Zone Top Bar Contract */}
      <header className="sticky top-0 z-20 border-b border-[#e2e6e1] bg-white/90 backdrop-blur-md dark:border-[#25302c] dark:bg-[#111715]/90">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-8 px-6 py-3.5">
          {/* Zone 1: Brand wordmark */}
          <a
            href="#top"
            className="font-display text-xl font-semibold tracking-tight text-[#141715] whitespace-nowrap shrink-0 dark:text-[#edf2ef]"
          >
            CraveLane
          </a>

          {/* Zone 2: 4 concise single-line text links */}
          <nav
            aria-label="Primary navigation"
            className="hidden items-center gap-6 text-sm font-medium text-[#4e5953] md:flex dark:text-[#9eb0a6]"
          >
            <a
              href="#kitchens"
              className="hover:text-[#141715] hover:underline underline-offset-4 whitespace-nowrap shrink-0 dark:hover:text-[#edf2ef]"
            >
              Kitchens
            </a>
            <a
              href="#register"
              className="hover:text-[#141715] hover:underline underline-offset-4 whitespace-nowrap shrink-0 dark:hover:text-[#edf2ef]"
            >
              Register
            </a>
            <button
              type="button"
              onClick={() => onOpenPortal('OWNER', 'login')}
              className="hover:text-[#141715] hover:underline underline-offset-4 whitespace-nowrap shrink-0 dark:hover:text-[#edf2ef]"
            >
              Restaurant portal
            </button>
            <button
              type="button"
              onClick={() => onOpenPortal('ADMIN', 'login')}
              className="hover:text-[#141715] hover:underline underline-offset-4 whitespace-nowrap shrink-0 dark:hover:text-[#edf2ef]"
            >
              Admin console
            </button>
          </nav>

          {/* Zone 3: 1 primary action */}
          <button
            type="button"
            onClick={() => onOpenPortal('CUSTOMER', 'login')}
            className="rounded-lg bg-[#0f6b4b] px-4 py-2 text-xs font-medium text-white transition-colors hover:bg-[#0b543b] whitespace-nowrap shrink-0 dark:bg-[#34d399] dark:text-[#091510] dark:hover:bg-[#4ade80]"
          >
            Order food
          </button>
        </div>
      </header>

      {/* Section 1: Storefront Hero */}
      <section className="mx-auto max-w-6xl px-6 pb-14 pt-10 lg:pt-14">
        <div className="grid items-stretch gap-10 lg:grid-cols-12">
          <div className="flex flex-col justify-between lg:col-span-6">
            <div>
              <p className="text-xs font-medium text-[#0f6b4b] dark:text-[#34d399]">
                Bengaluru Kitchen Network · Fresh Dispatch
              </p>
              <h1
                style={{ textWrap: 'balance' }}
                className="font-display mt-3 text-[clamp(2.25rem,4vw,3.4rem)] font-semibold leading-[1.08] tracking-tight text-[#141715] dark:text-[#edf2ef]"
              >
                Neighborhood kitchens, delivered hot to your table.
              </h1>
              <p className="mt-4 max-w-xl text-base leading-relaxed text-[#4e5953] dark:text-[#9eb0a6]">
                Order curated meals from independent local restaurants, manage live menus as a kitchen owner, or oversee users and dispatches in one unified platform.
              </p>

              <div className="mt-7 flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={() => onOpenPortal('CUSTOMER', 'login')}
                  className="inline-flex items-center gap-2 rounded-lg bg-[#0f6b4b] px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-[#0b543b] whitespace-nowrap shrink-0 dark:bg-[#34d399] dark:text-[#091510] dark:hover:bg-[#4ade80]"
                >
                  Sign in to order
                  <ArrowRight className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={() => onOpenPortal('OWNER', 'login')}
                  className="rounded-lg border border-[#d6ddd8] bg-white px-5 py-2.5 text-sm font-medium text-[#141715] transition-colors hover:bg-[#eef1ee] whitespace-nowrap shrink-0 dark:border-[#283530] dark:bg-[#141a18] dark:text-[#edf2ef] dark:hover:bg-[#1e2824]"
                >
                  Restaurant owner login
                </button>
                <button
                  type="button"
                  onClick={onToggleTheme}
                  aria-label="Toggle color theme"
                  className="rounded-lg border border-[#d6ddd8] bg-white p-2.5 text-[#4e5953] transition-colors hover:text-[#141715] dark:border-[#283530] dark:bg-[#141a18] dark:text-[#9eb0a6] dark:hover:text-[#edf2ef]"
                >
                  {dark ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
                </button>
              </div>
            </div>

            <div className="mt-10 grid grid-cols-3 gap-4 border-t border-[#e2e6e1] pt-6 dark:border-[#25302c]">
              <div>
                <div className="font-display font-mono-tabular text-2xl font-semibold text-[#141715] dark:text-[#edf2ef]">
                  {db.restaurants.length}
                </div>
                <div className="mt-0.5 text-xs text-[#4e5953] dark:text-[#9eb0a6]">
                  Partner kitchens
                </div>
              </div>
              <div>
                <div className="font-display font-mono-tabular text-2xl font-semibold text-[#141715] dark:text-[#edf2ef]">
                  {db.menuItems.filter((m) => m.isAvailable).length}
                </div>
                <div className="mt-0.5 text-xs text-[#4e5953] dark:text-[#9eb0a6]">
                  Dishes ready
                </div>
              </div>
              <div>
                <div className="font-display font-mono-tabular text-2xl font-semibold text-[#141715] dark:text-[#edf2ef]">
                  28 min
                </div>
                <div className="mt-0.5 text-xs text-[#4e5953] dark:text-[#9eb0a6]">
                  Avg. dispatch
                </div>
              </div>
            </div>
          </div>

          <div className="relative min-h-[300px] overflow-hidden rounded-2xl border border-[#e2e6e1] bg-[#141a18] lg:col-span-6 dark:border-[#25302c]">
            <img
              src={HERO_BANNER_IMAGE}
              alt="Curated spread of biryani, wood-fired margherita pizza, and grilled skewers"
              referrerPolicy="no-referrer"
              className="h-full w-full object-cover lg:h-full"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/25 to-transparent" />
            <div className="absolute bottom-0 left-0 right-0 p-6 text-white">
              <p className="text-xs font-medium text-white/80">
                Featured Tonight · Indiranagar &amp; Koramangala
              </p>
              <p className="font-display mt-1 text-lg font-semibold">
                Freshly cooked to order with live kitchen tracking
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Section 2: Curated Kitchens & Live Menu Browser */}
      <section
        id="kitchens"
        className="border-t border-[#e2e6e1] bg-white py-14 dark:border-[#25302c] dark:bg-[#111715]"
      >
        <div className="mx-auto max-w-6xl px-6">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <h2 className="font-display text-2xl font-semibold text-[#141715] sm:text-3xl dark:text-[#edf2ef]">
                Browse kitchens &amp; menus
              </h2>
              <p className="mt-1 text-sm text-[#4e5953] dark:text-[#9eb0a6]">
                Select any restaurant to preview live dishes, prices, and prep times.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <div className="relative">
                <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#4e5953] dark:text-[#9eb0a6]" />
                <input
                  type="search"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search kitchen or cuisine"
                  aria-label="Search kitchens"
                  className="rounded-lg border border-[#d6ddd8] bg-[#f7f7f5] py-2 pl-9 pr-3 text-sm text-[#141715] focus-visible:outline-2 focus-visible:outline-[#0f6b4b] dark:border-[#283530] dark:bg-[#18211e] dark:text-[#edf2ef]"
                />
              </div>

              <button
                type="button"
                onClick={() => setVegOnly((v) => !v)}
                className={`inline-flex items-center gap-1.5 rounded-lg border px-3 py-2 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                  vegOnly
                    ? 'border-[#0f6b4b] bg-[#0f6b4b] text-white dark:border-[#34d399] dark:bg-[#34d399] dark:text-[#091510]'
                    : 'border-[#d6ddd8] bg-[#f7f7f5] text-[#141715] hover:bg-[#eef1ee] dark:border-[#283530] dark:bg-[#18211e] dark:text-[#edf2ef]'
                }`}
              >
                <Leaf className="h-3.5 w-3.5" />
                Veg only
              </button>
            </div>
          </div>

          <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {filteredRestaurants.map((rest) => {
              const isSelected = activeRestaurant?.id === rest.id;
              return (
                <button
                  key={rest.id}
                  type="button"
                  onClick={() => setSelectedRestId(rest.id)}
                  className={`group overflow-hidden rounded-xl border text-left transition-all duration-150 hover:-translate-y-0.5 ${
                    isSelected
                      ? 'border-[#0f6b4b] bg-[#f4f8f6] shadow-sm dark:border-[#34d399] dark:bg-[#15211c]'
                      : 'border-[#e2e6e1] bg-white hover:shadow-sm dark:border-[#25302c] dark:bg-[#141a18]'
                  }`}
                >
                  <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#e8ece8] dark:bg-[#1c2622]">
                    {rest.bannerUrl ? (
                      <img
                        src={rest.bannerUrl}
                        alt={rest.name}
                        referrerPolicy="no-referrer"
                        className="h-full w-full object-cover transition-transform duration-200 group-hover:scale-[1.03]"
                      />
                    ) : (
                      <div className="flex h-full items-center justify-center">
                        <UtensilsCrossed className="h-8 w-8 text-[#0f6b4b]" />
                      </div>
                    )}
                  </div>
                  <div className="p-4">
                    <div className="flex items-center justify-between gap-2">
                      <h3 className="truncate font-display text-base font-semibold text-[#141715] dark:text-[#edf2ef]">
                        {rest.name}
                      </h3>
                      <span className="font-mono-tabular inline-flex items-center gap-1 text-xs font-semibold text-[#0f6b4b] shrink-0 dark:text-[#34d399]">
                        <Star className="h-3.5 w-3.5 fill-current" />
                        {rest.rating.toFixed(1)}
                      </span>
                    </div>
                    <p className="mt-1 truncate text-xs text-[#4e5953] dark:text-[#9eb0a6]">
                      {rest.cuisine}
                    </p>
                    <div className="mt-2.5 flex items-center gap-2 text-xs text-[#4e5953] dark:text-[#9eb0a6]">
                      <span>{rest.area}</span>
                      <span aria-hidden="true">·</span>
                      <span className="font-mono-tabular inline-flex items-center gap-1">
                        <Clock className="h-3 w-3" />
                        {rest.deliveryTimeMins}m
                      </span>
                      <span aria-hidden="true">·</span>
                      <span className="font-mono-tabular">
                        {rest.isOpen ? 'Open' : 'Closed'}
                      </span>
                    </div>
                  </div>
                </button>
              );
            })}
          </div>

          {activeRestaurant && (
            <div className="mt-10 rounded-2xl border border-[#e2e6e1] bg-[#f7f7f5] p-6 dark:border-[#25302c] dark:bg-[#141a18]">
              <div className="flex flex-col justify-between gap-4 border-b border-[#e2e6e1] pb-4 sm:flex-row sm:items-center dark:border-[#25302c]">
                <div>
                  <div className="flex items-center gap-2 text-xs text-[#4e5953] dark:text-[#9eb0a6]">
                    <span>{activeRestaurant.area}</span>
                    <span aria-hidden="true">·</span>
                    <span>{activeRestaurant.cuisine}</span>
                    <span aria-hidden="true">·</span>
                    <span>Min order {formatInr(activeRestaurant.minOrder)}</span>
                  </div>
                  <h3 className="font-display mt-1 text-xl font-semibold text-[#141715] dark:text-[#edf2ef]">
                    {activeRestaurant.name} — Menu
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => onOpenPortal('CUSTOMER', 'login')}
                  className="rounded-lg bg-[#0f6b4b] px-4 py-2 text-xs font-medium text-white transition-colors hover:bg-[#0b543b] whitespace-nowrap shrink-0 dark:bg-[#34d399] dark:text-[#091510]"
                >
                  Sign in to order from this kitchen
                </button>
              </div>

              {activeMenu.length === 0 ? (
                <p className="py-8 text-center text-sm text-[#4e5953] dark:text-[#9eb0a6]">
                  No matching dishes available right now. Try disabling the Veg-only filter.
                </p>
              ) : (
                <div className="mt-5 grid gap-4 md:grid-cols-2">
                  {activeMenu.map((item) => (
                    <div
                      key={item.id}
                      className="flex items-start justify-between gap-4 rounded-xl border border-[#e2e6e1] bg-white p-4 dark:border-[#25302c] dark:bg-[#111715]"
                    >
                      <div className="min-w-0">
                        <div className="flex items-center gap-2 text-xs text-[#4e5953] dark:text-[#9eb0a6]">
                          <span className="font-medium text-[#0f6b4b] dark:text-[#34d399]">
                            {item.isVeg ? 'Veg' : 'Non-Veg'}
                          </span>
                          <span aria-hidden="true">·</span>
                          <span>{item.category}</span>
                          <span aria-hidden="true">·</span>
                          <span>{item.prepTimeMins} min</span>
                        </div>
                        <h4 className="mt-1 text-sm font-semibold text-[#141715] dark:text-[#edf2ef]">
                          {item.name}
                        </h4>
                        <p className="mt-1 line-clamp-2 text-xs leading-relaxed text-[#4e5953] dark:text-[#9eb0a6]">
                          {item.description}
                        </p>
                      </div>
                      <div className="flex flex-col items-end gap-2 shrink-0">
                        <span className="font-mono-tabular text-sm font-semibold text-[#141715] dark:text-[#edf2ef]">
                          {formatInr(item.price)}
                        </span>
                        <button
                          type="button"
                          onClick={() => onOpenPortal('CUSTOMER', 'login')}
                          className="rounded-lg border border-[#d6ddd8] px-3 py-1.5 text-xs font-medium text-[#141715] transition-colors hover:bg-[#eef1ee] whitespace-nowrap shrink-0 dark:border-[#283530] dark:text-[#edf2ef] dark:hover:bg-[#1e2824]"
                        >
                          Order
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}
        </div>
      </section>

      {/* Section 3: Account Registration & Role Portals */}
      <section
        id="register"
        className="border-t border-[#e2e6e1] py-14 dark:border-[#25302c]"
      >
        <div className="mx-auto max-w-6xl px-6">
          <div className="grid items-start gap-10 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <h2 className="font-display text-2xl font-semibold text-[#141715] sm:text-3xl dark:text-[#edf2ef]">
                Three dedicated portals, one database
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[#4e5953] dark:text-[#9eb0a6]">
                Customers sign up to browse kitchens and place orders. Restaurant owners log in to publish new dishes and manage prep status. Administrators monitor user logins, accounts, and platform orders.
              </p>

              <div className="mt-6 grid gap-3">
                <button
                  type="button"
                  onClick={() => onOpenPortal('CUSTOMER', 'login')}
                  className="flex items-center justify-between rounded-xl border border-[#e2e6e1] bg-white p-4 text-left transition-colors hover:border-[#0f6b4b] dark:border-[#25302c] dark:bg-[#141a18] dark:hover:border-[#34d399]"
                >
                  <div className="flex items-center gap-3">
                    <UtensilsCrossed className="h-5 w-5 text-[#0f6b4b] dark:text-[#34d399]" />
                    <div>
                      <div className="text-sm font-semibold text-[#141715] dark:text-[#edf2ef]">
                        Customer Ordering Portal
                      </div>
                      <div className="text-xs text-[#4e5953] dark:text-[#9eb0a6]">
                        Browse menus, add to cart, checkout, and track live delivery
                      </div>
                    </div>
                  </div>
                  <ArrowRight className="h-4 w-4 text-[#4e5953]" />
                </button>

                <button
                  type="button"
                  onClick={() => onOpenPortal('OWNER', 'login')}
                  className="flex items-center justify-between rounded-xl border border-[#e2e6e1] bg-white p-4 text-left transition-colors hover:border-[#0f6b4b] dark:border-[#25302c] dark:bg-[#141a18] dark:hover:border-[#34d399]"
                >
                  <div className="flex items-center gap-3">
                    <Store className="h-5 w-5 text-[#0f6b4b] dark:text-[#34d399]" />
                    <div>
                      <div className="text-sm font-semibold text-[#141715] dark:text-[#edf2ef]">
                        Restaurant Owner Portal
                      </div>
                      <div className="text-xs text-[#4e5953] dark:text-[#9eb0a6]">
                        Add new food listings, update stock, and dispatch orders
                      </div>
                    </div>
                  </div>
                  <ArrowRight className="h-4 w-4 text-[#4e5953]" />
                </button>

                <button
                  type="button"
                  onClick={() => onOpenPortal('ADMIN', 'login')}
                  className="flex items-center justify-between rounded-xl border border-[#e2e6e1] bg-white p-4 text-left transition-colors hover:border-[#0f6b4b] dark:border-[#25302c] dark:bg-[#141a18] dark:hover:border-[#34d399]"
                >
                  <div className="flex items-center gap-3">
                    <ShieldCheck className="h-5 w-5 text-[#0f6b4b] dark:text-[#34d399]" />
                    <div>
                      <div className="text-sm font-semibold text-[#141715] dark:text-[#edf2ef]">
                        Admin Operations Console
                      </div>
                      <div className="text-xs text-[#4e5953] dark:text-[#9eb0a6]">
                        Access all user logins, manage kitchen access, and audit activity
                      </div>
                    </div>
                  </div>
                  <ArrowRight className="h-4 w-4 text-[#4e5953]" />
                </button>
              </div>
            </div>

            <div className="rounded-2xl border border-[#e2e6e1] bg-white p-6 lg:col-span-7 dark:border-[#25302c] dark:bg-[#141a18]">
              <h3 className="font-display text-lg font-semibold text-[#141715] dark:text-[#edf2ef]">
                Create an account
              </h3>
              <p className="mt-1 mb-4 text-xs text-[#4e5953] dark:text-[#9eb0a6]">
                Register immediately as a customer or onboard your kitchen as a restaurant owner.
              </p>
              <RegistrationForm
                onRegisterCustomer={onRegisterCustomer}
                onRegisterOwner={onRegisterOwner}
                onEnterPortal={onQuickEnterPortal}
                onSwitchToLogin={() => onOpenPortal('CUSTOMER', 'login')}
              />
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-[#e2e6e1] bg-white py-8 dark:border-[#25302c] dark:bg-[#111715]">
        <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-4 px-6 sm:flex-row sm:items-center">
          <div>
            <span className="font-display text-base font-semibold text-[#141715] dark:text-[#edf2ef]">
              CraveLane
            </span>
            <p className="mt-0.5 text-xs text-[#4e5953] dark:text-[#9eb0a6]">
              Food Delivery Marketplace &amp; Kitchen Operations
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-5 text-xs font-medium text-[#4e5953] dark:text-[#9eb0a6]">
            <button
              type="button"
              onClick={() => onOpenPortal('CUSTOMER', 'login')}
              className="hover:text-[#141715] dark:hover:text-[#edf2ef]"
            >
              Customer sign in
            </button>
            <button
              type="button"
              onClick={() => onOpenPortal('OWNER', 'login')}
              className="hover:text-[#141715] dark:hover:text-[#edf2ef]"
            >
              Restaurant owner login
            </button>
            <button
              type="button"
              onClick={() => onOpenPortal('ADMIN', 'login')}
              className="hover:text-[#141715] dark:hover:text-[#edf2ef]"
            >
              Admin access
            </button>
          </div>
        </div>
      </footer>
    </div>
  );
}
