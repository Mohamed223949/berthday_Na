import { useEffect, useState } from "react";

export default function QRCode({ waiterId, size = 84, refreshKey }) {
  const [qrUrl, setQrUrl] = useState(null);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (!waiterId) return;

    let isCancelled = false;
    fetch(`http://127.0.0.1:8000/api/qr/${waiterId}`)
      .then((r) => {
        if (!r.ok) throw new Error(`API error ${r.status}`);
        return r.json();
      })
      .then((data) => {
        if (!isCancelled) {
          setQrUrl(data.qr_code);
          setError(null);
        }
      })
      .catch((err) => {
        if (!isCancelled) {
          console.error("QR code fetch failed", err);
          setError("QR unavailable");
        }
      });

    return () => {
      isCancelled = true;
    };
  }, [waiterId, refreshKey]);

  if (error) {
    return <div style={{ color: "#c00" }}>{error}</div>;
  }

  if (!qrUrl) {
    return <div style={{ fontSize: "0.8rem", color: "#666" }}>Loading QR...</div>;
  }

  return <img src={qrUrl} alt="Waiter QR" width={size} height={size} />;
}
