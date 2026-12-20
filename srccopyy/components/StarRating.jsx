import { useState } from "react";
import "./StarRating.css";

const labels = ["", "Poor", "Below average", "Average", "Good", "Excellent!"];

export default function StarRating({ value, onChange }) {
  const [hovered, setHovered] = useState(0);

  const display = hovered || value;

  return (
    <div className="star-rating">
      <div className="stars">
        {[1, 2, 3, 4, 5].map((n) => (
          <span
            key={n}
            className={`star ${display >= n ? "lit" : ""}`}
            onClick={() => onChange(n)}
            onMouseEnter={() => setHovered(n)}
            onMouseLeave={() => setHovered(0)}
          >
            ★
          </span>
        ))}
      </div>
      <div className="star-label">{labels[display] || ""}</div>
    </div>
  );
}
