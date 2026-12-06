import {
  CustomerRegistrationInput,
  NewMenuItemInput,
  OwnerRegistrationInput,
  User,
  ValidationErrors,
} from '../types/delivery';

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function normalizeEmail(email: string): string {
  return email.trim().toLowerCase();
}

export function normalizePhoneKey(phone: string): string {
  const digits = phone.replace(/\D/g, '');
  if (digits.length === 12 && digits.startsWith('91')) {
    return digits.slice(2);
  }
  return digits;
}

export function validateEmail(email: string): string | null {
  const trimmed = email.trim();
  if (!trimmed) return 'Email address is required.';
  if (!EMAIL_RE.test(trimmed)) return 'Enter a valid email address.';
  return null;
}

export function validatePhone(phone: string): string | null {
  const trimmed = phone.trim();
  if (!trimmed) return 'Phone number is required.';
  const digits = trimmed.replace(/\D/g, '');
  if (digits.length < 10 || digits.length > 13) {
    return 'Enter a 10-digit mobile number (with optional country code).';
  }
  return null;
}

export function validatePassword(
  password: string,
  confirmPassword?: string
): string | null {
  if (password.length < 6) {
    return 'Password must be at least 6 characters.';
  }
  if (confirmPassword !== undefined && password !== confirmPassword) {
    return 'Passwords do not match.';
  }
  return null;
}

export function validateCustomerRegistration(
  input: CustomerRegistrationInput,
  existingUsers: User[]
): ValidationErrors {
  const errors: ValidationErrors = {};

  if (!input.name.trim() || input.name.trim().length < 2) {
    errors.name = 'Enter your full name (at least 2 characters).';
  }

  const emailErr = validateEmail(input.email);
  if (emailErr) {
    errors.email = emailErr;
  } else {
    const normalized = normalizeEmail(input.email);
    const duplicateEmail = existingUsers.some(
      (u) => normalizeEmail(u.email) === normalized || normalizeEmail(u.user) === normalized
    );
    if (duplicateEmail) {
      errors.email = 'An account with this email already exists.';
    }
  }

  const phoneErr = validatePhone(input.phone);
  if (phoneErr) {
    errors.phone = phoneErr;
  } else {
    const phoneKey = normalizePhoneKey(input.phone);
    const duplicatePhone = existingUsers.some(
      (u) => normalizePhoneKey(u.phone) === phoneKey
    );
    if (duplicatePhone) {
      errors.phone = 'An account with this phone number already exists.';
    }
  }

  if (!input.address.trim() || input.address.trim().length < 8) {
    errors.address = 'Enter a complete delivery address (at least 8 characters).';
  }

  const pwErr = validatePassword(input.password, input.confirmPassword);
  if (pwErr) {
    errors.password = pwErr;
  }

  if (input.consent === false) {
    errors.consent = 'Please accept the delivery terms to continue.';
  }

  return errors;
}

export function validateOwnerRegistration(
  input: OwnerRegistrationInput,
  existingUsers: User[]
): ValidationErrors {
  const errors: ValidationErrors = {};

  if (!input.name.trim() || input.name.trim().length < 2) {
    errors.name = 'Owner name must be at least 2 characters.';
  }

  const emailErr = validateEmail(input.email);
  if (emailErr) {
    errors.email = emailErr;
  } else {
    const normalized = normalizeEmail(input.email);
    const duplicateEmail = existingUsers.some(
      (u) => normalizeEmail(u.email) === normalized || normalizeEmail(u.user) === normalized
    );
    if (duplicateEmail) {
      errors.email = 'An account with this email already exists.';
    }
  }

  const phoneErr = validatePhone(input.phone);
  if (phoneErr) {
    errors.phone = phoneErr;
  }

  if (!input.restaurantName.trim() || input.restaurantName.trim().length < 2) {
    errors.restaurantName = 'Enter your restaurant name.';
  }
  if (!input.cuisine.trim()) {
    errors.cuisine = 'Specify your primary cuisine (e.g. South Indian, Pizza).';
  }
  if (!input.area.trim()) {
    errors.area = 'Enter neighborhood or area (e.g. Indiranagar).';
  }

  const eta = Number(input.deliveryTimeMins);
  if (!Number.isFinite(eta) || eta < 10 || eta > 120) {
    errors.deliveryTimeMins = 'Delivery estimate must be between 10 and 120 minutes.';
  }

  const minOrd = Number(input.minOrder);
  if (!Number.isFinite(minOrd) || minOrd < 0 || minOrd > 5000) {
    errors.minOrder = 'Minimum order must be between ₹0 and ₹5,000.';
  }

  const pwErr = validatePassword(input.password, input.confirmPassword);
  if (pwErr) {
    errors.password = pwErr;
  }

  if (input.consent === false) {
    errors.consent = 'Please accept the kitchen partner terms.';
  }

  return errors;
}

export function validateNewMenuItem(input: NewMenuItemInput): ValidationErrors {
  const errors: ValidationErrors = {};

  if (!input.name.trim() || input.name.trim().length < 2) {
    errors.name = 'Dish name must be at least 2 characters.';
  }
  if (!input.category.trim()) {
    errors.category = 'Category is required (e.g. Mains, Starters, Desserts).';
  }
  if (!input.description.trim() || input.description.trim().length < 6) {
    errors.description = 'Add a short appetizing description (at least 6 characters).';
  }

  const price = Number(input.price);
  if (!Number.isFinite(price) || price <= 0 || price > 25000) {
    errors.price = 'Price must be between ₹1 and ₹25,000.';
  }

  const prep = Number(input.prepTimeMins);
  if (!Number.isFinite(prep) || prep < 3 || prep > 120) {
    errors.prepTimeMins = 'Prep time must be between 3 and 120 minutes.';
  }

  return errors;
}
