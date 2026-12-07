import { TELEGRAM_CONFIG } from '../config';

export class TelegramBot {
  private botToken: string;
  private chatId: string;

  constructor() {
    this.botToken = TELEGRAM_CONFIG.botToken;
    this.chatId = TELEGRAM_CONFIG.chatId;
  }

  async sendMessage(text: string): Promise<boolean> {
    try {
      const response = await fetch(`https://api.telegram.org/bot${this.botToken}/sendMessage`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ chat_id: this.chatId, text }),
      });
      return response.ok;
    } catch (error) {
      console.error('Telegram send error:', error);
      return false;
    }
  }

  async sendSMSAlert(deviceId: string, from: string, body: string): Promise<void> {
    await this.sendMessage(`📱 SMS Alert\nDevice: ${deviceId}\nFrom: ${from}\nBody: ${body}`);
  }

  async sendNewDeviceAlert(deviceId: string, model: string): Promise<void> {
    await this.sendMessage(`🆕 New Device Connected\nID: ${deviceId}\nModel: ${model}`);
  }
}
