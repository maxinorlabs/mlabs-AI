// The page copy keeps the live site's plain-text punctuation, word for word. On the page, a spaced hyphen or double
// hyphen is set as an em dash held to the word before it by a no-break space, so a line never starts with the dash and the two
// hyphens never split across lines.
export const typeset = (text: string) => text.replace(/\s+--?\s+/g, ' — ');

const isPlain = (value: unknown): value is Record<string, unknown> =>
  typeof value === 'object' &&
  value !== null &&
  Object.getPrototypeOf(value) === Object.prototype &&
  // Icons and other React components are plain objects too, and must stay the same object.
  !('$$typeof' in value);

// Typesets every string in a page's data, leaving everything else (icons, images, numbers) as it is.
export function typesetAll<T>(value: T): T {
  if (typeof value === 'string') return typeset(value) as T;
  if (Array.isArray(value)) return value.map(typesetAll) as T;
  if (isPlain(value)) return Object.fromEntries(Object.entries(value).map(([key, item]) => [key, typesetAll(item)])) as T;
  return value;
}
