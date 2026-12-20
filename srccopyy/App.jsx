import { useState } from "react";
import { ReviewsProvider } from "./context/reviewscontext";
import Navbar from "./components/Navbar";
import RatingPage from "./pages/RatingPage";
import DashboardPage from "./pages/DashboardPage";
import WaitersPage from "./pages/WaitersPage";
import WaitersQR from "./components/WaitersQR";
import "./App.css";

export default function App() {
  const [page, setPage] = useState("rating");

  return (
    <ReviewsProvider>
      <div className="app">
        <Navbar currentPage={page} onNavigate={setPage} />
        <main className="main-content">
          {page === "rating" && <RatingPage />}
          {page === "dashboard" && <DashboardPage />}
          {page === "waiters" && <WaitersPage />}
          {page === "qrcodes" && <WaitersQR />}
        </main>
      </div>
    </ReviewsProvider>
  );
}
