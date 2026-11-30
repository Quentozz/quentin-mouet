// Inline emphasis in content strings: **word** is rendered as <strong>.
// `inline` escapes the text first, so it is safe to inject with set:html.
const escapeHtml = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

export const inline = (s: string) => escapeHtml(s).replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>');

// Same text without the markers, for meta tags and JSON-LD.
export const plain = (s: string) => s.replace(/\*\*(.+?)\*\*/g, '$1');
