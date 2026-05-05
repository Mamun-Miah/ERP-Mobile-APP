import { useCallback } from 'react';

// ─── HelloKhata i18n System ──────────────────────────────────────────

export type Language = 'en' | 'bn';

type TranslationKeys = {
  // Greetings
  greeting_morning: string;
  greeting_afternoon: string;
  greeting_evening: string;
  greeting_night: string;

  // Tab labels
  tab_home: string;
  tab_transactions: string;
  tab_parties: string;
  tab_inventory: string;
  tab_more: string;

  // Common actions
  save: string;
  cancel: string;
  delete: string;
  edit: string;
  add: string;
  search: string;
  filter: string;
  back: string;
  done: string;
  close: string;
  confirm: string;

  // Currency labels
  currency_taka: string;
  currency_symbol: string;
  total: string;
  subtotal: string;
  discount: string;
  tax: string;
  due: string;
  paid: string;
  balance: string;

  // Transaction types
  sale: string;
  purchase: string;
  sale_return: string;
  purchase_return: string;
  payment_in: string;
  payment_out: string;
  expense: string;
  other_income: string;

  // Reports
  reports: string;
  overview: string;
  sales_tab: string;
  purchase_tab: string;
  cash_flow: string;
  revenue: string;
  expenses: string;
  net_profit: string;
  monthly_trend: string;
  top_customers: string;
  top_suppliers: string;
  total_sales: string;
  total_purchases: string;
  cash_in: string;
  cash_out: string;
  account_balances: string;
  cash: string;
  bank: string;
  mobile_wallet: string;

  // Transactions screen
  transactions: string;
  net: string;
  this_month: string;
  vs_last_month: string;
  search_transactions: string;
  search_results: string;
  results: string;
  all: string;

  // Subscription
  subscription: string;
  current_plan: string;
  free: string;
  pro: string;
  enterprise: string;
  per_month: string;
  forever: string;
  upgrade: string;
  most_popular: string;
  feature_comparison: string;
  feature: string;

  // Settings
  settings: string;
  language: string;
  english: string;
  bengali: string;
  transaction_settings: string;
  party_settings: string;
  item_settings: string;
  invoice_settings: string;
  app_settings: string;

  // Time
  just_now: string;
  minutes_ago: string;
  hours_ago: string;
  yesterday: string;
  days_ago: string;
};

const translations: Record<Language, TranslationKeys> = {
  en: {
    // Greetings
    greeting_morning: 'Good Morning',
    greeting_afternoon: 'Good Afternoon',
    greeting_evening: 'Good Evening',
    greeting_night: 'Good Night',

    // Tab labels
    tab_home: 'Home',
    tab_transactions: 'Transactions',
    tab_parties: 'Parties',
    tab_inventory: 'Inventory',
    tab_more: 'More',

    // Common actions
    save: 'Save',
    cancel: 'Cancel',
    delete: 'Delete',
    edit: 'Edit',
    add: 'Add',
    search: 'Search',
    filter: 'Filter',
    back: 'Back',
    done: 'Done',
    close: 'Close',
    confirm: 'Confirm',

    // Currency labels
    currency_taka: 'Taka',
    currency_symbol: 'Tk',
    total: 'Total',
    subtotal: 'Subtotal',
    discount: 'Discount',
    tax: 'Tax',
    due: 'Due',
    paid: 'Paid',
    balance: 'Balance',

    // Transaction types
    sale: 'Sale',
    purchase: 'Purchase',
    sale_return: 'Sales Return',
    purchase_return: 'Purchase Return',
    payment_in: 'Payment In',
    payment_out: 'Payment Out',
    expense: 'Expense',
    other_income: 'Other Income',

    // Reports
    reports: 'Reports',
    overview: 'Overview',
    sales_tab: 'Sales',
    purchase_tab: 'Purchases',
    cash_flow: 'Cash Flow',
    revenue: 'Revenue',
    expenses: 'Expenses',
    net_profit: 'Net Profit',
    monthly_trend: 'Monthly Trend',
    top_customers: 'Top Customers',
    top_suppliers: 'Top Suppliers',
    total_sales: 'Total Sales',
    total_purchases: 'Total Purchases',
    cash_in: 'Cash In',
    cash_out: 'Cash Out',
    account_balances: 'Account Balances',
    cash: 'Cash',
    bank: 'Bank',
    mobile_wallet: 'Mobile Wallet',

    // Transactions screen
    transactions: 'Transactions',
    net: 'Net',
    this_month: 'This Month',
    vs_last_month: 'vs last month',
    search_transactions: 'Search transactions...',
    search_results: 'Search results',
    results: 'results',
    all: 'All',

    // Subscription
    subscription: 'Subscription',
    current_plan: 'Current Plan',
    free: 'Free',
    pro: 'Pro',
    enterprise: 'Enterprise',
    per_month: '/month',
    forever: 'forever',
    upgrade: 'Upgrade',
    most_popular: 'Most Popular',
    feature_comparison: 'Feature Comparison',
    feature: 'Feature',

    // Settings
    settings: 'Settings',
    language: 'Language',
    english: 'English',
    bengali: 'Bengali',
    transaction_settings: 'Transaction Settings',
    party_settings: 'Party Settings',
    item_settings: 'Item Settings',
    invoice_settings: 'Invoice Settings',
    app_settings: 'App Settings',

    // Time
    just_now: 'just now',
    minutes_ago: 'min ago',
    hours_ago: 'h ago',
    yesterday: 'Yesterday',
    days_ago: 'days ago',
  },
  bn: {
    // Greetings
    greeting_morning: 'সুপ্রভাত',
    greeting_afternoon: 'শুভ দুপুর',
    greeting_evening: 'শুভ সন্ধ্যা',
    greeting_night: 'শুভ রাত্রি',

    // Tab labels
    tab_home: 'হোম',
    tab_transactions: 'লেনদেন',
    tab_parties: 'পার্টি',
    tab_inventory: 'ইনভেন্টরি',
    tab_more: 'আরও',

    // Common actions
    save: 'সংরক্ষণ',
    cancel: 'বাতিল',
    delete: 'মুছুন',
    edit: 'সম্পাদনা',
    add: 'যোগ করুন',
    search: 'খুঁজুন',
    filter: 'ফিল্টার',
    back: 'ফিরুন',
    done: 'সম্পন্ন',
    close: 'বন্ধ',
    confirm: 'নিশ্চিত',

    // Currency labels
    currency_taka: 'টাকা',
    currency_symbol: '৳',
    total: 'মোট',
    subtotal: 'উপমোট',
    discount: 'ডিসকাউন্ট',
    tax: 'ট্যাক্স',
    due: 'বাকি',
    paid: 'পরিশোধিত',
    balance: 'ব্যালেন্স',

    // Transaction types
    sale: 'বিক্রয়',
    purchase: 'ক্রয়',
    sale_return: 'বিক্রয় ফেরত',
    purchase_return: 'ক্রয় ফেরত',
    payment_in: 'প্রাপ্তি',
    payment_out: 'পরিশোধ',
    expense: 'খরচ',
    other_income: 'অন্যান্য আয়',

    // Reports
    reports: 'রিপোর্ট',
    overview: 'সারসংক্ষেপ',
    sales_tab: 'বিক্রয়',
    purchase_tab: 'ক্রয়',
    cash_flow: 'নগদ প্রবাহ',
    revenue: 'আয়',
    expenses: 'খরচ',
    net_profit: 'নিট মুনাফা',
    monthly_trend: 'মাসিক প্রবণতা',
    top_customers: 'শীর্ষ গ্রাহক',
    top_suppliers: 'শীর্ষ সরবরাহকারী',
    total_sales: 'মোট বিক্রয়',
    total_purchases: 'মোট ক্রয়',
    cash_in: 'নগদ আয়',
    cash_out: 'নগদ খরচ',
    account_balances: 'হিসাবের ব্যালেন্স',
    cash: 'নগদ',
    bank: 'ব্যাংক',
    mobile_wallet: 'মোবাইল ওয়ালেট',

    // Transactions screen
    transactions: 'লেনদেন',
    net: 'নিট',
    this_month: 'এই মাসে',
    vs_last_month: 'গত মাসের তুলনায়',
    search_transactions: 'লেনদেন খুঁজুন...',
    search_results: 'অনুসন্ধান ফলাফল',
    results: 'ফলাফল',
    all: 'সব',

    // Subscription
    subscription: 'সাবস্ক্রিপশন',
    current_plan: 'বর্তমান প্ল্যান',
    free: 'ফ্রি',
    pro: 'প্রো',
    enterprise: 'এন্টারপ্রাইজ',
    per_month: '/মাস',
    forever: 'চিরকাল',
    upgrade: 'আপগ্রেড',
    most_popular: 'সবচেয়ে জনপ্রিয়',
    feature_comparison: 'বৈশিষ্ট্য তুলনা',
    feature: 'বৈশিষ্ট্য',

    // Settings
    settings: 'সেটিংস',
    language: 'ভাষা',
    english: 'ইংরেজি',
    bengali: 'বাংলা',
    transaction_settings: 'লেনদেন সেটিংস',
    party_settings: 'পার্টি সেটিংস',
    item_settings: 'আইটেম সেটিংস',
    invoice_settings: 'ইনভয়েস সেটিংস',
    app_settings: 'অ্যাপ সেটিংস',

    // Time
    just_now: 'এইমাত্র',
    minutes_ago: 'মিনিট আগে',
    hours_ago: 'ঘণ্টা আগে',
    yesterday: 'গতকাল',
    days_ago: 'দিন আগে',
  },
};

export type TranslationKey = keyof TranslationKeys;

export function t(key: TranslationKey, lang: Language = 'en'): string {
  return translations[lang]?.[key] ?? translations.en[key] ?? key;
}

export function useTranslation() {
  const lang = useAppStore((s) => s.language);
  const translate = useCallback((key: TranslationKey) => t(key, lang), [lang]);
  return { t: translate, lang };
}

// Need to import useAppStore here - circular dependency avoided since store doesn't import i18n
import { useAppStore } from './store';
