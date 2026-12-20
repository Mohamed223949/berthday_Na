import { useState } from "react";

export default function SearchBar({ onSubmit, disabled }) {
  const [url, setUrl] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit(url);
  };

  return (
    <form className="searchbar" onSubmit={handleSubmit}>
      <span className="searchbar__brand">
        <span className="searchbar__icon" aria-hidden="true">▶</span>
        Détails YouTube
      </span>
      <input
        type="text"
        value={url}
        onChange={(e) => setUrl(e.target.value)}
        placeholder="https://www.youtube.com/watch?v=..."
        aria-label="URL de la vidéo YouTube"
      />
      <button type="submit" disabled={disabled || !url.trim()}>
        Rechercher
      </button>
    </form>
  );
}
