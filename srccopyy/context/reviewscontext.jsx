import { createContext, useContext, useState, useEffect } from "react";

const ReviewsContext = createContext(null);

const initialReviews = [
  { id: 1, waiterId: 1, waiter: "Ahmed", rating: 5, comment: "Absolutely wonderful service, very attentive and kind!", date: "30 Mar 2026", table: "Table 7" },
  { id: 2, waiterId: 2, waiter: "Fatima", rating: 5, comment: "Perfect! Very warm and professional.", date: "28 Mar 2026", table: "Table 1" },
  { id: 3, waiterId: 3, waiter: "Mohammed", rating: 4, comment: "Very friendly and fast service.", date: "29 Mar 2026", table: "Table 12" },
  { id: 4, waiterId: 4, waiter: "Amina", rating: 5, comment: "Best waiter I've had in years, top service!", date: "29 Mar 2026", table: "Table 5" },
  { id: 5, waiterId: 1, waiter: "Ahmed", rating: 3, comment: "Average service, nothing special.", date: "28 Mar 2026", table: "Table 9" },
  { id: 6, waiterId: 2, waiter: "Fatima", rating: 5, comment: "Perfect! Very warm and professional.", date: "28 Mar 2026", table: "Table 1" },
];

export function ReviewsProvider({ children }) {
  const [waiters, setWaiters] = useState([]);
  const [reviews, setReviews] = useState(initialReviews);
  const [loading, setLoading] = useState(true);

  // Fetch waiters from API on mount
  useEffect(() => {
    fetchWaiters();
  }, []);

  const fetchWaiters = async () => {
    try {
      const response = await fetch('http://127.0.0.1:8000/api/servers');
      const data = await response.json();
      const formattedWaiters = data.map(waiter => ({
        id: waiter.id,
        name: waiter.name,
        initials: waiter.name.split(' ').map(n => n[0]).join('').toUpperCase().slice(0, 2),
        qr_code: waiter.qr_code
      }));
      setWaiters(formattedWaiters);
    } catch (error) {
      console.error('Error fetching waiters:', error);
      // Fallback to initial data if API fails
      setWaiters([
        { id: 1, name: "Ahmed", initials: "AH" },
        { id: 2, name: "Fatima", initials: "FA" },
        { id: 3, name: "Mohammed", initials: "MO" },
        { id: 4, name: "Amina", initials: "AM" },
      ]);
    } finally {
      setLoading(false);
    }
  };

  function addReview(waiterId, rating, comment) {
    const waiter = waiters.find((w) => w.id === waiterId);
    const now = new Date().toLocaleDateString("en-GB", {
      day: "numeric", month: "short", year: "numeric",
    });
    const tableNum = Math.floor(Math.random() * 20) + 1;
    setReviews((prev) => [
      {
        id: Date.now(),
        waiterId,
        waiter: waiter?.name || `Waiter ${waiterId}`,
        rating,
        comment: comment.trim() || "No comment left.",
        date: now,
        table: `Table ${tableNum}`,
      },
      ...prev,
    ]);
  }

  async function addWaiter(name, qrCode) {
    const response = await fetch('http://127.0.0.1:8000/api/servers', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ name: name.trim(), qr_code: qrCode.trim() }),
    });

    const result = await response.json();
    if (!response.ok) {
      const validationMessage = result.errors
        ? Object.values(result.errors).flat()[0]
        : null;
      throw new Error(validationMessage || result.message || result.error || 'Could not create waiter.');
    }

    await fetchWaiters();
    return result.waiter;
  }

  function getWaiterStats(waiterId) {
    const waiterReviews = reviews.filter((r) => r.waiterId === waiterId);
    const count = waiterReviews.length;
    const avg = count
      ? (waiterReviews.reduce((a, b) => a + b.rating, 0) / count).toFixed(1)
      : null;
    return { count, avg };
  }

  return (
    <ReviewsContext.Provider value={{ waiters, reviews, addReview, addWaiter, getWaiterStats, refreshWaiters: fetchWaiters }}>
      {children}
    </ReviewsContext.Provider>
  );
}

export function useReviews() {
  return useContext(ReviewsContext);
}
