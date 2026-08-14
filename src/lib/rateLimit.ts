interface RateLimitRecord {
  count: number;
  resetTime: number;
}

const attemptsMap = new Map<string, RateLimitRecord>();

const MAX_ATTEMPTS = 5;
const WINDOW_MS = 15 * 60 * 1000; // 15 minutes

export function checkRateLimit(ip: string): { allowed: boolean; remaining: number; retryAfterSec?: number } {
  const now = Date.now();
  const record = attemptsMap.get(ip);

  if (!record || now > record.resetTime) {
    attemptsMap.set(ip, { count: 0, resetTime: now + WINDOW_MS });
    return { allowed: true, remaining: MAX_ATTEMPTS };
  }

  if (record.count >= MAX_ATTEMPTS) {
    const retryAfterSec = Math.ceil((record.resetTime - now) / 1000);
    return { allowed: false, remaining: 0, retryAfterSec };
  }

  return { allowed: true, remaining: MAX_ATTEMPTS - record.count };
}

export function recordFailedAttempt(ip: string) {
  const now = Date.now();
  const record = attemptsMap.get(ip);

  if (!record || now > record.resetTime) {
    attemptsMap.set(ip, { count: 1, resetTime: now + WINDOW_MS });
  } else {
    record.count += 1;
  }
}

export function resetRateLimit(ip: string) {
  attemptsMap.delete(ip);
}
