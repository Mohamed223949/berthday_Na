import { useState, useEffect, useCallback } from "react";
import { useReviews } from "../context/reviewscontext";
import ReviewCard from "../components/ReviewCard";
import "./DashboardPage.css";

const API_BASE = import.meta.env.VITE_API_URL ?? "http://127.0.0.1:8000";

export default function DashboardPage() {
  const { reviews } = useReviews();
  const [filter, setFilter] = useState("all");
  const [waiters, setWaiters] = useState([]);
  const [editingQr, setEditingQr] = useState(null);
  const [newQrCode, setNewQrCode] = useState("");
  const [loadingWaiters, setLoadingWaiters] = useState(true);
  const [toast, setToast] = useState(null); // { message, type: "success"|"error" }

  const showToast = (message, type = "success") => {
    setToast({ message, type });
    setTimeout(() => setToast(null), 3000);
  };

  const fetchWaiters = useCallback(async () => {
    setLoadingWaiters(true);
    try {
      const response = await fetch(`${API_BASE}/api/servers`);
      if (!response.ok) throw new Error("Failed to fetch waiters");
      const data = await response.json();
      setWaiters(data);
    } catch (error) {
      console.error("Error fetching waiters:", error);
      showToast("Could not load waiters.", "error");
    } finally {
      setLoadingWaiters(false);
    }
  }, []);

  useEffect(() => {
    fetchWaiters();
  }, [fetchWaiters]);

  const assignQrCode = async (waiterId) => {
    if (!newQrCode.trim()) return;
    try {
      const response = await fetch(`${API_BASE}/api/servers/${waiterId}/assign-qr`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ qr_code: newQrCode.trim() }),
      });
      if (!response.ok) {
        const err = await response.json().catch(() => ({}));
        throw new Error(err.message ?? "Unknown error");
      }
      await fetchWaiters();
      setEditingQr(null);
      setNewQrCode("");
      showToast("QR code assigned successfully!");
    } catch (error) {
      console.error("Error assigning QR code:", error);
      showToast(error.message ?? "Error assigning QR code.", "error");
    }
  };

  const filtered =
    filter === "good"
      ? reviews.filter((r) => r.rating >= 4)
      : filter === "bad"
      ? reviews.filter((r) => r.rating <= 3)
      : reviews;

  const total = reviews.length;
  const avg = total
    ? (reviews.reduce((a, b) => a + b.rating, 0) / total).toFixed(1)
    : null;
  const goodCount = reviews.filter((r) => r.rating >= 4).length;
  const satRate = total ? Math.round((goodCount / total) * 100) : null;

  return (
    <div className="dashboard">
      {/* Toast notification */}
      {toast && (
        <div className={`toast toast-${toast.type}`}>{toast.message}</div>
      )}

      <div className="dash-header">
        <h1 className="dash-title">Admin Dashboard</h1>
        <div className="filter-pills">
          {[
            { id: "all", label: "All Reviews" },
            { id: "good", label: "Good (4–5 ★)" },
            { id: "bad", label: "Poor (1–3 ★)" },
          ].map((f) => (
            <button
              key={f.id}
              className={`pill ${filter === f.id ? "active" : ""} ${f.id}`}
              onClick={() => setFilter(f.id)}
            >
              {f.label}
            </button>
          ))}
        </div>
      </div>

      <div className="stats-row">
        <div className="stat-card">
          <div className="stat-label">Total reviews</div>
          <div className="stat-val">{total}</div>
        </div>
        <div className="stat-card">
          <div className="stat-label">Average rating</div>
          <div className="stat-val">{avg ? `${avg} ★` : "—"}</div>
        </div>
        <div className="stat-card">
          <div className="stat-label">Satisfaction rate</div>
          <div className="stat-val">{satRate !== null ? `${satRate}%` : "—"}</div>
        </div>
      </div>

      {/* QR Code Management */}
      <div className="qr-management">
        <h2>Waiter QR Code Management</h2>
        {loadingWaiters ? (
          <p className="loading-text">Loading waiters...</p>
        ) : waiters.length === 0 ? (
          <p className="empty-state">No waiters found.</p>
        ) : (
          <div className="waiters-grid">
            {waiters.map((waiter) => (
              <div key={waiter.id} className="waiter-card">
                <h3>{waiter.name}</h3>
                <div className="qr-info">
                  <strong>QR Code:</strong> {waiter.qr_code || "Not assigned"}
                </div>
                {editingQr === waiter.id ? (
                  <div className="qr-edit">
                    <input
                      type="text"
                      placeholder="e.g. W12345678"
                      value={newQrCode}
                      onChange={(e) => setNewQrCode(e.target.value)}
                      onKeyDown={(e) => e.key === "Enter" && assignQrCode(waiter.id)}
                      autoFocus
                    />
                    <button onClick={() => assignQrCode(waiter.id)}>Save</button>
                    <button
                      onClick={() => {
                        setEditingQr(null);
                        setNewQrCode("");
                      }}
                    >
                      Cancel
                    </button>
                  </div>
                ) : (
                  <button onClick={() => setEditingQr(waiter.id)}>
                    Assign QR Code
                  </button>
                )}
              </div>
            ))}
          </div>
        )}
      </div>

      <h2>Reviews</h2>
      {filtered.length === 0 ? (
        <div className="empty-state">No reviews to display.</div>
      ) : (
        <div className="reviews-grid">
          {filtered.map((review) => (
            <ReviewCard key={review.id} review={review} />
          ))}
        </div>
      )}
    </div>
  );
}