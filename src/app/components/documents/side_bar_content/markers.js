// src/app/components/documents/side_bar_content/markers.js
//
// Inline marks for doc text: [[name]] -> inline placeholder, [[[ ... ]]] -> block, **bold**, `code`.
// No React state, so both the server-rendered docs and the client widgets can use it.

const escapeHtml = (s) =>
  String(s)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");

const BOLD = /\*\*([^*\n]+?)\*\*/g;
const CODE = /`([^`\n]+?)`/g;

export const stripMarkers = (raw) => {
  if (raw == null) return "";
  return String(raw)
    .replace(/\[\[\[([\s\S]*?)\]\]\]/g, "$1")
    .replace(/\[\[(.+?)\]\]/g, "$1")
    .replace(BOLD, "$1")
    .replace(CODE, "$1");
};

export const applyMarkers = (raw) => {
  if (raw == null) return "";

  const blocks = [];
  const withoutBlocks = String(raw).replace(
    /\[\[\[([\s\S]*?)\]\]\]/g,
    (_, inner) => {
      blocks.push(inner);
      return `\u0000BLOCK${blocks.length - 1}\u0000`;
    }
  );

  let out = escapeHtml(withoutBlocks)
    .replace(/\[\[(.+?)\]\]/g, '<span class="ph">$1</span>')
    .replace(CODE, "<code>$1</code>")
    .replace(BOLD, "<strong>$1</strong>");

  out = out.replace(/\u0000BLOCK(\d+)\u0000/g, (_, idx) => {
    const inner = escapeHtml(blocks[Number(idx)]);
    return `<span class="ph-block">${inner}</span>`;
  });

  return out;
};

export const MarkedText = ({ children }) => (
  <span dangerouslySetInnerHTML={{ __html: applyMarkers(children) }} />
);
