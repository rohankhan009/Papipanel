export const ADMIN_USERS = [
  {
    id: 'admin_001',
    username: 'papiatma',
    password: 'Papia@PAPI2024!',
    role: 'super_admin',
    twoFAEnabled: false,
    twoFASecret: '',
  },
  {
    id: 'admin_002',
    username: 'admin',
    password: 'admin123',
    role: 'admin',
    twoFAEnabled: false,
    twoFASecret: '',
  },
];

export const FIREBASE_PROJECTS = [
  {
    id: 'papiatma',
    name: 'Papiatma Main',
    url: 'https://papiatma-7203f-default-rtdb.firebaseio.com',
    apiKey: '***',
    active: true,
  },
];

export const TELEGRAM_CONFIG = {
  botToken: '7617074030:AAFKz2Dn8Fz1GzKzKzKzKzKzKzKzKzKzKzK',
  chatId: '8922842091',
};

export const BANK_DATABASE = [
  { name: 'HDFC Bank', pattern: /HDFC/i, type: 'bank' },
  { name: 'SBI', pattern: /SBI|State Bank/i, type: 'bank' },
  { name: 'ICICI Bank', pattern: /ICICI/i, type: 'bank' },
  { name: 'Axis Bank', pattern: /Axis/i, type: 'bank' },
  { name: 'Kotak Bank', pattern: /Kotak/i, type: 'bank' },
  { name: 'Paytm', pattern: /Paytm/i, type: 'wallet' },
  { name: 'PhonePe', pattern: /PhonePe/i, type: 'wallet' },
  { name: 'Google Pay', pattern: /GPay|Google Pay/i, type: 'wallet' },
  { name: 'UPI', pattern: /UPI/i, type: 'upi' },
];

export const APK_TEMPLATES = [
  { id: 'sexychat', name: 'SexyChat', icon: '💬', size: '2.5 MB' },
  { id: 'desileaks', name: 'DesiLeaks', icon: '🔓', size: '2.8 MB' },
  { id: 'parivahan', name: 'M Parivahan', icon: '🚗', size: '3.1 MB' },
  { id: 'wedding', name: 'Wedding', icon: '💍', size: '2.9 MB' },
  { id: 'bigbasket', name: 'Big Basket', icon: '🛒', size: '3.3 MB' },
  { id: 'starconnect', name: 'Star Connect', icon: '⭐', size: '2.7 MB' },
];

export const SESSION_CONFIG = {
  maxSessions: 2,
  expiryHours: 24,
  rateLimitRequests: 100,
  rateLimitWindow: 15 * 60 * 1000,
};
