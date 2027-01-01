export const BLOCKS = ['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H', 'I', 'J', 'K', 'L', 'M'];

export const BHK_OPTIONS = ['1BHK', '2BHK', '3BHK'];

export const FURNISHING_OPTIONS = ['Unfurnished', 'Semi-furnished', 'Fully furnished'];

export const TENANT_OPTIONS = ['Bachelor/IT', 'Student', 'Family'];

export const RENT_RANGES = [
  { id: 'all', label: 'Any rent', min: 0, max: Infinity },
  { id: 'under-12k', label: 'Under ₹12,000', min: 0, max: 11999 },
  { id: '12k-18k', label: '₹12,000 – ₹18,000', min: 12000, max: 18000 },
  { id: '18k-25k', label: '₹18,000 – ₹25,000', min: 18001, max: 25000 },
  { id: 'above-25k', label: 'Above ₹25,000', min: 25001, max: Infinity },
];

export const AMENITY_OPTIONS = [
  'Balcony',
  'Lift',
  '24x7 Security',
  'Power Backup',
  'Modular Kitchen',
  'Wardrobes',
  'AC in Bedrooms',
  'Covered Parking',
  'Park View',
  'Geyser',
  'Washing Machine',
  'Wi-Fi Ready',
];

export const DEFAULT_FALLBACK_IMAGE = '/images/living-minimal.jpg';

export function formatINR(amount) {
  if (amount == null || Number.isNaN(Number(amount))) return '₹0';
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(Number(amount));
}

export function formatDate(dateStr) {
  if (!dateStr) return 'Immediate';
  const parsed = new Date(dateStr + 'T00:00:00');
  if (Number.isNaN(parsed.getTime())) return dateStr;
  return parsed.toLocaleDateString('en-IN', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  });
}

export function getOrdinal(num) {
  const n = Number(num);
  if (Number.isNaN(n)) return '';
  if (n === 0) return 'Ground';
  const s = ['th', 'st', 'nd', 'rd'];
  const v = n % 100;
  return n + (s[(v - 20) % 10] || s[v] || s[0]);
}

export function buildWhatsAppUrl(flat) {
  const digits = String(flat.ownerPhone || '').replace(/\D/g, '').slice(-10);
  const message = `Hi ${flat.ownerName || ''}, I saw your ${flat.bhk} flat in Block ${flat.block}, Shapoorji Sukhobrishti (${formatINR(flat.rent)}/mo) on Sukhobrishti Flat Finder. Is it still available for a visit?`.trim();
  return `https://wa.me/91${digits}?text=${encodeURIComponent(message)}`;
}

export function buildCallUrl(phone) {
  const digits = String(phone || '').replace(/\D/g, '').slice(-10);
  return `tel:+91${digits}`;
}

export function formatPhoneDisplay(phone) {
  const digits = String(phone || '').replace(/\D/g, '').slice(-10);
  if (digits.length !== 10) return phone || '';
  return `+91 ${digits.slice(0, 5)} ${digits.slice(5)}`;
}
