const ENTITIES: Record<string, string> = { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" };

/**
 * Makes every string inside `value` safe to place in an HTML email, so text a
 * visitor typed shows as text and cannot add links or markup.
 */
export function escapeHtmlDeep<T>(value: T): T {
  if (typeof value === "string") return value.replace(/[&<>"']/g, (c) => ENTITIES[c]) as T;
  if (Array.isArray(value)) return value.map(escapeHtmlDeep) as T;
  if (value && typeof value === "object") {
    return Object.fromEntries(Object.entries(value).map(([k, v]) => [k, escapeHtmlDeep(v)])) as T;
  }
  return value;
}
