import axios from "axios";

const api = axios.create({
  baseURL: "https://youtube-v31.p.rapidapi.com",
  headers: {
    "X-RapidAPI-Key": import.meta.env.VITE_RAPIDAPI_KEY,
    "X-RapidAPI-Host": "youtube-v31.p.rapidapi.com",
  },
});

/** Extrait l'identifiant d'une vidéo depuis les formats d'URL YouTube courants. */
export function extractVideoId(input) {
  try {
    const url = new URL(input.trim());
    const host = url.hostname.replace("www.", "").replace("m.", "");
    if (host === "youtu.be") return url.pathname.slice(1) || null;
    if (host === "youtube.com") {
      if (url.pathname === "/watch") return url.searchParams.get("v");
      const match = url.pathname.match(/^\/(embed|shorts|live)\/([\w-]{11})/);
      if (match) return match[2];
    }
  } catch {
    /* URL invalide */
  }
  return null;
}

/** Récupère la vidéo puis sa chaîne (pour avoir le nombre d'abonnés et l'avatar). */
export async function fetchVideoDetails(videoId) {
  const { data: videoData } = await api.get("/videos", {
    params: { part: "snippet,statistics", id: videoId },
  });

  const video = videoData.items?.[0];
  if (!video) throw new Error("Vidéo introuvable. Vérifiez l'URL.");

  const { data: channelData } = await api.get("/channels", {
    params: { part: "snippet,statistics", id: video.snippet.channelId },
  });

  return { video, channel: channelData.items?.[0] ?? null };
}
