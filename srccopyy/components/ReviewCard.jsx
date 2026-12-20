import "./ReviewCard.css";

function starsDisplay(n) {
  return "★".repeat(n) + "☆".repeat(5 - n);
}

export default function ReviewCard({ review }) {
  const isGood = review.rating >= 4;

  return (
    <div className={`review-card ${isGood ? "good" : "bad"}`}>
      <div className="rc-header">
        <div>
          <div className="rc-table">{review.table}</div>
          <div className="rc-waiter">Waiter: {review.waiter}</div>
        </div>
        <span className={`rc-badge ${isGood ? "badge-good" : "badge-bad"}`}>
          {isGood ? "Good" : "Poor"}
        </span>
      </div>
      <div className="rc-stars">{starsDisplay(review.rating)}</div>
      <p className="rc-comment">{review.comment}</p>
      <div className="rc-date">{review.date}</div>
    </div>
  );
}
