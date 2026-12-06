import { useState, type FormEvent, type KeyboardEvent } from 'react';
import {
  AlertTriangle,
  CheckCircle2,
  HeartPulse,
  Leaf,
  Plus,
  RotateCcw,
  Save,
  ShieldAlert,
  User as UserIcon,
  X,
} from 'lucide-react';
import {
  CustomerHealthProfile,
  CustomerProfileUpdateInput,
  DeliveryDB,
  SessionUser,
} from '../types/delivery';
import {
  COMMON_ALLERGENS,
  DIETARY_PREFERENCES,
  HEALTH_RESTRICTIONS,
  emptyHealthProfile,
  evaluateDishForCustomer,
} from '../lib/deliveryStore';

interface CustomerProfileViewProps {
  db: DeliveryDB;
  me: SessionUser;
  onSaveProfile: (input: CustomerProfileUpdateInput) => boolean;
  onBrowseMatchingDishes: () => void;
}

export function CustomerProfileView({
  db,
  me,
  onSaveProfile,
  onBrowseMatchingDishes,
}: CustomerProfileViewProps) {
  const initialProfile = me.healthProfile ?? emptyHealthProfile();

  const [phone, setPhone] = useState(me.phone || '');
  const [address, setAddress] = useState(me.address || '');
  const [allergies, setAllergies] = useState<string[]>(initialProfile.allergies || []);
  const [dietaryPreferences, setDietaryPreferences] = useState<string[]>(
    initialProfile.dietaryPreferences || []
  );
  const [healthRestrictions, setHealthRestrictions] = useState<string[]>(
    initialProfile.healthRestrictions || []
  );
  const [healthNotes, setHealthNotes] = useState(initialProfile.healthNotes || '');
  const [customAllergy, setCustomAllergy] = useState('');
  const [savedBanner, setSavedBanner] = useState(false);

  const toggleItem = (
    list: string[],
    setter: (next: string[]) => void,
    value: string
  ) => {
    setSavedBanner(false);
    const exists = list.some((item) => item.toLowerCase() === value.toLowerCase());
    if (exists) {
      setter(list.filter((item) => item.toLowerCase() !== value.toLowerCase()));
    } else {
      setter([...list, value]);
    }
  };

  const addCustomAllergy = () => {
    const clean = customAllergy.trim();
    if (!clean) return;
    const exists = allergies.some((a) => a.toLowerCase() === clean.toLowerCase());
    if (!exists) {
      setAllergies((prev) => [...prev, clean]);
      setSavedBanner(false);
    }
    setCustomAllergy('');
  };

  const handleCustomAllergyKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      addCustomAllergy();
    }
  };

  const draftProfile: CustomerHealthProfile = {
    allergies,
    dietaryPreferences,
    healthRestrictions,
    healthNotes,
  };

  const availableDishes = db.menuItems.filter((m) => m.isAvailable);
  const matchedDishes = availableDishes.filter(
    (dish) => evaluateDishForCustomer(dish, draftProfile).isRecommended
  );
  const excludedCount = availableDishes.length - matchedDishes.length;

  const hasAnyRestriction =
    allergies.length > 0 ||
    dietaryPreferences.length > 0 ||
    healthRestrictions.length > 0;

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const ok = onSaveProfile({
      phone,
      address,
      healthProfile: draftProfile,
    });
    if (ok) {
      setSavedBanner(true);
    }
  };

  const handleResetRestrictions = () => {
    setAllergies([]);
    setDietaryPreferences([]);
    setHealthRestrictions([]);
    setHealthNotes('');
    setSavedBanner(false);
  };

  return (
    <div className="grid gap-8">
      {/* Page Title & Live Menu Compatibility Summary */}
      <div className="flex flex-wrap items-end justify-between gap-4 border-b border-[#E3DED3] pb-6 dark:border-[#263B2D]">
        <div>
          <p className="text-xs font-semibold text-[#1E6B3A] dark:text-[#4ADE80]">
            Customer Profile · Personalized Safety &amp; Nutrition
          </p>
          <h1 className="font-display mt-1 text-2xl font-bold text-[#18261B] dark:text-[#F4F5EF]">
            {me.name}&rsquo;s Dietary &amp; Allergy Profile
          </h1>
          <p className="mt-1 max-w-2xl text-sm text-[#617364] dark:text-[#A7B8AA]">
            Set your food allergies, dietary preferences, and health restrictions. Savora automatically filters dishes and flags ingredients across every kitchen menu.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={onBrowseMatchingDishes}
            className="rounded-xl border border-[#E3DED3] bg-white px-4 py-2 text-xs font-semibold text-[#18261B] transition-colors hover:bg-[#ECF4EE] whitespace-nowrap shrink-0 dark:border-[#263B2D] dark:bg-[#142119] dark:text-[#F4F5EF] dark:hover:bg-[#192A20]"
          >
            Browse matching dishes
          </button>
        </div>
      </div>

      {savedBanner && (
        <div
          role="status"
          className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-[#C6DBC9] bg-[#ECF4EE] px-5 py-3.5 text-sm text-[#18261B] dark:border-[#263B2D] dark:bg-[#13261B] dark:text-[#F4F5EF]"
        >
          <div className="flex items-center gap-2.5">
            <CheckCircle2 className="h-4 w-4 shrink-0 text-[#1E6B3A] dark:text-[#4ADE80]" />
            <span>
              Profile saved.{' '}
              <strong className="font-mono-tabular">
                {matchedDishes.length} of {availableDishes.length}
              </strong>{' '}
              available dishes match your preferences and health restrictions.
            </span>
          </div>
          <button
            type="button"
            onClick={onBrowseMatchingDishes}
            className="text-xs font-bold text-[#1E6B3A] underline underline-offset-4 hover:text-[#14532D] whitespace-nowrap shrink-0 dark:text-[#4ADE80]"
          >
            View personalized menu
          </button>
        </div>
      )}

      <form onSubmit={handleSubmit} className="grid items-start gap-8 lg:grid-cols-12">
        <div className="grid gap-6 lg:col-span-8">
          {/* Section 1: Allergies */}
          <section className="rounded-2xl border border-[#E3DED3] bg-white p-6 dark:border-[#263B2D] dark:bg-[#142119]">
            <div className="flex flex-wrap items-start justify-between gap-3 border-b border-[#EAE5DB] pb-4 dark:border-[#263B2D]">
              <div className="flex items-start gap-3">
                <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#FEF2F2] text-[#B91C1C] shrink-0 dark:bg-[#3A1614] dark:text-[#FCA5A5]">
                  <ShieldAlert className="h-4 w-4" />
                </span>
                <div>
                  <h2 className="font-display text-lg font-bold text-[#18261B] dark:text-[#F4F5EF]">
                    Food Allergies &amp; Intolerances
                  </h2>
                  <p className="mt-0.5 text-xs text-[#617364] dark:text-[#A7B8AA]">
                    Select common allergens or add any custom ingredient you must strictly avoid.
                  </p>
                </div>
              </div>
              <span className="font-mono-tabular text-xs font-semibold text-[#617364] dark:text-[#A7B8AA]">
                {allergies.length} selected
              </span>
            </div>

            <div className="mt-4 flex flex-wrap gap-2">
              {COMMON_ALLERGENS.map((allergen) => {
                const selected = allergies.some(
                  (a) => a.toLowerCase() === allergen.toLowerCase()
                );
                return (
                  <button
                    key={allergen}
                    type="button"
                    aria-pressed={selected}
                    onClick={() => toggleItem(allergies, setAllergies, allergen)}
                    className={`inline-flex items-center gap-1.5 rounded-xl border px-3.5 py-2 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
                      selected
                        ? 'border-[#B91C1C] bg-[#FEF2F2] text-[#B91C1C] dark:border-[#FCA5A5] dark:bg-[#3A1614] dark:text-[#FCA5A5]'
                        : 'border-[#E3DED3] bg-[#FAF8F4] text-[#18261B] hover:border-[#C6DBC9] hover:bg-[#ECF4EE] dark:border-[#263B2D] dark:bg-[#0D1510] dark:text-[#F4F5EF] dark:hover:bg-[#192A20]'
                    }`}
                  >
                    {selected && <AlertTriangle className="h-3.5 w-3.5 shrink-0" />}
                    {allergen}
                  </button>
                );
              })}
            </div>

            {/* Custom Allergy Input */}
            <div className="mt-5 border-t border-[#EAE5DB] pt-4 dark:border-[#263B2D]">
              <label
                htmlFor="custom-allergy-input"
                className="mb-1.5 block text-xs font-medium text-[#4F6253] dark:text-[#A7B8AA]"
              >
                Add custom allergy or ingredient (e.g. Mushroom, Coconut, Honey, Avocado)
              </label>
              <div className="flex gap-2">
                <input
                  id="custom-allergy-input"
                  type="text"
                  value={customAllergy}
                  onChange={(e) => setCustomAllergy(e.target.value)}
                  onKeyDown={handleCustomAllergyKeyDown}
                  placeholder="Type an ingredient or allergen"
                  className="w-full rounded-xl border border-[#E3DED3] bg-[#FAF8F4] px-3.5 py-2 text-sm text-[#18261B] focus-visible:outline-2 focus-visible:outline-[#C2410C] dark:border-[#263B2D] dark:bg-[#0D1510] dark:text-[#F4F5EF]"
                />
                <button
                  type="button"
                  onClick={addCustomAllergy}
                  className="inline-flex items-center gap-1.5 rounded-xl bg-[#18261B] px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#263B2D] whitespace-nowrap shrink-0 dark:bg-[#F59E0B] dark:text-[#081811] dark:hover:bg-[#FBBF24]"
                >
                  <Plus className="h-3.5 w-3.5" />
                  Add allergy
                </button>
              </div>

              {allergies.length > 0 && (
                <div className="mt-4">
                  <p className="text-xs font-medium text-[#4F6253] dark:text-[#A7B8AA]">
                    Active allergies on your profile:
                  </p>
                  <div className="mt-2 flex flex-wrap gap-2">
                    {allergies.map((item) => (
                      <span
                        key={item}
                        className="inline-flex items-center gap-1.5 rounded-lg border border-[#FECACA] bg-[#FEF2F2] px-2.5 py-1 text-xs font-semibold text-[#B91C1C] dark:border-[#5B231E] dark:bg-[#3A1614] dark:text-[#FCA5A5]"
                      >
                        {item}
                        <button
                          type="button"
                          aria-label={`Remove ${item} allergy`}
                          onClick={() =>
                            setAllergies((prev) =>
                              prev.filter((a) => a.toLowerCase() !== item.toLowerCase())
                            )
                          }
                          className="rounded p-0.5 hover:bg-[#FECACA]/50 dark:hover:bg-[#5B231E]"
                        >
                          <X className="h-3 w-3" />
                        </button>
                      </span>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </section>

          {/* Section 2: Dietary Preferences */}
          <section className="rounded-2xl border border-[#E3DED3] bg-white p-6 dark:border-[#263B2D] dark:bg-[#142119]">
            <div className="flex flex-wrap items-start justify-between gap-3 border-b border-[#EAE5DB] pb-4 dark:border-[#263B2D]">
              <div className="flex items-start gap-3">
                <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#ECF4EE] text-[#1E6B3A] shrink-0 dark:bg-[#192A20] dark:text-[#4ADE80]">
                  <Leaf className="h-4 w-4" />
                </span>
                <div>
                  <h2 className="font-display text-lg font-bold text-[#18261B] dark:text-[#F4F5EF]">
                    Dietary Preferences
                  </h2>
                  <p className="mt-0.5 text-xs text-[#617364] dark:text-[#A7B8AA]">
                    Highlight and filter dishes that match your eating style and macronutrient goals.
                  </p>
                </div>
              </div>
              <span className="font-mono-tabular text-xs font-semibold text-[#617364] dark:text-[#A7B8AA]">
                {dietaryPreferences.length} active
              </span>
            </div>

            <div className="mt-4 grid gap-3 sm:grid-cols-2">
              {DIETARY_PREFERENCES.map((pref) => {
                const selected = dietaryPreferences.some(
                  (d) => d.toLowerCase() === pref.id.toLowerCase()
                );
                return (
                  <button
                    key={pref.id}
                    type="button"
                    aria-pressed={selected}
                    onClick={() =>
                      toggleItem(dietaryPreferences, setDietaryPreferences, pref.id)
                    }
                    className={`flex flex-col items-start rounded-xl border p-3.5 text-left transition-colors ${
                      selected
                        ? 'border-[#1E6B3A] bg-[#ECF4EE] dark:border-[#4ADE80] dark:bg-[#13261B]'
                        : 'border-[#E3DED3] bg-[#FAF8F4] hover:border-[#C6DBC9] dark:border-[#263B2D] dark:bg-[#0D1510]'
                    }`}
                  >
                    <div className="flex w-full items-center justify-between gap-2">
                      <span className="text-sm font-bold text-[#18261B] dark:text-[#F4F5EF]">
                        {pref.label}
                      </span>
                      {selected && (
                        <CheckCircle2 className="h-4 w-4 shrink-0 text-[#1E6B3A] dark:text-[#4ADE80]" />
                      )}
                    </div>
                    <span className="mt-1 text-xs leading-relaxed text-[#617364] dark:text-[#A7B8AA]">
                      {pref.description}
                    </span>
                  </button>
                );
              })}
            </div>
          </section>

          {/* Section 3: Specific Health Restrictions */}
          <section className="rounded-2xl border border-[#E3DED3] bg-white p-6 dark:border-[#263B2D] dark:bg-[#142119]">
            <div className="flex flex-wrap items-start justify-between gap-3 border-b border-[#EAE5DB] pb-4 dark:border-[#263B2D]">
              <div className="flex items-start gap-3">
                <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#FFF7ED] text-[#C2410C] shrink-0 dark:bg-[#2A1D12] dark:text-[#FB923C]">
                  <HeartPulse className="h-4 w-4" />
                </span>
                <div>
                  <h2 className="font-display text-lg font-bold text-[#18261B] dark:text-[#F4F5EF]">
                    Specific Health Restrictions
                  </h2>
                  <p className="mt-0.5 text-xs text-[#617364] dark:text-[#A7B8AA]">
                    Filter dishes according to medical, metabolic, or digestive dietary requirements.
                  </p>
                </div>
              </div>
              <span className="font-mono-tabular text-xs font-semibold text-[#617364] dark:text-[#A7B8AA]">
                {healthRestrictions.length} active
              </span>
            </div>

            <div className="mt-4 grid gap-3 sm:grid-cols-2">
              {HEALTH_RESTRICTIONS.map((item) => {
                const selected = healthRestrictions.some(
                  (r) => r.toLowerCase() === item.id.toLowerCase()
                );
                return (
                  <button
                    key={item.id}
                    type="button"
                    aria-pressed={selected}
                    onClick={() =>
                      toggleItem(healthRestrictions, setHealthRestrictions, item.id)
                    }
                    className={`flex flex-col items-start rounded-xl border p-3.5 text-left transition-colors ${
                      selected
                        ? 'border-[#C2410C] bg-[#FFF7ED] dark:border-[#F97316] dark:bg-[#1D2418]'
                        : 'border-[#E3DED3] bg-[#FAF8F4] hover:border-[#C6DBC9] dark:border-[#263B2D] dark:bg-[#0D1510]'
                    }`}
                  >
                    <div className="flex w-full items-center justify-between gap-2">
                      <span className="text-sm font-bold text-[#18261B] dark:text-[#F4F5EF]">
                        {item.label}
                      </span>
                      {selected && (
                        <CheckCircle2 className="h-4 w-4 shrink-0 text-[#C2410C] dark:text-[#FB923C]" />
                      )}
                    </div>
                    <span className="mt-1 text-xs leading-relaxed text-[#617364] dark:text-[#A7B8AA]">
                      {item.description}
                    </span>
                  </button>
                );
              })}
            </div>

            <div className="mt-5 border-t border-[#EAE5DB] pt-4 dark:border-[#263B2D]">
              <label
                htmlFor="health-notes-input"
                className="mb-1.5 block text-xs font-medium text-[#4F6253] dark:text-[#A7B8AA]"
              >
                Additional kitchen preparation instructions (optional)
              </label>
              <textarea
                id="health-notes-input"
                rows={2}
                maxLength={300}
                value={healthNotes}
                onChange={(e) => {
                  setHealthNotes(e.target.value);
                  setSavedBanner(false);
                }}
                placeholder="e.g. Please avoid cross-contamination with nuts and omit extra butter or salt."
                className="w-full rounded-xl border border-[#E3DED3] bg-[#FAF8F4] px-3.5 py-2 text-sm text-[#18261B] focus-visible:outline-2 focus-visible:outline-[#C2410C] dark:border-[#263B2D] dark:bg-[#0D1510] dark:text-[#F4F5EF]"
              />
            </div>
          </section>
        </div>

        {/* Right Column: Account Info + Live Compatibility Preview + Save */}
        <aside className="grid gap-6 lg:sticky lg:top-20 lg:col-span-4">
          <div className="rounded-2xl border border-[#E3DED3] bg-white p-5 dark:border-[#263B2D] dark:bg-[#142119]">
            <div className="flex items-center gap-2.5 border-b border-[#EAE5DB] pb-3 dark:border-[#263B2D]">
              <UserIcon className="h-4 w-4 text-[#C2410C] dark:text-[#FB923C]" />
              <h2 className="font-display text-lg font-bold text-[#18261B] dark:text-[#F4F5EF]">
                Account &amp; Delivery Details
              </h2>
            </div>

            <div className="mt-4 grid gap-3">
              <div>
                <div className="text-xs font-medium text-[#617364] dark:text-[#A7B8AA]">
                  Signed in as
                </div>
                <div className="mt-0.5 text-sm font-semibold text-[#18261B] dark:text-[#F4F5EF]">
                  {me.name}
                </div>
                <div className="text-xs text-[#617364] dark:text-[#A7B8AA]">
                  {me.email}
                </div>
              </div>

              <div>
                <label
                  htmlFor="profile-phone"
                  className="mb-1 block text-xs font-medium text-[#4F6253] dark:text-[#A7B8AA]"
                >
                  Mobile number
                </label>
                <input
                  id="profile-phone"
                  type="tel"
                  required
                  value={phone}
                  onChange={(e) => {
                    setPhone(e.target.value);
                    setSavedBanner(false);
                  }}
                  className="w-full rounded-xl border border-[#E3DED3] bg-[#FAF8F4] px-3 py-2 text-sm text-[#18261B] focus-visible:outline-2 focus-visible:outline-[#C2410C] dark:border-[#263B2D] dark:bg-[#0D1510] dark:text-[#F4F5EF]"
                />
              </div>

              <div>
                <label
                  htmlFor="profile-address"
                  className="mb-1 block text-xs font-medium text-[#4F6253] dark:text-[#A7B8AA]"
                >
                  Default delivery address
                </label>
                <textarea
                  id="profile-address"
                  rows={2}
                  required
                  value={address}
                  onChange={(e) => {
                    setAddress(e.target.value);
                    setSavedBanner(false);
                  }}
                  className="w-full rounded-xl border border-[#E3DED3] bg-[#FAF8F4] px-3 py-2 text-sm text-[#18261B] focus-visible:outline-2 focus-visible:outline-[#C2410C] dark:border-[#263B2D] dark:bg-[#0D1510] dark:text-[#F4F5EF]"
                />
              </div>
            </div>
          </div>

          <div className="rounded-2xl border border-[#E3DED3] bg-white p-5 dark:border-[#263B2D] dark:bg-[#142119]">
            <h2 className="font-display text-lg font-bold text-[#18261B] dark:text-[#F4F5EF]">
              Live Menu Preview
            </h2>
            <p className="mt-1 text-xs text-[#617364] dark:text-[#A7B8AA]">
              Instant count based on your selected allergies, diet, and health restrictions.
            </p>

            <div className="mt-4 grid grid-cols-2 gap-3">
              <div className="rounded-xl border border-[#E3DED3] bg-[#FAF8F4] p-3 dark:border-[#263B2D] dark:bg-[#0D1510]">
                <div className="text-xs text-[#617364] dark:text-[#A7B8AA]">
                  Matching dishes
                </div>
                <div className="font-display font-mono-tabular mt-1 text-xl font-bold text-[#1E6B3A] dark:text-[#4ADE80]">
                  {matchedDishes.length}
                </div>
              </div>
              <div className="rounded-xl border border-[#E3DED3] bg-[#FAF8F4] p-3 dark:border-[#263B2D] dark:bg-[#0D1510]">
                <div className="text-xs text-[#617364] dark:text-[#A7B8AA]">
                  Filtered out
                </div>
                <div className="font-display font-mono-tabular mt-1 text-xl font-bold text-[#C2410C] dark:text-[#FB923C]">
                  {excludedCount}
                </div>
              </div>
            </div>

            {matchedDishes.length > 0 ? (
              <div className="mt-4 border-t border-[#EAE5DB] pt-3 dark:border-[#263B2D]">
                <div className="text-xs font-medium text-[#4F6253] dark:text-[#A7B8AA]">
                  Sample safe dishes ({matchedDishes.length} total):
                </div>
                <ul className="mt-2 grid gap-1.5 text-xs text-[#18261B] dark:text-[#F4F5EF]">
                  {matchedDishes.slice(0, 4).map((dish) => (
                    <li key={dish.id} className="flex items-center gap-2 truncate">
                      <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-[#1E6B3A] dark:text-[#4ADE80]" />
                      <span className="truncate">{dish.name}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ) : (
              <p className="mt-4 rounded-xl bg-[#FEF2F2] px-3 py-2.5 text-xs text-[#B91C1C] dark:bg-[#3A1614] dark:text-[#FCA5A5]">
                No current dishes satisfy all combined restrictions at once. Try relaxing one restriction or viewing All Dishes with warnings.
              </p>
            )}

            <div className="mt-5 grid gap-2.5">
              <button
                type="submit"
                className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#C2410C] px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#9A3412] dark:bg-[#F97316] dark:text-[#0D1510] dark:hover:bg-[#FB923C]"
              >
                <Save className="h-4 w-4" />
                Save profile
              </button>

              {hasAnyRestriction && (
                <button
                  type="button"
                  onClick={handleResetRestrictions}
                  className="inline-flex w-full items-center justify-center gap-2 rounded-xl border border-[#E3DED3] px-4 py-2 text-xs font-semibold text-[#18261B] transition-colors hover:bg-[#ECF4EE] dark:border-[#263B2D] dark:text-[#F4F5EF] dark:hover:bg-[#192A20]"
                >
                  <RotateCcw className="h-3.5 w-3.5" />
                  Clear all restrictions
                </button>
              )}
            </div>
          </div>
        </aside>
      </form>
    </div>
  );
}
