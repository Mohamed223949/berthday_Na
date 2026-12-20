export default function Loader() {
  return (
    <div className="loader" role="status" aria-live="polite">
      <div className="loader__spinner" />
      <span>Chargement des informations…</span>
    </div>
  );
}
