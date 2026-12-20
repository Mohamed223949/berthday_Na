import { useState } from "react";
import SearchBar from "./components/SearchBar";
import VideoPlayer from "./components/VideoPlayer";
import ChannelInfo from "./components/ChannelInfo";
import Statistics from "./components/Statistics";
import Description from "./components/Description";
import Loader from "./components/Loader";
import ErrorMessage from "./components/ErrorMessage";
import { extractVideoId, fetchVideoDetails } from "./utils/youtube";

export default function App() {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSearch = async (url) => {
    const videoId = extractVideoId(url);
    if (!videoId) {
      setData(null);
      setError("URL invalide. Exemple : https://www.youtube.com/watch?v=dQw4w9WgXcQ");
      return;
    }

    setLoading(true);
    setError("");
    try {
      setData(await fetchVideoDetails(videoId));
    } catch (err) {
      setData(null);
      setError(
        err.response?.status === 429
          ? "Quota de l'API dépassé. Réessayez plus tard."
          : err.response?.status === 403
          ? "Clé RapidAPI invalide ou non abonnée à l'API."
          : err.message || "Une erreur est survenue."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="app">
      <SearchBar onSubmit={handleSearch} disabled={loading} />

      {loading && <Loader />}
      {error && <ErrorMessage message={error} />}

      {data && !loading && (
        <main className="layout">
          <VideoPlayer snippet={data.video.snippet} />
          <ChannelInfo channel={data.channel} />
          <Statistics statistics={data.video.statistics} />
          <Description text={data.video.snippet.description} />
        </main>
      )}
    </div>
  );
}
