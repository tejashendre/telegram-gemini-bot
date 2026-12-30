import { timingSafeEqual } from "node:crypto";

/**
 * Telegram sends the secret given to setWebhook back in the
 * X-Telegram-Bot-Api-Secret-Token header of every update.
 * With no secret configured every request is accepted, so an existing
 * deployment keeps working until TELEGRAM_WEBHOOK_SECRET is set.
 */
export function isFromTelegram(header: string | null, secret: string | undefined): boolean {
  if (!secret) return true;
  if (!header) return false;
  const a = Buffer.from(header);
  const b = Buffer.from(secret);
  return a.length === b.length && timingSafeEqual(a, b);
}
