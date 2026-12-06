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
      <div className="rounded-xl border border-[#d4e5dc] bg-[#f2f8f5] p-6 dark:border-[#244336] dark:bg-[#10221b]">
        <div className="flex items-start gap-3">
          <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-[#0f6b4b] dark:text-[#34d399]" />
          <div>
            <h3 className="font-display text-lg font-semibold text-[#141715] dark:text-[#edf2ef]">
              {createdLabel}
            </h3>
            <p className="mt-1 text-sm text-[#4e5953] dark:text-[#9eb0a6]">
              Signed up as <span className="font-medium">{createdUser.name}</span> ({createdUser.email}).
            </p>
            <div className="mt-4 flex flex-wrap gap-3">
              <button
                type="button"
                onClick={() => onEnterPortal(createdUser)}
                className="rounded-lg bg-[#0f6b4b] px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-[#0b543b] whitespace-nowrap shrink-0 dark:bg-[#34d399] dark:text-[#091510] dark:hover:bg-[#4ade80]"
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
                className="rounded-lg border border-[#d6ddd8] px-4 py-2 text-sm font-medium text-[#141715] transition-colors hover:bg-white whitespace-nowrap shrink-0 dark:border-[#283530] dark:text-[#edf2ef] dark:hover:bg-[#19231f]"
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
      <div className="grid grid-cols-2 gap-1 rounded-lg bg-[#eef1ee] p-1 dark:bg-[#18211e]">
        <button
          type="button"
          onClick={() => {
            setAccountType('customer');
            setErrors({});
          }}
          className={`rounded-md py-1.5 text-xs font-medium transition-colors whitespace-nowrap ${
            accountType === 'customer'
              ? 'bg-white text-[#141715] shadow-xs dark:bg-[#0f6b4b] dark:text-white'
              : 'text-[#4e5953] hover:text-[#141715] dark:text-[#9eb0a6] dark:hover:text-[#edf2ef]'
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
          className={`rounded-md py-1.5 text-xs font-medium transition-colors whitespace-nowrap ${
            accountType === 'owner'
              ? 'bg-white text-[#141715] shadow-xs dark:bg-[#0f6b4b] dark:text-white'
              : 'text-[#4e5953] hover:text-[#141715] dark:text-[#9eb0a6] dark:hover:text-[#edf2ef]'
          }`}
        >
          Restaurant partner
        </button>
      </div>

      {errors.form && (
        <div
          role="alert"
          className="flex items-start gap-2 rounded-lg bg-[#fde8e6] px-3 py-2 text-xs font-medium text-[#a62619] dark:bg-[#3a1613] dark:text-[#ff948a]"
        >
          <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
          <span>{errors.form}</span>
        </div>
      )}

      <div className={`grid gap-3 ${compact ? 'sm:grid-cols-1' : 'sm:grid-cols-2'}`}>
        <div>
          <label className="mb-1 block text-xs font-medium text-[#4e5953] dark:text-[#9eb0a6]">
            {accountType === 'owner' ? 'Owner full name' : 'Full name'}
          </label>
          <input
            type="text"
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="e.g. Rohan Deshmukh"
            className="w-full rounded-lg border border-[#d6ddd8] bg-[#f7f7f5] px-3 py-2 text-sm text-[#141715] focus-visible:outline-2 focus-visible:outline-[#0f6b4b] dark:border-[#283530] dark:bg-[#18211e] dark:text-[#edf2ef] dark:focus-visible:outline-[#34d399]"
          />
          {errors.name && (
            <p className="mt-1 text-xs text-[#a62619] dark:text-[#ff948a]">{errors.name}</p>
          )}
        </div>

        <div>
          <label className="mb-1 block text-xs font-medium text-[#4e5953] dark:text-[#9eb0a6]">
            Mobile number
          </label>
          <input
            type="tel"
            required
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder="+91 98450 12345"
            className="w-full rounded-lg border border-[#d6ddd8] bg-[#f7f7f5] px-3 py-2 text-sm text-[#141715] focus-visible:outline-2 focus-visible:outline-[#0f6b4b] dark:border-[#283530] dark:bg-[#18211e] dark:text-[#edf2ef] dark:focus-visible:outline-[#34d399]"
          />
          {errors.phone && (
            <p className="mt-1 text-xs text-[#a62619] dark:text-[#ff948a]">{errors.phone}</p>
          )}
        </div>
      </div>

      <div>
        <label className="mb-1 block text-xs font-medium text-[#4e5953] dark:text-[#9eb0a6]">
          Email address
        </label>
        <input
          type="email"
          required
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="you@example.com"
          className="w-full rounded-lg border border-[#d6ddd8] bg-[#f7f7f5] px-3 py-2 text-sm text-[#141715] focus-visible:outline-2 focus-visible:outline-[#0f6b4b] dark:border-[#283530] dark:bg-[#18211e] dark:text-[#edf2ef] dark:focus-visible:outline-[#34d399]"
        />
        {errors.email && (
          <p className="mt-1 text-xs text-[#a62619] dark:text-[#ff948a]">{errors.email}</p>
        )}
      </div>

      {accountType === 'customer' ? (
        <div>
          <label className="mb-1 block text-xs font-medium text-[#4e5953] dark:text-[#9eb0a6]">
            Default delivery address
          </label>
          <input
            type="text"
            required
            value={address}
            onChange={(e) => setAddress(e.target.value)}
            placeholder="Flat / Street / Neighborhood, Bengaluru"
            className="w-full rounded-lg border border-[#d6ddd8] bg-[#f7f7f5] px-3 py-2 text-sm text-[#141715] focus-visible:outline-2 focus-visible:outline-[#0f6b4b] dark:border-[#283530] dark:bg-[#18211e] dark:text-[#edf2ef] dark:focus-visible:outline-[#34d399]"
          />
          {errors.address && (
            <p className="mt-1 text-xs text-[#a62619] dark:text-[#ff948a]">{errors.address}</p>
          )}
        </div>
      ) : (
        <>
          <div className="grid gap-3 sm:grid-cols-2">
            <div>
              <label className="mb-1 block text-xs font-medium text-[#4e5953] dark:text-[#9eb0a6]">
                Restaurant name
              </label>
              <input
                type="text"
                required
                value={restaurantName}
                onChange={(e) => setRestaurantName(e.target.value)}
                placeholder="e.g. Coastal Curry House"
                className="w-full rounded-lg border border-[#d6ddd8] bg-[#f7f7f5] px-3 py-2 text-sm text-[#141715] focus-visible:outline-2 focus-visible:outline-[#0f6b4b] dark:border-[#283530] dark:bg-[#18211e] dark:text-[#edf2ef] dark:focus-visible:outline-[#34d399]"
              />
              {errors.restaurantName && (
                <p className="mt-1 text-xs text-[#a62619] dark:text-[#ff948a]">
                  {errors.restaurantName}
                </p>
              )}
            </div>
            <div>
              <label className="mb-1 block text-xs font-medium text-[#4e5953] dark:text-[#9eb0a6]">
                Primary cuisine
              </label>
              <input
                type="text"
                required
                value={cuisine}
                onChange={(e) => setCuisine(e.target.value)}
                placeholder="e.g. Mangalorean Seafood"
                className="w-full rounded-lg border border-[#d6ddd8] bg-[#f7f7f5] px-3 py-2 text-sm text-[#141715] focus-visible:outline-2 focus-visible:outline-[#0f6b4b] dark:border-[#283530] dark:bg-[#18211e] dark:text-[#edf2ef] dark:focus-visible:outline-[#34d399]"
              />
              {errors.cuisine && (
                <p className="mt-1 text-xs text-[#a62619] dark:text-[#ff948a]">{errors.cuisine}</p>
              )}
            </div>
          </div>

          <div className="grid gap-3 sm:grid-cols-3">
            <div>
              <label className="mb-1 block text-xs font-medium text-[#4e5953] dark:text-[#9eb0a6]">
                Area
              </label>
              <input
                type="text"
                required
                value={area}
                onChange={(e) => setArea(e.target.value)}
                placeholder="Indiranagar"
                className="w-full rounded-lg border border-[#d6ddd8] bg-[#f7f7f5] px-3 py-2 text-sm text-[#141715] focus-visible:outline-2 focus-visible:outline-[#0f6b4b] dark:border-[#283530] dark:bg-[#18211e] dark:text-[#edf2ef] dark:focus-visible:outline-[#34d399]"
              />
              {errors.area && (
                <p className="mt-1 text-xs text-[#a62619] dark:text-[#ff948a]">{errors.area}</p>
              )}
            </div>
            <div>
              <label className="mb-1 block text-xs font-medium text-[#4e5953] dark:text-[#9eb0a6]">
                Avg. delivery (min)
              </label>
              <input
                type="number"
                min={10}
                max={120}
                required
                value={deliveryTimeMins}
                onChange={(e) => setDeliveryTimeMins(e.target.value)}
                className="w-full rounded-lg border border-[#d6ddd8] bg-[#f7f7f5] px-3 py-2 text-sm text-[#141715] focus-visible:outline-2 focus-visible:outline-[#0f6b4b] dark:border-[#283530] dark:bg-[#18211e] dark:text-[#edf2ef] dark:focus-visible:outline-[#34d399]"
              />
            </div>
            <div>
              <label className="mb-1 block text-xs font-medium text-[#4e5953] dark:text-[#9eb0a6]">
                Min. order (₹)
              </label>
              <input
                type="number"
                min={0}
                max={5000}
                required
                value={minOrder}
                onChange={(e) => setMinOrder(e.target.value)}
                className="w-full rounded-lg border border-[#d6ddd8] bg-[#f7f7f5] px-3 py-2 text-sm text-[#141715] focus-visible:outline-2 focus-visible:outline-[#0f6b4b] dark:border-[#283530] dark:bg-[#18211e] dark:text-[#edf2ef] dark:focus-visible:outline-[#34d399]"
              />
            </div>
          </div>

          <div>
            <label className="mb-1 block text-xs font-medium text-[#4e5953] dark:text-[#9eb0a6]">
              Kitchen description
            </label>
            <input
              type="text"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Signature specialties, sourcing, or preparation notes"
              className="w-full rounded-lg border border-[#d6ddd8] bg-[#f7f7f5] px-3 py-2 text-sm text-[#141715] focus-visible:outline-2 focus-visible:outline-[#0f6b4b] dark:border-[#283530] dark:bg-[#18211e] dark:text-[#edf2ef] dark:focus-visible:outline-[#34d399]"
            />
          </div>
        </>
      )}

      <div className="grid gap-3 sm:grid-cols-2">
        <div>
          <label className="mb-1 block text-xs font-medium text-[#4e5953] dark:text-[#9eb0a6]">
            Password
          </label>
          <input
            type="password"
            required
            minLength={6}
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="Minimum 6 characters"
            className="w-full rounded-lg border border-[#d6ddd8] bg-[#f7f7f5] px-3 py-2 text-sm text-[#141715] focus-visible:outline-2 focus-visible:outline-[#0f6b4b] dark:border-[#283530] dark:bg-[#18211e] dark:text-[#edf2ef] dark:focus-visible:outline-[#34d399]"
          />
          {errors.password && (
            <p className="mt-1 text-xs text-[#a62619] dark:text-[#ff948a]">{errors.password}</p>
          )}
        </div>

        <div>
          <label className="mb-1 block text-xs font-medium text-[#4e5953] dark:text-[#9eb0a6]">
            Confirm password
          </label>
          <input
            type="password"
            required
            minLength={6}
            value={confirmPassword}
            onChange={(e) => setConfirmPassword(e.target.value)}
            placeholder="Re-enter password"
            className="w-full rounded-lg border border-[#d6ddd8] bg-[#f7f7f5] px-3 py-2 text-sm text-[#141715] focus-visible:outline-2 focus-visible:outline-[#0f6b4b] dark:border-[#283530] dark:bg-[#18211e] dark:text-[#edf2ef] dark:focus-visible:outline-[#34d399]"
          />
        </div>
      </div>

      <label className="flex items-start gap-2.5 text-xs text-[#4e5953] dark:text-[#9eb0a6]">
        <input
          type="checkbox"
          checked={consent}
          onChange={(e) => setConsent(e.target.checked)}
          className="mt-0.5 h-4 w-4 rounded border-[#d6ddd8] text-[#0f6b4b] focus:ring-[#0f6b4b]"
        />
        <span>
          I agree to CraveLane order fulfillment, kitchen hygiene, and account policies.
        </span>
      </label>

      <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
        <button
          type="submit"
          className="rounded-lg bg-[#0f6b4b] px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-[#0b543b] whitespace-nowrap shrink-0 dark:bg-[#34d399] dark:text-[#091510] dark:hover:bg-[#4ade80]"
        >
          {accountType === 'owner'
            ? 'Register kitchen & owner login'
            : 'Create customer account'}
        </button>

        {onSwitchToLogin && (
          <button
            type="button"
            onClick={onSwitchToLogin}
            className="text-xs font-medium text-[#0f6b4b] hover:underline whitespace-nowrap shrink-0 dark:text-[#34d399]"
          >
            Already have an account? Sign in
          </button>
        )}
      </div>
    </form>
  );
}
