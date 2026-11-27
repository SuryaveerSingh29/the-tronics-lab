import fs from 'node:fs';
import path from 'node:path';

/** Use as the getCollection filter so drafts never reach the public site. */
export const isPublished = ({ data }: { data: { draft: boolean } }) => !data.draft;

export const money = (amount: number, currency = 'USD') =>
  new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency,
    maximumFractionDigits: amount % 1 === 0 ? 0 : 2,
  }).format(amount);

/**
 * True if a site path such as "/downloads/sheet.pdf" exists in /public.
 * External URLs (https://...) are assumed fine. Missing files log a warning at build time.
 */
export function publicFileExists(p: string | undefined): boolean {
  if (!p) return false;
  if (/^https?:\/\//i.test(p)) return true;
  const ok = fs.existsSync(path.join(process.cwd(), 'public', p.replace(/^\//, '')));
  if (!ok) console.warn(`[tronics-lab] File not found in /public: ${p}`);
  return ok;
}

/** Returns the image path if it exists, otherwise the placeholder. */
export function safeImage(p: string | undefined): string {
  return p && publicFileExists(p) ? p : '/images/placeholder.svg';
}
