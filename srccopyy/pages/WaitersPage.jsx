import { useState } from "react";
import "./WaitersPage.css";

function QRImage({ value, waiterName, size = 100 }) {
  if (!value) return <div className="qr-placeholder">No QR</div>;
  const src = `https://api.qrserver.com/v1/create-qr-code/?size=${size}x${size}&data=${encodeURIComponent(value)}`;
  return (
    <div className="qr-img-wrap">
      <img src={src} alt={`QR for ${value}`} width={size} height={size} className="qr-img" />
      {waiterName && <div className="qr-waiter-name">{waiterName}</div>}
    </div>
  );
}

const INITIAL_WAITERS = [
  { id: 1, name: "Ahmed B.",   initials: "AB", qr_code: "W00000001" },
  { id: 2, name: "Fatima Z.",  initials: "FZ", qr_code: "W00000002" },
  { id: 3, name: "Youssef M.", initials: "YM", qr_code: "W00000003" },
  { id: 4, name: "Khadija R.", initials: "KR", qr_code: "W00000004" },
  { id: 5, name: "Omar T.",    initials: "OT", qr_code: "W00000005" },
];

const INITIAL_QR_POOL = [
  { id: "qr-1", code: "W00000001", label: "QR #1" },
  { id: "qr-2", code: "W00000002", label: "QR #2" },
  { id: "qr-3", code: "W00000003", label: "QR #3" },
  { id: "qr-4", code: "W00000004", label: "QR #4" },
  { id: "qr-5", code: "W00000005", label: "QR #5" },
];

export default function WaitersPage() {
  const [waiters, setWaiters] = useState(INITIAL_WAITERS);
  const [editingId, setEditingId] = useState(null);
  const [editQr, setEditQr] = useState("");
  const [toast, setToast] = useState(null);

  // QR Pool state
  const [qrPool, setQrPool] = useState(INITIAL_QR_POOL);
  const [addingQr, setAddingQr] = useState(false);
  const [newCode, setNewCode] = useState("");
  const [newLabel, setNewLabel] = useState("");
  const [editingPoolId, setEditingPoolId] = useState(null);
  const [editPoolCode, setEditPoolCode] = useState("");
  const [editPoolLabel, setEditPoolLabel] = useState("");

  const showToast = (message, type = "success") => {
    setToast({ message, type });
    setTimeout(() => setToast(null), 3000);
  };

  // ── Swap logic ─────────────────────────────────────────────────────────────
  function saveEdit(waiterId) {
    const newQr = editQr;
    const currentWaiter = waiters.find((w) => w.id === waiterId);
    const oldQr = currentWaiter.qr_code;

    if (newQr === oldQr) {
      setEditingId(null);
      return;
    }

    // Who currently has the new QR?
    const otherWaiter = waiters.find((w) => w.qr_code === newQr && w.id !== waiterId);

    setWaiters((prev) =>
      prev.map((w) => {
        if (w.id === waiterId) return { ...w, qr_code: newQr };
        // Swap: give old QR to previous owner of new QR
        if (otherWaiter && w.id === otherWaiter.id) return { ...w, qr_code: oldQr };
        return w;
      })
    );

    setEditingId(null);
    setEditQr("");
    showToast(
      otherWaiter
        ? `QR tbaddel: ${currentWaiter.name} ↔ ${otherWaiter.name}`
        : "QR code tbeddel b najah!"
    );
  }

  function copyLink(waiter) {
    const url = `${window.location.origin}/?waiter=${waiter.qr_code}`;
    navigator.clipboard.writeText(url).then(() => showToast("Link copied!"));
  }

  // ── QR Pool CRUD ───────────────────────────────────────────────────────────
  function addPoolQr() {
    if (!newCode.trim()) return showToast("Kteb le code.", "error");
    if (qrPool.find((q) => q.code === newCode.trim()))
      return showToast("Had code kayen deja.", "error");
    setQrPool((prev) => [
      ...prev,
      { id: `qr-${Date.now()}`, code: newCode.trim(), label: newLabel.trim() || newCode.trim() },
    ]);
    setNewCode("");
    setNewLabel("");
    setAddingQr(false);
    showToast("QR code zdad!");
  }

  function savePoolEdit(id) {
    if (!editPoolCode.trim()) return;
    setQrPool((prev) =>
      prev.map((q) =>
        q.id === id
          ? { ...q, code: editPoolCode.trim(), label: editPoolLabel.trim() || editPoolCode.trim() }
          : q
      )
    );
    setEditingPoolId(null);
    showToast("QR code tbeddel!");
  }

  function deletePoolQr(id) {
    const qr = qrPool.find((q) => q.id === id);
    const inUse = waiters.find((w) => w.qr_code === qr?.code);
    if (inUse) return showToast(`Ma tqderch thayad — mosta3mal 3and ${inUse.name}.`, "error");
    setQrPool((prev) => prev.filter((q) => q.id !== id));
    showToast("QR code thayda!");
  }

  return (
    <div className="waiters-page">
      {toast && <div className={`toast toast-${toast.type}`}>{toast.message}</div>}

      <div className="waiters-header">
        <h1 className="dash-title">Waiter management</h1>
      </div>

      {/* ── Waiters grid ── */}
      <div className="waiters-grid">
        {waiters.map((w) => (
          <div key={w.id} className="waiter-card">
            <div className="wc-top">
              <div className="wc-avatar">{w.initials}</div>
              <div className="wc-info">
                <div className="wc-name">{w.name}</div>
                <div className="wc-id">ID #{w.id}</div>
              </div>
            </div>

            <div className="qr-section">
              <QRImage
                value={`${window.location.origin}/?waiter=${w.qr_code}`}
                waiterName={w.name}
                size={110}
              />
              <div className="qr-code-tag">{w.qr_code}</div>
            </div>

            <div className="card-actions">
              {editingId === w.id ? (
                <div className="qr-edit-form">
                  <label className="field-label">Khtar QR jdid</label>
                  <select
                    className="qr-select"
                    value={editQr}
                    onChange={(e) => setEditQr(e.target.value)}
                  >
                    {qrPool.map((q) => {
                      const owner = waiters.find((x) => x.qr_code === q.code);
                      const isMine = owner?.id === w.id;
                      return (
                        <option key={q.id} value={q.code}>
                          {q.label} ({q.code})
                          {isMine ? " — Dyal had waiter" : owner ? ` — 3and ${owner.name} (swap)` : " — Free"}
                        </option>
                      );
                    })}
                  </select>

                  {editQr && editQr !== w.qr_code && (() => {
                    const owner = waiters.find((x) => x.qr_code === editQr && x.id !== w.id);
                    return owner ? (
                      <div className="swap-info">
                        🔄 {w.name} ↔ {owner.name}
                      </div>
                    ) : null;
                  })()}

                  {editQr && (
                    <div className="qr-preview">
                      <QRImage
                        value={`${window.location.origin}/?waiter=${editQr}`}
                        waiterName={w.name}
                        size={75}
                      />
                    </div>
                  )}

                  <div className="qr-edit-actions">
                    <button className="confirm-btn" onClick={() => saveEdit(w.id)}>Save</button>
                    <button className="cancel-btn" onClick={() => setEditingId(null)}>Cancel</button>
                  </div>
                </div>
              ) : (
                <div className="action-row">
                  <button className="assign-btn" onClick={() => { setEditingId(w.id); setEditQr(w.qr_code); }}>
                    Change QR
                  </button>
                  <button className="copy-link" onClick={() => copyLink(w)}>
                    Copy link ↗
                  </button>
                </div>
              )}
            </div>
          </div>
        ))}
      </div>

      {/* ── QR Pool ── */}
      <div className="qr-pool-section">
        <div className="qr-pool-header">
          <h2>QR Codes Pool</h2>
          <button className="add-btn" onClick={() => setAddingQr(true)}>+ Add QR</button>
        </div>

        {addingQr && (
          <div className="add-form">
            <input
              autoFocus
              className="name-input"
              placeholder="Code (e.g. W00000006)"
              value={newCode}
              onChange={(e) => setNewCode(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && addPoolQr()}
            />
            <input
              className="name-input"
              placeholder="Label (e.g. QR #6)"
              value={newLabel}
              onChange={(e) => setNewLabel(e.target.value)}
            />
            {newCode && (
              <div className="qr-preview">
                <QRImage
                  value={`${window.location.origin}/?waiter=${newCode}`}
                  waiterName={newLabel || newCode}
                  size={80}
                />
              </div>
            )}
            <div className="form-actions">
              <button className="confirm-btn" onClick={addPoolQr}>Add</button>
              <button className="cancel-btn" onClick={() => { setAddingQr(false); setNewCode(""); setNewLabel(""); }}>Cancel</button>
            </div>
          </div>
        )}

        <div className="qr-pool-grid">
          {qrPool.map((qr) => {
            const owner = waiters.find((w) => w.qr_code === qr.code);
            return (
              <div key={qr.id} className={`qr-pool-card ${owner ? "qr-assigned" : ""}`}>
                {editingPoolId === qr.id ? (
                  <div className="pool-edit-form">
                    <input className="name-input" value={editPoolCode} onChange={(e) => setEditPoolCode(e.target.value)} placeholder="Code" />
                    <input className="name-input" value={editPoolLabel} onChange={(e) => setEditPoolLabel(e.target.value)} placeholder="Label" />
                    <div className="form-actions">
                      <button className="confirm-btn" onClick={() => savePoolEdit(qr.id)}>Save</button>
                      <button className="cancel-btn" onClick={() => setEditingPoolId(null)}>Cancel</button>
                    </div>
                  </div>
                ) : (
                  <>
                    <QRImage
                      value={`${window.location.origin}/?waiter=${qr.code}`}
                      waiterName={owner?.name || ""}
                      size={90}
                    />
                    <div className="pool-qr-label">{qr.label}</div>
                    <div className="pool-qr-code">{qr.code}</div>
                    {owner
                      ? <div className="pool-assigned-badge">→ {owner.name}</div>
                      : <div className="pool-free-badge">Free</div>
                    }
                    <div className="pool-actions">
                      <button className="assign-btn" onClick={() => { setEditingPoolId(qr.id); setEditPoolCode(qr.code); setEditPoolLabel(qr.label); }}>Edit</button>
                      <button className="unassign-btn" onClick={() => deletePoolQr(qr.id)}>Delete</button>
                    </div>
                  </>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}