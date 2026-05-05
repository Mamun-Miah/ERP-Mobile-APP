// ─── HelloKhata Types ──────────────────────────────────────────────

export type TabId = 'home' | 'transactions' | 'parties' | 'inventory' | 'more';

export type ScreenId =
  | 'splash'
  | 'login'
  | 'otp'
  | 'create-account'
  | 'category-picker'
  | 'home'
  | 'transactions'
  | 'add-sale'
  | 'add-purchase'
  | 'payment-in'
  | 'payment-out'
  | 'expense'
  | 'other-income'
  | 'sale-return'
  | 'purchase-return'
  | 'transaction-detail'
  | 'parties'
  | 'add-party'
  | 'party-profile'
  | 'party-ledger'
  | 'inventory'
  | 'add-item'
  | 'item-detail'
  | 'more'
  | 'settings'
  | 'accounts'
  | 'add-account'
  | 'reports'
  | 'staff'
  | 'subscription'
  | 'reminders'
  | 'transaction-type-sheet'
  | 'invoice-preview'
  | 'add-reminder'
  | 'add-staff'
  | 'edit-profile'
  | 'export-data'
  | 'help-support'
  | 'about'
  | 'import-data'
  | 'category-management'
  | 'greeting-cards'
  | 'currency-converter'
  | 'data-backup';

export type PartyType = 'customer' | 'supplier' | 'both';
export type BalanceDirection = 'to_receive' | 'to_give';
export type TransactionType = 'sale' | 'purchase' | 'sale_return' | 'purchase_return' | 'payment_in' | 'payment_out' | 'expense' | 'other_income';
export type AccountType = 'cash' | 'bank' | 'mobile_wallet';
export type PaymentMode = 'cash' | 'bank' | 'mobile_wallet';

export interface User {
  id: string;
  phone: string;
  name: string;
  email?: string;
  avatarUrl?: string;
}

export interface Business {
  id: string;
  name: string;
  category: string;
  logoUrl?: string;
  currency: string;
  timezone: string;
  address?: string;
}

export interface Party {
  id: string;
  businessId: string;
  name: string;
  phone?: string;
  type: PartyType;
  address?: string;
  imageUrl?: string;
  openingBalance: number;
  balanceDirection: BalanceDirection;
  balanceDate?: string;
  createdAt: string;
  updatedAt: string;
}

export interface Item {
  id: string;
  businessId: string;
  name: string;
  shortCode?: string;
  categoryId?: string;
  categoryName?: string;
  unitId?: string;
  unitName?: string;
  salePrice: number;
  purchasePrice: number;
  openingStock: number;
  currentStock: number;
  lowStockAlert: boolean;
  lowStockThreshold: number;
  imageUrl?: string;
  description?: string;
  isActive: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface Account {
  id: string;
  businessId: string;
  name: string;
  type: AccountType;
  accountNumber?: string;
  bankName?: string;
  balance: number;
  isActive: boolean;
  createdAt: string;
}

export interface Transaction {
  id: string;
  businessId: string;
  type: TransactionType;
  number?: string;
  date: string;
  partyId?: string;
  partyName?: string;
  accountId?: string;
  accountName?: string;
  subtotal: number;
  discountAmount: number;
  taxAmount: number;
  additionalCharges: number;
  totalAmount: number;
  paidAmount: number;
  balanceDue: number;
  paymentMode?: PaymentMode;
  notes?: string;
  status: string;
  lines: TransactionLine[];
  createdAt: string;
  updatedAt: string;
}

export interface TransactionLine {
  id: string;
  transactionId: string;
  itemId?: string;
  itemName: string;
  quantity: number;
  unit?: string;
  rate: number;
  discountPercent: number;
  discountAmount: number;
  total: number;
}

export interface Category {
  id: string;
  businessId: string;
  name: string;
  type: string;
}

export interface Unit {
  id: string;
  businessId: string;
  name: string;
  shortName: string;
}

export interface ChatMessage {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  actionType?: string;
  actionData?: Record<string, unknown>;
  isConfirmed: boolean;
  timestamp: Date;
}

export interface DashboardStats {
  toReceive: number;
  toGive: number;
  salesThisMonth: number;
  purchaseThisMonth: number;
  expenseThisMonth: number;
  totalBalance: number;
}

export interface CashflowData {
  date: string;
  moneyIn: number;
  moneyOut: number;
}
