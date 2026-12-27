/* A reminder of what is still missing on this spot (LAND-90). Only `npm run dev` shows it: the built
   site never does, so visitors see no empty box. Replace a slot with the real thing once we have it. */
export default function ProofSlot({ title, needs }) {
  if (process.env.NODE_ENV !== "development") return null;
  return (
    <aside
      style={{
        maxWidth: 1200,
        margin: "24px auto",
        padding: "24px 28px",
        boxSizing: "border-box",
        textAlign: "left",
        color: "#7c4a03",
        background: "#fff8e8",
        border: "2px dashed #e9b44c",
        borderRadius: 20,
      }}
    >
      <strong>Still needed: {title}</strong>
      <ul style={{ margin: "10px 0 0", paddingLeft: 20, lineHeight: 1.7 }}>
        {needs.map((n) => (
          <li key={n}>{n}</li>
        ))}
      </ul>
    </aside>
  );
}
