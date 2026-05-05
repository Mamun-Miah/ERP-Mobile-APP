// ─── HelloKhata Constants ──────────────────────────────────────────

export const BUSINESS_CATEGORIES = [
  'Agriculture',
  'Auto / Parts',
  'Bakery',
  'Beauty Parlour',
  'Cable Operator',
  'Catering',
  'Clothing',
  'Computer Services',
  'Construction',
  'Consulting',
  'Cosmetics',
  'Dairy Products',
  'Education',
  'Electronics',
  'Fashion Accessories',
  'Financial Services',
  'Fishing',
  'Food and Beverages',
  'Footwear',
  'Fresh House',
  'Fruits and Vegetables',
  'Furniture',
  'Garage',
  'General Stores / Kirana',
  'Gift and Toys',
  'Handicrafts',
  'Hardware',
  'Hostel',
  'Hotel',
  'Information Technology',
  'Jewellery',
  'Kawadi / Scrap',
  'Kitchen Utensils',
  'Laundry',
  'Maintenance Services',
  'Medical and Healthcare',
  'Mill',
  'Mobile and Accessories',
  'Music',
  'Non Profit',
  'Nursery',
  'Online',
  'Others',
  'Personal',
  'Petroleum',
  'Pet Stores',
  'Photo Studio',
  'Pooja Bhandar',
  'Poultry',
  'Printing',
  'Restaurant and Cafe',
  'Salon',
  'Security Services',
  'Sports and Fitness',
  'Stationery',
  'Street Foods',
  'Sweet Shop',
  'Tailoring',
  'Textiles',
  'Tours and Travel',
  'Transportation',
  'Veterinary',
  'Waste Collection',
  'Water Jars',
] as const;

export const CATEGORY_ICONS: Record<string, string> = {
  'Agriculture': '🌾',
  'Auto / Parts': '🔧',
  'Bakery': '🍞',
  'Beauty Parlour': '💇',
  'Cable Operator': '📺',
  'Catering': '🍽️',
  'Clothing': '👔',
  'Computer Services': '💻',
  'Construction': '🏗️',
  'Consulting': '📋',
  'Cosmetics': '💄',
  'Dairy Products': '🥛',
  'Education': '📚',
  'Electronics': '📱',
  'Fashion Accessories': '💍',
  'Financial Services': '🏦',
  'Fishing': '🎣',
  'Food and Beverages': '🍔',
  'Footwear': '👟',
  'Fresh House': '🏠',
  'Fruits and Vegetables': '🥬',
  'Furniture': '🛋️',
  'Garage': '🔩',
  'General Stores / Kirana': '🏪',
  'Gift and Toys': '🎁',
  'Handicrafts': '🎨',
  'Hardware': '🛠️',
  'Hostel': '🏨',
  'Hotel': '🏨',
  'Information Technology': '💻',
  'Jewellery': '💎',
  'Kawadi / Scrap': '♻️',
  'Kitchen Utensils': '🍳',
  'Laundry': '👕',
  'Maintenance Services': '🔧',
  'Medical and Healthcare': '🏥',
  'Mill': '🏭',
  'Mobile and Accessories': '📱',
  'Music': '🎵',
  'Non Profit': '🤝',
  'Nursery': '🌱',
  'Online': '🌐',
  'Others': '📦',
  'Personal': '👤',
  'Petroleum': '⛽',
  'Pet Stores': '🐾',
  'Photo Studio': '📷',
  'Pooja Bhandar': '🪔',
  'Poultry': '🐔',
  'Printing': '🖨️',
  'Restaurant and Cafe': '☕',
  'Salon': '✂️',
  'Security Services': '🛡️',
  'Sports and Fitness': '⚽',
  'Stationery': '✏️',
  'Street Foods': '🌮',
  'Sweet Shop': '🍬',
  'Tailoring': '🧵',
  'Textiles': '🧶',
  'Tours and Travel': '✈️',
  'Transportation': '🚛',
  'Veterinary': '🐕',
  'Waste Collection': '🗑️',
  'Water Jars': '💧',
};

export const TRANSACTION_TYPE_LABELS: Record<string, string> = {
  sale: 'Sale',
  purchase: 'Purchase',
  sale_return: 'Sales Return',
  purchase_return: 'Purchase Return',
  payment_in: 'Payment In',
  payment_out: 'Payment Out',
  expense: 'Expense',
  other_income: 'Other Income',
};

export const TRANSACTION_TYPE_COLORS: Record<string, string> = {
  sale: 'text-emerald-600',
  purchase: 'text-orange-600',
  sale_return: 'text-red-500',
  purchase_return: 'text-amber-600',
  payment_in: 'text-emerald-600',
  payment_out: 'text-red-500',
  expense: 'text-red-500',
  other_income: 'text-emerald-600',
};

export const TRANSACTION_TYPE_BG: Record<string, string> = {
  sale: 'bg-emerald-50',
  purchase: 'bg-orange-50',
  sale_return: 'bg-red-50',
  purchase_return: 'bg-amber-50',
  payment_in: 'bg-emerald-50',
  payment_out: 'bg-red-50',
  expense: 'bg-red-50',
  other_income: 'bg-emerald-50',
};

export const DEFAULT_UNITS = [
  { name: 'Piece', shortName: 'pcs' },
  { name: 'Kilogram', shortName: 'kg' },
  { name: 'Gram', shortName: 'g' },
  { name: 'Liter', shortName: 'ltr' },
  { name: 'Milliliter', shortName: 'ml' },
  { name: 'Meter', shortName: 'm' },
  { name: 'Feet', shortName: 'ft' },
  { name: 'Box', shortName: 'box' },
  { name: 'Packet', shortName: 'pkt' },
  { name: 'Dozen', shortName: 'dz' },
  { name: 'Set', shortName: 'set' },
  { name: 'Bag', shortName: 'bag' },
  { name: 'Bottle', shortName: 'btl' },
  { name: 'Pair', shortName: 'pair' },
  { name: 'Carton', shortName: 'ctn' },
];

export const EXPENSE_CATEGORIES = [
  'Rent',
  'Salary',
  'Electricity',
  'Water',
  'Internet',
  'Transport',
  'Food',
  'Maintenance',
  'Marketing',
  'Packaging',
  'Insurance',
  'Tax',
  'Office Supplies',
  'Other',
];

export const INCOME_CATEGORIES = [
  'Interest',
  'Commission',
  'Rental Income',
  'Discount Received',
  'Other Income',
];

export const CURRENCY_SYMBOL = 'Tk';
export const CURRENCY_NAME = 'Taka';

export function formatAmount(minorUnits: number): string {
  const major = minorUnits / 100;
  return `${CURRENCY_SYMBOL} ${major.toLocaleString('en-BD', { minimumFractionDigits: 0, maximumFractionDigits: 2 })}`;
}

export function formatAmountShort(minorUnits: number): string {
  const major = minorUnits / 100;
  if (major >= 100000) {
    return `${CURRENCY_SYMBOL} ${(major / 1000).toFixed(1)}K`;
  }
  return `${CURRENCY_SYMBOL} ${major.toLocaleString('en-BD', { minimumFractionDigits: 0, maximumFractionDigits: 0 })}`;
}

export function toMinorUnits(major: number): number {
  return Math.round(major * 100);
}

export function toMajorUnits(minor: number): number {
  return minor / 100;
}

export const SHORTCUT_ITEMS = [
  { id: 'add-party', label: 'Add Party', icon: 'UserPlus', color: 'bg-violet-100 text-violet-700' },
  { id: 'add-sale', label: 'Sales Invoice', icon: 'Receipt', color: 'bg-emerald-100 text-emerald-700' },
  { id: 'payment-in', label: 'Payment In', icon: 'ArrowDownLeft', color: 'bg-green-100 text-green-700' },
  { id: 'payment-out', label: 'Payment Out', icon: 'ArrowUpRight', color: 'bg-red-100 text-red-700' },
  { id: 'add-purchase', label: 'Purchase', icon: 'ShoppingBag', color: 'bg-orange-100 text-orange-700' },
  { id: 'add-item', label: 'Add Item', icon: 'Package', color: 'bg-sky-100 text-sky-700' },
  { id: 'expense', label: 'Expense', icon: 'Wallet', color: 'bg-rose-100 text-rose-700' },
];

export const AI_SUGGESTED_COMMANDS = [
  'Sell 5 Mum Water to Naime, received Tk 100 cash',
  'Add 50 LTR Mum Water purchase price 22 sale price 30',
  "Show this month's profit",
  'Who owes me money?',
  'Remind me tomorrow to collect payment from Ram',
  'Add Rahim as customer, opening balance Tk 5000 to receive',
];
