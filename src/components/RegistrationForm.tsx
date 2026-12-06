import { useState, type FormEvent } from 'react';
import { CheckCircle2, AlertCircle } from 'lucide-react';
import {
  CustomerRegistrationInput,
  OwnerRegistrationInput,
  RegistrationResult,
  SessionUser,
  ValidationErrors,
} from '../types/delivery';

interface RegistrationFormProps {
  initialType?: 'customer' | 'owner';
  compact?: boolean;
  onRegisterCustomer: (input: CustomerRegistrationInput) => RegistrationResult;
  onRegisterOwner: (input: OwnerRegistrationInput) => RegistrationResult;
  onEnterPortal: (user: SessionUser) => void;
  onSwitchToLogin?: () => void;
}

export function RegistrationForm({
  initialType = 'customer',
  compact = false,
  onRegisterCustomer,
  onRegisterOwner,
  onEnterPortal,
  onSwitchToLogin,
}: RegistrationFormProps) {
  const [accountType, setAccountType] = useState<'customer' | 'owner'>(initialType);

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [address, setAddress] = useState('');
  const [restaurantName, setRestaurantName] = useState('');
  const [cuisine, setCuisine] = useState('');
  const [area, setArea] = useState('');
  const [deliveryTimeMins, setDeliveryTimeMins] = useState('30');
  const [minOrder, setMinOrder] = useState('199');
  const [description, setDescription] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [consent, setConsent] = useState(true);

  const [errors, setErrors] = useState<ValidationErrors>({});
  const [createdUser, setCreatedUser] = useState<SessionUser | null>(null);
  const [createdLabel, setCreatedLabel] = useState<string>('');

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setErrors({});

    if (accountType === 'customer') {
      const res = onRegisterCustomer({
        name,
        email,
        phone,
        address,
        password,
        confirmPassword,
        consent,
      });
      if (!res.ok) {
        setErrors(res.errors || { form: res.errorMessage || 'Registration failed.' });
        return;
      }
      if (res.user) {
        setCreatedUser(res.user);
        setCreatedLabel('Customer account ready');
      }
      return;
    }

    const res = onRegisterOwner({
      name,
      email,
      phone,
      restaurantName,
      cuisine,
      area,
      deliveryTimeMins,
      minOrder,
      description,
      password,
      confirmPassword,
      consent,
    });
    if (!res.ok) {
      setErrors(res.errors || { form: res.errorMessage || 'Registration failed.' });
      return;
    }
    if (res.user) {
      setCreatedUser(res.user);
      setCreatedLabel(
        res.restaurant
          ? `${res.restaurant.name} registered`
          : 'Restaurant owner account ready'
      );
    }
  };

  if (createdUser) {
    return (
      <div className="rounded-xl border border-[#C6DBC9] bg-[#ECF4EE] p-6 dark:border-[#2C4B36] dark:bg-[#142119]">
        <div className="flex items-start gap-3">
          <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-[#1E6B3A] dark:text-[#4ADE80]" />
          <div>
            <h3 className="font-display text-lg font-bold text-[#18261B] dark:text-[#F4F5EF]">
              {createdLabel}
            </h3>
            <p className="mt-1 text-sm text-[#4F6253] dark:text-[#A7B8AA]">
              Signed up as <span className="font-semibold">{createdUser.name}</span> ({createdUser.email}).
            </p>
            <div className="mt-4 flex flex-wrap gap-3">
              <button
                type="button"
                onClick={() => onEnterPortal(createdUser)}
                className="rounded-lg bg-[#C2410C] px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-[#9A3412] whitespace-nowrap shrink-0 dark:bg-[#F97316] dark:text-[#0D1510] dark:hover:bg-[#FB923C]"
              >
                {createdUser.role === 'OWNER'
                  ? 'Open kitchen dashboard'
                  : 'Start ordering food'}
              </button>
              <button
                type="button"
                onClick={() => {
                  setCreatedUser(null);
                  setName('');
                  setEmail('');
                  setPhone('');
                  setAddress('');
                  setRestaurantName('');
                  setPassword('');
                  setConfirmPassword('');
                }}
                className="rounded-lg border border-[#E3DED3] px-4 py-2 text-sm font-medium text-[#18261B] transition-colors hover:bg-white whitespace-nowrap shrink-0 dark:border-[#263B2D] dark:text-[#F4F5EF] dark:hover:bg-[#192A20]"
              >
                Register another account
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="grid gap-4">
      <div className="grid grid-cols-2 gap-1 rounded-xl bg-[#F3EFE7] p-1 dark:bg-[#0D1510]">
        <button
          type="button"
          onClick={() => {
            setAccountType('customer');
            setErrors({});
          }}
          className={`rounded-lg py-1.5 text-xs font-semibold transition-colors whitespace-nowrap ${
            accountType === 'customer'
              ? 'bg-white text-[#18261B] shadow-xs dark:bg-[#1E6B3A] dark:text-white'
              : 'text-[#4F6253] hover:text-[#18261B] dark:text-[#A7B8AA] dark:hover:text-[#F4F5EF]'
          }`}
        >
          Customer account
        </button>
        <button
          type="button"
          onClick={() => {
            setAccountType('owner');
            setErrors({});
          }}
          className={`rounded-lg py-1.5 text-xs font-semibold transition-colors whitespace-nowrap ${
            accountType === 'owner'
              ? 'bg-white text-[#18261B] shadow-xs dark:bg-[#1E6B3A] dark:text-white'
              : 'text-[#4F6253] hover:text-[#18261B] dark:text-[#A7B8AA] dark:hover:text-[#F4F5EF]'
          }`}
        >
          Restaurant partner
        </button>
      </div>

      {errors.form && (
        <div
          role="alert"
          className="flex items-start gap-2 rounded-lg bg-[#FEF2F2] px-3 py-2 text-xs font-medium text-[#B91C1C] dark:bg-[#3A1613] dark:text-[#FCA5A5]"
        >
          <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
          <span>{errors.form}</span>
        </div>
      )}

      <div className={`grid gap-3 ${compact ? 'sm:grid-cols-1' : 'sm:grid-cols-2'}`}>
        <div>
          <label className="mb-1 block text-xs font-medium text-[#4F6253] dark:text-[#A7B8AA]">
            {accountType === 'owner' ? 'Owner full name' : 'Full name'}
          </label>
          <input
            type="text"
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="e.g. Rohan Deshmukh"
            className="w-full rounded-lg border border-[#E3DED3] bg-[#FAF8F4] px-3 py-2 text-sm text-[#18261B] focus-visible:outline-2 focus-visible:outline-[#C2410C] dark:border-[#263B2D] dark:bg-[#0D1510] dark:text-[#F4F5EF] dark:focus-visible:outline-[#F97316]"
          />
          {errors.name && (
            <p className="mt-1 text-xs text-[#B91C1C] dark:text-[#FCA5A5]">{errors.name}</p>
          )}
        </div>

        <div>
          <label className="mb-1 block text-xs font-medium text-[#4F6253] dark:text-[#A7B8AA]">
            Mobile number
          </label>
          <input
            type="tel"
            required
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder="+91 98450 12345"
            className="w-full rounded-lg border border-[#E3DED3] bg-[#FAF8F4] px-3 py-2 text-sm text-[#18261B] focus-visible:outline-2 focus-visible:outline-[#C2410C] dark:border-[#263B2D] dark:bg-[#0D1510] dark:text-[#F4F5EF] dark:focus-visible:outline-[#F97316]"
          />
          {errors.phone && (
            <p className="mt-1 text-xs text-[#B91C1C] dark:text-[#FCA5A5]">{errors.phone}</p>
          )}
        </div>
      </div>

      <div>
        <label className="mb-1 block text-xs font-medium text-[#4F6253] dark:text-[#A7B8AA]">
          Email address
        </label>
        <input
          type="email"
          required
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="you@example.com"
          className="w-full rounded-lg border border-[#E3DED3] bg-[#FAF8F4] px-3 py-2 text-sm text-[#18261B] focus-visible:outline-2 focus-visible:outline-[#C2410C] dark:border-[#263B2D] dark:bg-[#0D1510] dark:text-[#F4F5EF] dark:focus-visible:outline-[#F97316]"
        />
        {errors.email && (
          <p className="mt-1 text-xs text-[#B91C1C] dark:text-[#FCA5A5]">{errors.email}</p>
        )}
      </div>

      {accountType === 'customer' ? (
        <div>
          <label className="mb-1 block text-xs font-medium text-[#4F6253] dark:text-[#A7B8AA]">
            Default delivery address
          </label>
          <input
            type="text"
            required
            value={address}
            onChange={(e) => setAddress(e.target.value)}
            placeholder="Flat / Street / Neighborhood, Bengaluru"
            className="w-full rounded-lg border border-[#E3DED3] bg-[#FAF8F4] px-3 py-2 text-sm text-[#18261B] focus-visible:outline-2 focus-visible:outline-[#C2410C] dark:border-[#263B2D] dark:bg-[#0D1510] dark:text-[#F4F5EF] dark:focus-visible:outline-[#F97316]"
          />
          {errors.address && (
            <p className="mt-1 text-xs text-[#B91C1C] dark:text-[#FCA5A5]">{errors.address}</p>
          )}
        </div>
      ) : (
        <>
          <div className="grid gap-3 sm:grid-cols-2">
            <div>
              <label className="mb-1 block text-xs font-medium text-[#4F6253] dark:text-[#A7B8AA]">
                Restaurant name
              </label>
              <input
                type="text"
                required
                value={restaurantName}
                onChange={(e) => setRestaurantName(e.target.value)}
                placeholder="e.g. Coastal Curry House"
                className="w-full rounded-lg border border-[#E3DED3] bg-[#FAF8F4] px-3 py-2 text-sm text-[#18261B] focus-visible:outline-2 focus-visible:outline-[#C2410C] dark:border-[#263B2D] dark:bg-[#0D1510] dark:text-[#F4F5EF] dark:focus-visible:outline-[#F97316]"
              />
              {errors.restaurantName && (
                <p className="mt-1 text-xs text-[#B91C1C] dark:text-[#FCA5A5]">
                  {errors.restaurantName}
                </p>
              )}
            </div>
            <div>
              <label className="mb-1 block text-xs font-medium text-[#4F6253] dark:text-[#A7B8AA]">
                Primary cuisine
              </label>
              <input
                type="text"
                required
                value={cuisine}
                onChange={(e) => setCuisine(e.target.value)}
                placeholder="e.g. Mangalorean Seafood"
                className="w-full rounded-lg border border-[#E3DED3] bg-[#FAF8F4] px-3 py-2 text-sm text-[#18261B] focus-visible:outline-2 focus-visible:outline-[#C2410C] dark:border-[#263B2D] dark:bg-[#0D1510] dark:text-[#F4F5EF] dark:focus-visible:outline-[#F97316]"
              />
              {errors.cuisine && (
                <p className="mt-1 text-xs text-[#B91C1C] dark:text-[#FCA5A5]">{errors.cuisine}</p>
              )}
            </div>
          </div>

          <div className="grid gap-3 sm:grid-cols-3">
            <div>
              <label className="mb-1 block text-xs font-medium text-[#4F6253] dark:text-[#A7B8AA]">
                Area
              </label>
              <input
                type="text"
                required
                value={area}
                onChange={(e) => setArea(e.target.value)}
                placeholder="Indiranagar"
                className="w-full rounded-lg border border-[#E3DED3] bg-[#FAF8F4] px-3 py-2 text-sm text-[#18261B] focus-visible:outline-2 focus-visible:outline-[#C2410C] dark:border-[#263B2D] dark:bg-[#0D1510] dark:text-[#F4F5EF] dark:focus-visible:outline-[#F97316]"
              />
              {errors.area && (
                <p className="mt-1 text-xs text-[#B91C1C] dark:text-[#FCA5A5]">{errors.area}</p>
              )}
            </div>
            <div>
              <label className="mb-1 block text-xs font-medium text-[#4F6253] dark:text-[#A7B8AA]">
                Avg. delivery (min)
              </label>
              <input
                type="number"
                min={10}
                max={120}
                required
                value={deliveryTimeMins}
                onChange={(e) => setDeliveryTimeMins(e.target.value)}
                className="w-full rounded-lg border border-[#E3DED3] bg-[#FAF8F4] px-3 py-2 text-sm text-[#18261B] focus-visible:outline-2 focus-visible:outline-[#C2410C] dark:border-[#263B2D] dark:bg-[#0D1510] dark:text-[#F4F5EF] dark:focus-visible:outline-[#F97316]"
              />
            </div>
            <div>
              <label className="mb-1 block text-xs font-medium text-[#4F6253] dark:text-[#A7B8AA]">
                Min. order (₹)
              </label>
              <input
                type="number"
                min={0}
                max={5000}
                required
                value={minOrder}
                onChange={(e) => setMinOrder(e.target.value)}
                className="w-full rounded-lg border border-[#E3DED3] bg-[#FAF8F4] px-3 py-2 text-sm text-[#18261B] focus-visible:outline-2 focus-visible:outline-[#C2410C] dark:border-[#263B2D] dark:bg-[#0D1510] dark:text-[#F4F5EF] dark:focus-visible:outline-[#F97316]"
              />
            </div>
          </div>

          <div>
            <label className="mb-1 block text-xs font-medium text-[#4F6253] dark:text-[#A7B8AA]">
              Kitchen description
            </label>
            <input
              type="text"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Signature specialties, sourcing, or preparation notes"
              className="w-full rounded-lg border border-[#E3DED3] bg-[#FAF8F4] px-3 py-2 text-sm text-[#18261B] focus-visible:outline-2 focus-visible:outline-[#C2410C] dark:border-[#263B2D] dark:bg-[#0D1510] dark:text-[#F4F5EF] dark:focus-visible:outline-[#F97316]"
            />
          </div>
        </>
      )}

      <div className="grid gap-3 sm:grid-cols-2">
        <div>
          <label className="mb-1 block text-xs font-medium text-[#4F6253] dark:text-[#A7B8AA]">
            Password
          </label>
          <input
            type="password"
            required
            minLength={6}
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="Minimum 6 characters"
            className="w-full rounded-lg border border-[#E3DED3] bg-[#FAF8F4] px-3 py-2 text-sm text-[#18261B] focus-visible:outline-2 focus-visible:outline-[#C2410C] dark:border-[#263B2D] dark:bg-[#0D1510] dark:text-[#F4F5EF] dark:focus-visible:outline-[#F97316]"
          />
          {errors.password && (
            <p className="mt-1 text-xs text-[#B91C1C] dark:text-[#FCA5A5]">{errors.password}</p>
          )}
        </div>

        <div>
          <label className="mb-1 block text-xs font-medium text-[#4F6253] dark:text-[#A7B8AA]">
            Confirm password
          </label>
          <input
            type="password"
            required
            minLength={6}
            value={confirmPassword}
            onChange={(e) => setConfirmPassword(e.target.value)}
            placeholder="Re-enter password"
            className="w-full rounded-lg border border-[#E3DED3] bg-[#FAF8F4] px-3 py-2 text-sm text-[#18261B] focus-visible:outline-2 focus-visible:outline-[#C2410C] dark:border-[#263B2D] dark:bg-[#0D1510] dark:text-[#F4F5EF] dark:focus-visible:outline-[#F97316]"
          />
        </div>
      </div>

      <label className="flex items-start gap-2.5 text-xs text-[#617364] dark:text-[#A7B8AA]">
        <input
          type="checkbox"
          checked={consent}
          onChange={(e) => setConsent(e.target.checked)}
          className="mt-0.5 h-4 w-4 rounded border-[#E3DED3] text-[#1E6B3A] focus:ring-[#1E6B3A]"
        />
        <span>
          I agree to Savora order fulfillment, kitchen hygiene, and account policies.
        </span>
      </label>

      <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
        <button
          type="submit"
          className="rounded-lg bg-[#C2410C] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#9A3412] whitespace-nowrap shrink-0 dark:bg-[#F97316] dark:text-[#0D1510] dark:hover:bg-[#FB923C]"
        >
          {accountType === 'owner'
            ? 'Register kitchen & owner login'
            : 'Create customer account'}
        </button>

        {onSwitchToLogin && (
          <button
            type="button"
            onClick={onSwitchToLogin}
            className="text-xs font-semibold text-[#1E6B3A] hover:underline whitespace-nowrap shrink-0 dark:text-[#4ADE80]"
          >
            Already have an account? Sign in
          </button>
        )}
      </div>
    </form>
  );
}
