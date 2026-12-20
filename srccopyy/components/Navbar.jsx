import "./Navbar.css";

export default function Navbar({ currentPage, onNavigate }) {
  return (
    <nav className="navbar">
      <div className="navbar-inner">
        <div className="brand">
          <h1>Restaurant <span>Feedback</span></h1>
        </div>
        <div className="tabs">
          <button
            className={`tab ${currentPage === "rating" ? "active" : ""}`}
            onClick={() => onNavigate("rating")}
          >
            Rate Service
          </button>
          <button
            className={`tab ${currentPage === "dashboard" ? "active" : ""}`}
            onClick={() => onNavigate("dashboard")}
          >
            Dashboard
          </button>
          <button
            className={`tab ${currentPage === "waiters" ? "active" : ""}`}
            onClick={() => onNavigate("waiters")}
          >
            Waiters
          </button>
          <button
            className={`tab ${currentPage === "qrcodes" ? "active" : ""}`}
            onClick={() => onNavigate("qrcodes")}
          >
            QR Codes
          </button>
        </div>
      </div>
    </nav>
  );
}