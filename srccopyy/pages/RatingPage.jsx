import { useState } from "react";
import { useReviews } from "../context/reviewscontext";
import StarRating from "../components/StarRating";
import "./RatingPage.css";

export default function RatingPage() {
  const { waiters, addReview } = useReviews();
  const [selectedWaiter, setSelectedWaiter] = useState(0);
  const [rating, setRating] = useState(0);
  const [comment, setComment] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const waiter = waiters.find((w) => w.id === selectedWaiter) || waiters[0] || null;

  function handleSubmit() {
    if (!rating) return alert("Please select a rating first.");
    if (!waiter) return;
    addReview(waiter.id, rating, comment);
    setSubmitted(true);
  }

  function handleReset() {
    setRating(0);
    setComment("");
    setSubmitted(false);
  }

  if (submitted) {
    return (
      <div className="rating-wrapper">
        <div className="rating-card success-card">
          <div className="success-icon">✓</div>
          <h2 className="success-title">Thank you for your feedback!</h2>
          <p className="success-sub">Your review helps us improve our service.</p>
          <button className="submit-btn" style={{ maxWidth: 200 }} onClick={handleReset}>
            Rate another waiter
          </button>
        </div>
      </div>
    );
  }

  if (!waiters.length || !waiter) {
    return (
      <div className="rating-wrapper">
        <div className="rating-card">
          <p>Loading waiters...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="rating-wrapper">
      <div className="waiter-selector">
        <label className="selector-label">Select your waiter</label>
        <select
          className="waiter-select"
          value={selectedWaiter || waiter?.id || ""}
          onChange={(e) => { setSelectedWaiter(+e.target.value); setRating(0); }}
        >
          {waiters.map((w) => (
            <option key={w.id} value={w.id}>{w.name}</option>
          ))}
        </select>
      </div>

      <div className="rating-card">
        <div className="waiter-avatar">{waiter.initials}</div>
        <h2 className="waiter-name">{waiter.name}</h2>
        <p className="waiter-role">Your waiter tonight</p>

        <div className="divider" />

        <p className="section-label">How was the service?</p>
        <StarRating value={rating} onChange={setRating} />

        <div className="divider" />

        <p className="section-label">Leave a comment <span className="optional">(optional)</span></p>
        <textarea
          className="comment-box"
          placeholder="Tell us about your experience..."
          value={comment}
          onChange={(e) => setComment(e.target.value)}
          rows={4}
        />

        <button className="submit-btn" onClick={handleSubmit}>
          Submit review
        </button>
      </div>
    </div>
  );
}
