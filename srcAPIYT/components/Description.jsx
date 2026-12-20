import { useState } from "react";

export default function Description({ text }) {
  const [open, setOpen] = useState(false);
  if (!text) return null;

  return (
    <section className="description">
      <h2>Description</h2>
      <p className={open ? "" : "description__clamped"}>{text}</p>
      <button type="button" className="link" onClick={() => setOpen(!open)}>
        {open ? "Voir moins" : "Voir plus"}
      </button>
    </section>
  );
}
