/**
 * Normalizes Arabic text to improve client-side search resilience.
 * Removes diacritics (tashkeel), unifies Alef variants, Teh Marbuta, and Alef Maksura.
 */
export function normalizeArabicText(text: string): string {
  if (!text) return '';

  return text
    // Convert to lowercase for any English mixed terms
    .toLowerCase()
    // Remove diacritics (Tashkeel)
    .replace(/[\u064B-\u0652]/g, '')
    // Normalize Alef variants (أ, إ, آ, ٱ -> ا)
    .replace(/[أإآٱ]/g, 'ا')
    // Normalize Teh Marbuta (ة -> ه)
    .replace(/ة/g, 'ه')
    // Normalize Alef Maksura (ى -> ي)
    .replace(/ى/g, 'ي')
    // Remove extra white spaces
    .trim()
    .replace(/\s+/g, ' ');
}

/**
 * Checks if target string contains search query after Arabic normalization.
 */
export function matchesArabicSearch(target: string, query: string): boolean {
  if (!query) return true;
  if (!target) return false;

  const normalizedTarget = normalizeArabicText(target);
  const normalizedQuery = normalizeArabicText(query);

  return normalizedTarget.includes(normalizedQuery);
}
