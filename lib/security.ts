import CryptoJS from 'crypto-js';
import speakeasy from 'speakeasy';
import { SECURITY_CONFIG, TWO_FA_CONFIG } from '@/config';

// E2E Encryption
export class Encryption {
  private key: string;

  constructor(key?: string) {
    this.key = key || SECURITY_CONFIG.encryptionKey;
  }

  encrypt(data: any): string {
    const json = JSON.stringify(data);
    return CryptoJS.AES.encrypt(json, this.key).toString();
  }

  decrypt(encrypted: string): any {
    const bytes = CryptoJS.AES.decrypt(encrypted, this.key);
    const decrypted = bytes.toString(CryptoJS.enc.Utf8);
    return JSON.parse(decrypted);
  }

  hash(data: string): string {
    return CryptoJS.SHA256(data).toString();
  }

  hmac(data: string): string {
    return CryptoJS.HmacSHA256(data, SECURITY_CONFIG.hmacSecret).toString();
  }
}

// 2FA Authentication
export class TwoFactorAuth {
  generateSecret(): { secret: string; otpauth: string; qrCode: string } {
    const secret = speakeasy.generateSecret({
      name: TWO_FA_CONFIG.appName,
      issuer: TWO_FA_CONFIG.issuer,
      length: 20,
    });

    return {
      secret: secret.base32,
      otpauth: secret.otpauth_url || '',
      qrCode: `https://api.qrserver.com/v1/create-qr-code/?data=${encodeURIComponent(secret.otpauth_url || '')}`,
    };
  }

  verifyToken(token: string, secret: string): boolean {
    return speakeasy.totp.verify({
      secret,
      encoding: 'base32',
      token,
      window: 2,
    });
  }
}

// Session Management
export interface Session {
  id: string;
  userId: string;
  token: string;
  ip: string;
  userAgent: string;
  createdAt: number;
  expiresAt: number;
  lastActivity: number;
}

export class SessionManager {
  private sessions: Map<string, Session> = new Map();
  private maxSessions: number;

  constructor(maxSessions: number = SECURITY_CONFIG.maxSessions) {
    this.maxSessions = maxSessions;
  }

  createSession(userId: string, ip: string, userAgent: string): Session {
    // Remove oldest session if max reached
    const userSessions = Array.from(this.sessions.values()).filter(s => s.userId === userId);
    if (userSessions.length >= this.maxSessions) {
      const oldest = userSessions.sort((a, b) => a.createdAt - b.createdAt)[0];
      this.sessions.delete(oldest.id);
    }

    const session: Session = {
      id: this.generateId(),
      userId,
      token: this.generateToken(),
      ip,
      userAgent,
      createdAt: Date.now(),
      expiresAt: Date.now() + SECURITY_CONFIG.sessionExpiry,
      lastActivity: Date.now(),
    };

    this.sessions.set(session.id, session);
    return session;
  }

  validateSession(token: string): Session | null {
    const session = Array.from(this.sessions.values()).find(s => s.token === token);
    if (!session) return null;
    if (Date.now() > session.expiresAt) {
      this.sessions.delete(session.id);
      return null;
    }
    session.lastActivity = Date.now();
    return session;
  }

  removeSession(sessionId: string): void {
    this.sessions.delete(sessionId);
  }

  getUserSessions(userId: string): Session[] {
    return Array.from(this.sessions.values()).filter(s => s.userId === userId);
  }

  private generateId(): string {
    return CryptoJS.lib.WordArray.random(16).toString();
  }

  private generateToken(): string {
    const timestamp = Date.now().toString();
    const random = CryptoJS.lib.WordArray.random(32).toString();
    return CryptoJS.HmacSHA256(timestamp + random, SECURITY_CONFIG.jwtSecret).toString();
  }
}

// Rate Limiting
export class RateLimiter {
  private requests: Map<string, { count: number; resetAt: number }> = new Map();

  isRateLimited(ip: string): boolean {
    const now = Date.now();
    const record = this.requests.get(ip);

    if (!record || now > record.resetAt) {
      this.requests.set(ip, { count: 1, resetAt: now + SECURITY_CONFIG.rateLimit.windowMs });
      return false;
    }

    record.count++;
    return record.count > SECURITY_CONFIG.rateLimit.maxRequests;
  }

  reset(ip: string): void {
    this.requests.delete(ip);
  }
}

// Input Validation
export class InputValidator {
  static validateFirebaseUrl(url: string): boolean {
    return /^https:\/\/[a-zA-Z0-9-]+(\.firebaseio\.com|\.firebasedatabase\.app)$/.test(url);
  }

  static validateApiKey(key: string): boolean {
    return /^AIza[A-Za-z0-9_-]{33}$/.test(key);
  }

  static validatePhone(phone: string): boolean {
    return /^(\+91|91)?[6-9]\d{9}$/.test(phone);
  }

  static sanitizeInput(input: string): string {
    return input.replace(/[<>\"']/g, '');
  }
}

// Activity Logger
export interface ActivityLog {
  id: string;
  userId: string;
  action: string;
  ip: string;
  timestamp: number;
  details?: any;
}

export class ActivityLogger {
  private logs: ActivityLog[] = [];

  log(userId: string, action: string, ip: string, details?: any): void {
    this.logs.push({
      id: CryptoJS.lib.WordArray.random(16).toString(),
      userId,
      action,
      ip,
      timestamp: Date.now(),
      details,
    });
  }

  getLogs(userId?: string, limit: number = 100): ActivityLog[] {
    const filtered = userId ? this.logs.filter(l => l.userId === userId) : this.logs;
    return filtered.sort((a, b) => b.timestamp - a.timestamp).slice(0, limit);
  }

  clearLogs(userId?: string): void {
    if (userId) {
      this.logs = this.logs.filter(l => l.userId !== userId);
    } else {
      this.logs = [];
    }
  }
}

export default {
  Encryption,
  TwoFactorAuth,
  SessionManager,
  RateLimiter,
  InputValidator,
  ActivityLogger,
};
