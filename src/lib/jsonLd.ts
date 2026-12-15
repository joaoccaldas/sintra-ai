/**
 * Serialise structured data for a <script type="application/ld+json"> tag.
 * JSON.stringify does not escape "<", so a value containing "</script>"
 * (e.g. a news headline from an external feed) could end the tag and inject
 * markup. Escaping <, > and & keeps the JSON identical once parsed.
 */
export function jsonLdHtml(data: unknown): string {
  return JSON.stringify(data)
    .replace(/</g, "\\u003c")
    .replace(/>/g, "\\u003e")
    .replace(/&/g, "\\u0026");
}
