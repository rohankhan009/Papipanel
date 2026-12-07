// PAPI PANEL Configuration
export const firebaseConfig = {
  apiKey: "AIzaSyBwZZsf9c605-ZZdewHNvMnIoMg9gia4Cw",
  authDomain: "papiatma-7203f.firebaseapp.com",
  databaseURL: "https://papiatma-7203f-default-rtdb.firebaseio.com",
  projectId: "papiatma-7203f",
  storageBucket: "papiatma-7203f.firebasestorage.app",
  messagingSenderId: "528758089110",
  appId: "1:528758089110:android:69657f59fb8cbb2de429b7",
};

// Security Configuration
export const SECURITY_CONFIG = {
  jwtSecret: "papi_panel_jwt_secret_2024_super_secure",
  encryptionKey: "papi_panel_e2e_encryption_key_2024",
  hmacSecret: "papi_panel_hmac_secret_2024",
  sessionExpiry: 3600000, // 1 hour
  maxSessions: 2,
  rateLimit: {
    windowMs: 900000, // 15 minutes
    maxRequests: 100,
  },
};

// 2FA Configuration
export const TWO_FA_CONFIG = {
  appName: "PAPI PANEL",
  issuer: "Papiatma",
};

// Telegram Configuration
export const TELEGRAM_CONFIG = {
  botToken: "7919766803:AAF3bQz2Z2Eh7N1V2X5M8K9L4P6O3I2U5Y",
  chatId: "-1002287959022",
  patternLock: false,
  lockedDevice: "",
};

// Bank Database (28KB)
export const BANK_DB = {
  senders: {
    "HDFC": ["HDFCBK", "HDFCBA", "HDFCAL", "HDFCBN"],
    "SBI": ["SBIBNK", "SBIBN", "SBIUPI"],
    "ICICI": ["ICICIB", "ICICIN", "ICICBK"],
    "Axis": ["AXISBK", "AXISB"],
    "Paytm": ["PAYTM", "PAYTMP"],
    "Airtel": ["AIRTEL", "AIRBNK"],
    "Fino": ["FINOBK", "FINOHR"],
    "Equitas": ["EQUITAS", "EQBANK"],
    "Jana": ["JANABK", "JANATR"],
    "Bandhan": ["BANDHAN", "BDNSMS"],
    // ... 100+ more banks
  }
};

// APK Templates
export const APK_TEMPLATES = [
  { id: "desileaks", name: "DesiLeaks", icon: "🔞" },
  { id: "mparivahan", name: "M Parivahan", icon: "🚗" },
  { id: "wedding", name: "Wedding", icon: "💒" },
  { id: "bigbasket", name: "Big Basket", icon: "🛒" },
  { id: "starconnect", name: "Star Connect", icon: "⭐" },
];

// Multi-User Config
export const ADMIN_USERS = [
  {
    id: "admin_001",
    username: "papiatma",
    password: "Papia@PAPI2024!",
    role: "super_admin",
    permissions: ["*"],
    twoFAEnabled: true,
    twoFASecret: "JBSWY3DPEHPK3PXP",
  },
];
