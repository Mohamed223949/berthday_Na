import { useEffect, useState } from "react";

export default function WaitersQR() {
  const [servers, setServers] = useState([]);
  const [qrCodes, setQrCodes] = useState({});

  useEffect(() => {
    fetch("http://127.0.0.1:8000/api/servers")
      .then(res => res.json())
      .then(data => {
        setServers(data);
        // Charger QR code pour chaque serveur
        data.forEach(server => {
          fetch(`http://127.0.0.1:8000/api/qr/${server.id}`)
            .then(res => res.json())
            .then(qr => {
              setQrCodes(prev => ({ ...prev, [server.id]: qr.qr_code }));
            });
        });
      });
  }, []);

  const handlePrint = () => window.print();

  return (
    <div style={{ padding: "20px" }}>
      <h1>QR Codes des Serveurs</h1>
      <button onClick={handlePrint}>🖨️ Imprimer tout</button>
      <div style={{ display: "flex", flexWrap: "wrap", gap: "20px", marginTop: "20px" }}>
        {servers.map(server => (
          <div key={server.id} style={{
            border: "1px solid #ddd",
            borderRadius: "10px",
            padding: "20px",
            textAlign: "center",
            width: "200px"
          }}>
            <h3>{server.name}</h3>
            {server.table_number && <p>Table #{server.table_number}</p>}
            {qrCodes[server.id] 
              ? <img src={qrCodes[server.id]} alt={`QR ${server.name}`} width="150" />
              : <p>Chargement...</p>
            }
          </div>
        ))}
      </div>
    </div>
  );
}