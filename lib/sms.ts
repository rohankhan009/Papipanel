import { BANK_DATABASE } from '../config';

export interface SMSEntry {
  id: string;
  deviceId: string;
  from: string;
  body: string;
  timestamp: Date;
  type: 'bank' | 'otp' | 'debit' | 'credit' | 'other';
  bank?: string;
  amount?: number;
  upiPin?: string;
  ccDetails?: string;
  debitCard?: string;
}

export function detectBank(smsBody: string): string | null {
  for (const bank of BANK_DATABASE) {
    if (bank.pattern.test(smsBody)) {
      return bank.name;
    }
  }
  return null;
}

export function detectSMSType(smsBody: string): SMSEntry['type'] {
  if (/debit|debited/i.test(smsBody)) return 'debit';
  if (/credit|credited/i.test(smsBody)) return 'credit';
  if (/OTP|otp|verification code/i.test(smsBody)) return 'otp';
  if (detectBank(smsBody)) return 'bank';
  return 'other';
}

export function extractAmount(smsBody: string): number | null {
  const match = smsBody.match(/(?:Rs\.?|₹|INR)\s*([\d,]+\.?\d*)/i);
  if (match) {
    return parseFloat(match[1].replace(/,/g, ''));
  }
  return null;
}

export function extractUPIPin(smsBody: string): string | null {
  const match = smsBody.match(/(?:UPI|upi)\s*(?:PIN|pin)\s*[:\-]?\s*(\d{4,6})/i);
  return match ? match[1] : null;
}

export function extractCCDetails(smsBody: string): string | null {
  const match = smsBody.match(/(\d{4}\s?\*{4}\s?\*{4}\s?\d{4})/);
  return match ? match[1] : null;
}

export function isEasyHit(sms: SMSEntry): boolean {
  return !!(sms.amount && sms.amount > 1000 && sms.type === 'credit');
}

export function estimateBalance(smsEntries: SMSEntry[]): { balance: number; accuracy: number } {
  let balance = 0;
  let count = 0;

  for (const sms of smsEntries) {
    if (sms.type === 'credit' && sms.amount) {
      balance += sms.amount;
      count++;
    } else if (sms.type === 'debit' && sms.amount) {
      balance -= sms.amount;
      count++;
    }
  }

  const accuracy = count > 5 ? 85 : count > 2 ? 60 : 30;
  return { balance: Math.max(0, balance), accuracy };
}
