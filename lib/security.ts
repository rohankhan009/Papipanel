import crypto from 'crypto';

export class E2EEncryption {
  private algorithm = 'aes-256-cbc';
  private key: Buffer;

  constructor(secretKey: string = 'papi-panel-secret-key-2024') {
    this.key = crypto.createHash('sha256').update(secretKey).digest();
  }

  encrypt(text: string): string {
    const iv = crypto.randomBytes(16);
    const cipher = crypto.createCipheriv(this.algorithm, this.key, iv);
    let encrypted = cipher.update(text, 'utf8', 'hex');
    encrypted += cipher.final('hex');
    return iv.toString('hex') + ':' + encrypted;
  }

  decrypt(encryptedText: string): string {
    const [ivHex, encrypted] = encryptedText.split(':');
    const iv = Buffer.from(ivHex, 'hex');
    const decipher = crypto.createDecipheriv(this.algorithm, this.key, iv);
    let decrypted = decipher.update(encrypted, 'hex', 'utf8');
    decrypted += decipher.final('utf8');
    return decrypted;
  }
}

export class SessionManager {
  private sessions: Map<string, { userId: string; ip: string; createdAt: Date; expiresAt: Date }> = new Map();

  createSession(userId: string, ip: string): string {
    const token = crypto.randomBytes(32).toString('hex');
    const now = new Date();
    const expiresAt = new Date(now.getTime() + 24 * 60 * 60 * 1000);

    if (this.sessions.size >= 2) {
      const oldest = Array.from(this.sessions.entries()).sort((a, b) => a[1].createdAt - b[1].createdAt)[0];
      this.sessions.delete(oldest[0]);
    }

    this.sessions.set(token, { userId, ip, createdAt: now, expiresAt });
    return token;
  }

  validateSession(token: string): boolean {
    const session = this.sessions.get(token);
    if (!session) return false;
    if (new Date() > session.expiresAt) {
      this.sessions.delete(token);
      return false;
    }
    return true;
  }

  removeSession(token: string): void {
    this.sessions.delete(token);
  }

  getSessions(): Array<{ token: string; userId: string; ip: string; createdAt: Date }> {
    return Array.from(this.sessions.entries()).map(([token, session]) => ({
      token,
      userId: session.userId,
      ip: session.ip,
      createdAt: session.createdAt,
    }));
  }
}

export class RateLimiter {
  private requests: Map<string, number[]> = new Map();

  isRateLimited(ip: string): boolean {
    const now = Date.now();
    const windowMs = 15 * 60 * 1000;
    const maxRequests = 100;

    if (!this.requests.has(ip)) {
      this.requests.set(ip, []);
    }

    const timestamps = this.requests.get(ip)!;
    const recent = timestamps.filter(t => now - t < windowMs);

    if (recent.length >= maxRequests) {
      return true;
    }

    recent.push(now);
    this.requests.set(ip, recent);
    return false;
  }
}

export class HMACSigner {
  private secret: string;

  constructor(secret: string = 'papi-hmac-secret') {
    this.secret = secret;
  }

  sign(data: string): string {
    return crypto.createHmac('sha256', this.secret).update(data).digest('hex');
  }

  verify(data: string, signature: string): boolean {
    return this.sign(data) === signature;
  }
}

export class ActivityLogger {
  private logs: Array<{ userId: string; action: string; ip: string; timestamp: Date }> = [];

  log(userId: string, action: string, ip: string): void {
    this.logs.push({ userId, action, ip, timestamp: new Date() });
  }

  getLogs(userId?: string): Array<{ userId: string; action: string; ip: string; timestamp: Date }> {
    if (userId) {
      return this.logs.filter(log => log.userId === userId);
    }
    return this.logs;
  }
}
