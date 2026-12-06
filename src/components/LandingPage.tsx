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
  MapPin,
  ShoppingBag,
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
  const [selectedCuisine, setSelectedCuisine] = useState('All');
  const [vegOnly, setVegOnly] = useState(false);
  const [activeNav, setActiveNav] = useState<'menu' | 'register'>('menu');

  const cuisines = ['All', ...Array.from(new Set(db.restaurants.map((r) => r.cuisine)))];

  const filteredRestaurants = db.restaurants.filter((r) => {
    const matchesCuisine =
      selectedCuisine === 'All' || r.cuisine === selectedCuisine;
    const matchesSearch =
      !searchQuery.trim() ||
      r.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      r.cuisine.toLowerCase().includes(searchQuery.toLowerCase()) ||
      r.area.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCuisine && matchesSearch;
  });

  const activeRestaurant =
    filteredRestaurants.find((r) => r.id === selectedRestId) ||
    filteredRestaurants[0] ||
    db.restaurants[0];

  const activeMenu = db.menuItems.filter(
    (m) =>
      m.restaurantId === activeRestaurant?.id &&
      m.isAvailable &&
      (!vegOnly || m.isVeg)
  );

  return (
    <div id="top" className="min-h-screen bg-[#FAF8F4] text-[#18261B] dark:bg-[#0D1510] dark:text-[#F4F5EF]">
      {/* Top Navigation Bar */}
      <header className="sticky top-0 z-30 border-b border-[#162B20] bg-[#081811]/95 text-[#E8EFEA] backdrop-blur-md">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-6 px-6 py-3">
          {/* Brand Lockup */}
          <a
            href="#top"
            onClick={() => setActiveNav('menu')}
            className="flex items-center gap-2.5 whitespace-nowrap shrink-0"
          >
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#F59E0B] text-[#081811] shadow-xs">
              <MapPin className="h-4 w-4 stroke-[2.4]" />
            </span>
            <span className="font-display text-xl font-extrabold tracking-tight text-white">
              Savora
            </span>
          </a>

          {/* Center Text Links */}
          <nav
            aria-label="Primary navigation"
            className="hidden items-center gap-6 text-sm font-medium md:flex"
          >
            <a
              href="#kitchens"
              onClick={() => setActiveNav('menu')}
              className={`border-b-2 py-1 transition-colors whitespace-nowrap shrink-0 ${
                activeNav === 'menu'
                  ? 'border-[#F59E0B] font-semibold text-[#F59E0B]'
                  : 'border-transparent text-[#CBD5CE] hover:text-white'
              }`}
            >
              Menu
            </a>
            <button
              type="button"
              onClick={() => onOpenPortal('CUSTOMER', 'login')}
              className="border-b-2 border-transparent py-1 text-[#CBD5CE] transition-colors hover:text-white whitespace-nowrap shrink-0"
            >
              Login
            </button>
            <a
              href="#register"
              onClick={() => setActiveNav('register')}
              className={`border-b-2 py-1 transition-colors whitespace-nowrap shrink-0 ${
                activeNav === 'register'
                  ? 'border-[#F59E0B] font-semibold text-[#F59E0B]'
                  : 'border-transparent text-[#CBD5CE] hover:text-white'
              }`}
            >
              Register
            </a>
            <button
              type="button"
              onClick={() => onOpenPortal('OWNER', 'login')}
              className="border-b-2 border-transparent py-1 text-[#CBD5CE] transition-colors hover:text-white whitespace-nowrap shrink-0"
            >
              Restaurant
            </button>
            <button
              type="button"
              onClick={() => onOpenPortal('ADMIN', 'login')}
              className="border-b-2 border-transparent py-1 text-[#CBD5CE] transition-colors hover:text-white whitespace-nowrap shrink-0"
            >
              Admin
            </button>
          </nav>

          {/* Right Controls: Theme Toggle + Primary CTA */}
          <div className="flex items-center gap-2.5 shrink-0">
            <button
              type="button"
              onClick={onToggleTheme}
              aria-label="Toggle color theme"
              className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#1E3529] bg-[#12261C] text-[#F59E0B] transition-colors hover:bg-[#193326]"
            >
              {dark ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
            </button>
            <button
              type="button"
              onClick={() => onOpenPortal('CUSTOMER', 'login')}
              className="inline-flex items-center gap-2 rounded-xl bg-[#F59E0B] px-4 py-2.5 text-sm font-bold text-[#081811] transition-colors hover:bg-[#FBBF24] whitespace-nowrap shrink-0"
            >
              <ShoppingBag className="h-4 w-4 stroke-[2.2]" />
              Order food
            </button>
          </div>
        </div>

        {/* Mobile Navigation Strip */}
        <div className="flex items-center gap-5 overflow-x-auto border-t border-[#162B20] px-6 py-2 text-xs font-medium md:hidden">
          <a
            href="#kitchens"
            onClick={() => setActiveNav('menu')}
            className={`border-b-2 py-0.5 whitespace-nowrap shrink-0 ${
              activeNav === 'menu'
                ? 'border-[#F59E0B] font-semibold text-[#F59E0B]'
                : 'border-transparent text-[#CBD5CE]'
            }`}
          >
            Menu
          </a>
          <button
            type="button"
            onClick={() => onOpenPortal('CUSTOMER', 'login')}
            className="py-0.5 text-[#CBD5CE] whitespace-nowrap shrink-0"
          >
            Login
          </button>
          <a
            href="#register"
            onClick={() => setActiveNav('register')}
            className={`border-b-2 py-0.5 whitespace-nowrap shrink-0 ${
              activeNav === 'register'
                ? 'border-[#F59E0B] font-semibold text-[#F59E0B]'
                : 'border-transparent text-[#CBD5CE]'
            }`}
          >
            Register
          </a>
          <button
            type="button"
            onClick={() => onOpenPortal('OWNER', 'login')}
            className="py-0.5 text-[#CBD5CE] whitespace-nowrap shrink-0"
          >
            Restaurant
          </button>
          <button
            type="button"
            onClick={() => onOpenPortal('ADMIN', 'login')}
            className="py-0.5 text-[#CBD5CE] whitespace-nowrap shrink-0"
          >
            Admin
          </button>
        </div>
      </header>

      {/* Section 1: Storefront Hero */}
      <section className="relative overflow-hidden bg-gradient-to-br from-[#FFF7ED]/80 via-[#FAF8F4] to-[#ECF4EE]/70 dark:from-[#1B160F]/70 dark:via-[#0D1510] dark:to-[#112016]/80">
        <div className="mx-auto max-w-6xl px-6 pb-14 pt-10 lg:pt-14">
          <div className="grid items-stretch gap-10 lg:grid-cols-12">
            <div className="flex flex-col justify-between lg:col-span-6">
              <div>
                <p className="text-xs font-semibold tracking-wide text-[#1E6B3A] dark:text-[#4ADE80]">
                  Bengaluru Artisan Kitchens · Live Delivery
                </p>
                <h1
                  style={{ textWrap: 'balance' }}
                  className="font-display mt-3 text-[clamp(2.25rem,4vw,3.5rem)] font-extrabold leading-[1.06] tracking-tight text-[#18261B] dark:text-[#F4F5EF]"
                >
                  Freshly crafted meals from{' '}
                  <span className="text-[#C2410C] dark:text-[#FB923C]">
                    neighborhood
                  </span>{' '}
                  kitchens.
                </h1>
                <p className="mt-4 max-w-xl text-base leading-relaxed text-[#4F6253] dark:text-[#A7B8AA]">
                  Discover chef-led local kitchens, order with transparent pricing and live tracking, publish dishes as a restaurant partner, or oversee users in the admin suite.
                </p>

                <div className="mt-7 flex flex-wrap items-center gap-3">
                  <button
                    type="button"
                    onClick={() => onOpenPortal('CUSTOMER', 'login')}
                    className="inline-flex items-center gap-2 rounded-xl bg-[#C2410C] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#9A3412] whitespace-nowrap shrink-0 dark:bg-[#F97316] dark:text-[#0D1510] dark:hover:bg-[#FB923C]"
                  >
                    Sign in to order
                    <ArrowRight className="h-4 w-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => onOpenPortal('OWNER', 'login')}
                    className="rounded-xl border border-[#C6DBC9] bg-[#ECF4EE] px-5 py-2.5 text-sm font-semibold text-[#18261B] transition-colors hover:bg-[#DFECE2] whitespace-nowrap shrink-0 dark:border-[#2C4B36] dark:bg-[#192D20] dark:text-[#F4F5EF] dark:hover:bg-[#213B2A]"
                  >
                    Restaurant owner login
                  </button>
                  <button
                    type="button"
                    onClick={onToggleTheme}
                    aria-label="Toggle color theme"
                    className="rounded-xl border border-[#E3DED3] bg-white p-2.5 text-[#4F6253] transition-colors hover:text-[#18261B] dark:border-[#263B2D] dark:bg-[#142119] dark:text-[#A7B8AA] dark:hover:text-[#F4F5EF]"
                  >
                    {dark ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
                  </button>
                </div>
              </div>

              <div className="mt-10 grid grid-cols-3 gap-4 border-t border-[#E3DED3] pt-6 dark:border-[#263B2D]">
                <div>
                  <div className="font-display font-mono-tabular text-2xl font-bold text-[#C2410C] dark:text-[#FB923C]">
                    {db.restaurants.length}
                  </div>
                  <div className="mt-0.5 text-xs text-[#617364] dark:text-[#A7B8AA]">
                    Artisan kitchens
                  </div>
                </div>
                <div>
                  <div className="font-display font-mono-tabular text-2xl font-bold text-[#1E6B3A] dark:text-[#4ADE80]">
                    {db.menuItems.filter((m) => m.isAvailable).length}
                  </div>
                  <div className="mt-0.5 text-xs text-[#617364] dark:text-[#A7B8AA]">
                    Dishes available
                  </div>
                </div>
                <div>
                  <div className="font-display font-mono-tabular text-2xl font-bold text-[#18261B] dark:text-[#F4F5EF]">
                    28 min
                  </div>
                  <div className="mt-0.5 text-xs text-[#617364] dark:text-[#A7B8AA]">
                    Avg. dispatch
                  </div>
                </div>
              </div>
            </div>

            <div className="relative min-h-[320px] overflow-hidden rounded-2xl border border-[#E3DED3] bg-[#142119] lg:col-span-6 dark:border-[#263B2D]">
              <img
                src={HERO_BANNER_IMAGE}
                alt="Curated spread of saffron biryani, wood-fired margherita pizza, and grilled skewers"
                referrerPolicy="no-referrer"
                className="h-full w-full object-cover lg:h-full"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0D1510]/90 via-[#0D1510]/35 to-transparent" />
              <div className="absolute bottom-0 left-0 right-0 p-6 text-white">
                <p className="text-xs font-semibold text-[#FDBA74]">
                  Chef&apos;s Table Dispatch · Indiranagar &amp; Koramangala
                </p>
                <p className="font-display mt-1 text-xl font-bold">
                  Cooked fresh to order with live kitchen tracking
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section 2: Curated Kitchens & Live Menu Browser */}
      <section
        id="kitchens"
        className="border-t border-[#E3DED3] bg-white py-14 dark:border-[#263B2D] dark:bg-[#111C15]"
      >
        <div className="mx-auto max-w-6xl px-6">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <h2 className="font-display text-2xl font-bold text-[#18261B] sm:text-3xl dark:text-[#F4F5EF]">
                Browse kitchens &amp; menus
              </h2>
              <p className="mt-1 text-sm text-[#617364] dark:text-[#A7B8AA]">
                Select any restaurant to preview live dishes, prep times, and prices.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <div className="relative">
                <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#617364] dark:text-[#A7B8AA]" />
                <input
                  type="search"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search kitchen or cuisine"
                  aria-label="Search kitchens"
                  className="rounded-xl border border-[#E3DED3] bg-[#FAF8F4] py-2 pl-9 pr-3 text-sm text-[#18261B] focus-visible:outline-2 focus-visible:outline-[#C2410C] dark:border-[#263B2D] dark:bg-[#142119] dark:text-[#F4F5EF] dark:focus-visible:outline-[#F97316]"
                />
              </div>

              <button
                type="button"
                onClick={() => setVegOnly((v) => !v)}
                className={`inline-flex items-center gap-1.5 rounded-xl border px-3.5 py-2 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
                  vegOnly
                    ? 'border-[#1E6B3A] bg-[#1E6B3A] text-white dark:border-[#4ADE80] dark:bg-[#4ADE80] dark:text-[#0D1510]'
                    : 'border-[#E3DED3] bg-[#FAF8F4] text-[#18261B] hover:bg-[#ECF4EE] dark:border-[#263B2D] dark:bg-[#142119] dark:text-[#F4F5EF] dark:hover:bg-[#192A20]'
                }`}
              >
                <Leaf className="h-3.5 w-3.5" />
                Veg only
              </button>
            </div>
          </div>

          {/* Interactive Cuisine Filter Tabs */}
          <div className="mt-5 flex flex-wrap items-center gap-2">
            {cuisines.map((c) => (
              <button
                key={c}
                type="button"
                onClick={() => setSelectedCuisine(c)}
                className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
                  selectedCuisine === c
                    ? 'bg-[#C2410C] text-white dark:bg-[#F97316] dark:text-[#0D1510]'
                    : 'bg-[#F3EFE7] text-[#4F6253] hover:bg-[#ECF4EE] hover:text-[#18261B] dark:bg-[#142119] dark:text-[#A7B8AA] dark:hover:bg-[#192A20]'
                }`}
              >
                {c}
              </button>
            ))}
          </div>

          <div className="mt-7 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {filteredRestaurants.map((rest) => {
              const isSelected = activeRestaurant?.id === rest.id;
              return (
                <button
                  key={rest.id}
                  type="button"
                  onClick={() => setSelectedRestId(rest.id)}
                  className={`group overflow-hidden rounded-2xl border text-left transition-all duration-150 hover:-translate-y-0.5 ${
                    isSelected
                      ? 'border-[#C2410C] bg-[#FFF7ED] shadow-sm dark:border-[#F97316] dark:bg-[#1D2418]'
                      : 'border-[#E3DED3] bg-[#FAF8F4] hover:border-[#C6DBC9] hover:shadow-sm dark:border-[#263B2D] dark:bg-[#142119]'
                  }`}
                >
                  <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#EAE5DB] dark:bg-[#192A20]">
                    {rest.bannerUrl ? (
                      <img
                        src={rest.bannerUrl}
                        alt={rest.name}
                        referrerPolicy="no-referrer"
                        className="h-full w-full object-cover transition-transform duration-200 group-hover:scale-[1.03]"
                      />
                    ) : (
                      <div className="flex h-full items-center justify-center">
                        <UtensilsCrossed className="h-8 w-8 text-[#C2410C]" />
                      </div>
                    )}
                  </div>
                  <div className="p-4">
                    <div className="flex items-center justify-between gap-2">
                      <h3 className="truncate font-display text-base font-bold text-[#18261B] dark:text-[#F4F5EF]">
                        {rest.name}
                      </h3>
                      <span className="font-mono-tabular inline-flex items-center gap-1 text-xs font-bold text-[#C2410C] shrink-0 dark:text-[#FB923C]">
                        <Star className="h-3.5 w-3.5 fill-current" />
                        {rest.rating.toFixed(1)}
                      </span>
                    </div>
                    <p className="mt-1 truncate text-xs text-[#617364] dark:text-[#A7B8AA]">
                      {rest.cuisine}
                    </p>
                    <div className="mt-2.5 flex items-center gap-2 text-xs text-[#617364] dark:text-[#A7B8AA]">
                      <span>{rest.area}</span>
                      <span aria-hidden="true">·</span>
                      <span className="font-mono-tabular inline-flex items-center gap-1">
                        <Clock className="h-3 w-3" />
                        {rest.deliveryTimeMins}m
                      </span>
                      <span aria-hidden="true">·</span>
                      <span
                        className={`font-mono-tabular font-semibold ${
                          rest.isOpen
                            ? 'text-[#1E6B3A] dark:text-[#4ADE80]'
                            : 'text-[#B91C1C] dark:text-[#FCA5A5]'
                        }`}
                      >
                        {rest.isOpen ? 'Open' : 'Closed'}
                      </span>
                    </div>
                  </div>
                </button>
              );
            })}
          </div>

          {activeRestaurant && (
            <div className="mt-10 rounded-2xl border border-[#E3DED3] bg-[#FAF8F4] p-6 dark:border-[#263B2D] dark:bg-[#142119]">
              <div className="flex flex-col justify-between gap-4 border-b border-[#E3DED3] pb-4 sm:flex-row sm:items-center dark:border-[#263B2D]">
                <div>
                  <div className="flex items-center gap-2 text-xs text-[#617364] dark:text-[#A7B8AA]">
                    <span>{activeRestaurant.area}</span>
                    <span aria-hidden="true">·</span>
                    <span>{activeRestaurant.cuisine}</span>
                    <span aria-hidden="true">·</span>
                    <span>Min order {formatInr(activeRestaurant.minOrder)}</span>
                  </div>
                  <h3 className="font-display mt-1 text-xl font-bold text-[#18261B] dark:text-[#F4F5EF]">
                    {activeRestaurant.name} — Menu
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => onOpenPortal('CUSTOMER', 'login')}
                  className="rounded-xl bg-[#C2410C] px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#9A3412] whitespace-nowrap shrink-0 dark:bg-[#F97316] dark:text-[#0D1510] dark:hover:bg-[#FB923C]"
                >
                  Sign in to order from this kitchen
                </button>
              </div>

              {activeMenu.length === 0 ? (
                <p className="py-8 text-center text-sm text-[#617364] dark:text-[#A7B8AA]">
                  No matching dishes available right now. Try disabling the Veg-only filter.
                </p>
              ) : (
                <div className="mt-5 grid gap-4 md:grid-cols-2">
                  {activeMenu.map((item) => (
                    <div
                      key={item.id}
                      className="flex items-start justify-between gap-4 rounded-xl border border-[#E3DED3] bg-white p-4 dark:border-[#263B2D] dark:bg-[#111C15]"
                    >
                      <div className="min-w-0">
                        <div className="flex items-center gap-2 text-xs text-[#617364] dark:text-[#A7B8AA]">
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
                        </div>
                        <h4 className="mt-1 text-sm font-bold text-[#18261B] dark:text-[#F4F5EF]">
                          {item.name}
                        </h4>
                        <p className="mt-1 line-clamp-2 text-xs leading-relaxed text-[#617364] dark:text-[#A7B8AA]">
                          {item.description}
                        </p>
                      </div>
                      <div className="flex flex-col items-end gap-2 shrink-0">
                        <span className="font-mono-tabular text-sm font-bold text-[#18261B] dark:text-[#F4F5EF]">
                          {formatInr(item.price)}
                        </span>
                        <button
                          type="button"
                          onClick={() => onOpenPortal('CUSTOMER', 'login')}
                          className="rounded-lg border border-[#C6DBC9] bg-[#ECF4EE] px-3 py-1.5 text-xs font-semibold text-[#1E6B3A] transition-colors hover:bg-[#1E6B3A] hover:text-white whitespace-nowrap shrink-0 dark:border-[#2C4B36] dark:bg-[#192D20] dark:text-[#4ADE80] dark:hover:bg-[#4ADE80] dark:hover:text-[#0D1510]"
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
        className="border-t border-[#E3DED3] bg-[#FAF8F4] py-14 dark:border-[#263B2D] dark:bg-[#0D1510]"
      >
        <div className="mx-auto max-w-6xl px-6">
          <div className="grid items-start gap-10 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <h2 className="font-display text-2xl font-bold text-[#18261B] sm:text-3xl dark:text-[#F4F5EF]">
                Three dedicated portals, one database
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[#4F6253] dark:text-[#A7B8AA]">
                Customers sign up to browse kitchens and place orders. Restaurant owners log in to publish new dishes and manage prep status. Administrators monitor user logins, accounts, and platform orders.
              </p>

              <div className="mt-6 grid gap-3">
                <button
                  type="button"
                  onClick={() => onOpenPortal('CUSTOMER', 'login')}
                  className="flex items-center justify-between rounded-xl border border-[#E3DED3] bg-white p-4 text-left transition-colors hover:border-[#C2410C] dark:border-[#263B2D] dark:bg-[#142119] dark:hover:border-[#F97316]"
                >
                  <div className="flex items-center gap-3">
                    <UtensilsCrossed className="h-5 w-5 text-[#C2410C] dark:text-[#FB923C]" />
                    <div>
                      <div className="text-sm font-bold text-[#18261B] dark:text-[#F4F5EF]">
                        Customer Ordering Portal
                      </div>
                      <div className="text-xs text-[#617364] dark:text-[#A7B8AA]">
                        Browse menus, add to cart, checkout, and track live delivery
                      </div>
                    </div>
                  </div>
                  <ArrowRight className="h-4 w-4 text-[#617364]" />
                </button>

                <button
                  type="button"
                  onClick={() => onOpenPortal('OWNER', 'login')}
                  className="flex items-center justify-between rounded-xl border border-[#E3DED3] bg-white p-4 text-left transition-colors hover:border-[#1E6B3A] dark:border-[#263B2D] dark:bg-[#142119] dark:hover:border-[#4ADE80]"
                >
                  <div className="flex items-center gap-3">
                    <Store className="h-5 w-5 text-[#1E6B3A] dark:text-[#4ADE80]" />
                    <div>
                      <div className="text-sm font-bold text-[#18261B] dark:text-[#F4F5EF]">
                        Restaurant Owner Portal
                      </div>
                      <div className="text-xs text-[#617364] dark:text-[#A7B8AA]">
                        Add new food listings, update stock, and dispatch orders
                      </div>
                    </div>
                  </div>
                  <ArrowRight className="h-4 w-4 text-[#617364]" />
                </button>

                <button
                  type="button"
                  onClick={() => onOpenPortal('ADMIN', 'login')}
                  className="flex items-center justify-between rounded-xl border border-[#E3DED3] bg-white p-4 text-left transition-colors hover:border-[#C2410C] dark:border-[#263B2D] dark:bg-[#142119] dark:hover:border-[#F97316]"
                >
                  <div className="flex items-center gap-3">
                    <ShieldCheck className="h-5 w-5 text-[#C2410C] dark:text-[#FB923C]" />
                    <div>
                      <div className="text-sm font-bold text-[#18261B] dark:text-[#F4F5EF]">
                        Admin Operations Console
                      </div>
                      <div className="text-xs text-[#617364] dark:text-[#A7B8AA]">
                        Access all user logins, manage kitchen access, and audit activity
                      </div>
                    </div>
                  </div>
                  <ArrowRight className="h-4 w-4 text-[#617364]" />
                </button>
              </div>
            </div>

            <div className="rounded-2xl border border-[#E3DED3] bg-white p-6 lg:col-span-7 dark:border-[#263B2D] dark:bg-[#142119]">
              <h3 className="font-display text-lg font-bold text-[#18261B] dark:text-[#F4F5EF]">
                Create an account
              </h3>
              <p className="mt-1 mb-4 text-xs text-[#617364] dark:text-[#A7B8AA]">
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
      <footer className="border-t border-[#E3DED3] bg-white py-8 dark:border-[#263B2D] dark:bg-[#111C15]">
        <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-4 px-6 sm:flex-row sm:items-center">
          <div>
            <span className="font-display text-base font-extrabold text-[#18261B] dark:text-[#F4F5EF]">
              Savora
            </span>
            <p className="mt-0.5 text-xs text-[#617364] dark:text-[#A7B8AA]">
              Online Food Delivery &amp; Management System
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-5 text-xs font-semibold text-[#4F6253] dark:text-[#A7B8AA]">
            <button
              type="button"
              onClick={() => onOpenPortal('CUSTOMER', 'login')}
              className="hover:text-[#C2410C] dark:hover:text-[#FB923C]"
            >
              Customer sign in
            </button>
            <button
              type="button"
              onClick={() => onOpenPortal('OWNER', 'login')}
              className="hover:text-[#1E6B3A] dark:hover:text-[#4ADE80]"
            >
              Restaurant owner login
            </button>
            <button
              type="button"
              onClick={() => onOpenPortal('ADMIN', 'login')}
              className="hover:text-[#C2410C] dark:hover:text-[#FB923C]"
            >
              Admin access
            </button>
          </div>
        </div>
      </footer>
    </div>
  );
}
