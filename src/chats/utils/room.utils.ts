import * as crypto from 'crypto';

export function generateRoomId(email1: string, email2: string): string {
  const normalized = [email1.toLowerCase(), email2.toLowerCase()]
    .sort()
    .join('|');

  return crypto
    .createHash('sha256')
    .update(normalized)
    .digest('hex');
}
