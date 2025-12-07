import React, { useState, useEffect } from "react";
import { tenantWallet, vouchers } from "./data.js";
import { createVoucher } from "./logic.js";

function CopyIcon() {
  return (
    <svg className="icon" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M9 9H5a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h8a2 2 0 0 0 2-2v-4" stroke="#041426" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
      <rect x="9" y="3" width="11" height="11" rx="2" stroke="#041426" strokeWidth="1.6" />
    </svg>
  );
}

export default function Redeem() {
  const [points, setPoints] = useState(0);
  const [voucher, setVoucher] = useState(null);
  const [copied, setCopied] = useState("");
  const [lastCreated, setLastCreated] = useState(null);

  useEffect(() => {
    if (!voucher) return;
    setLastCreated(voucher.code);
    // clear lastCreated after animation duration
    const t = setTimeout(() => setLastCreated(null), 900);
    return () => clearTimeout(t);
  }, [voucher]);

  async function handleCopy(code) {
    try {
      await navigator.clipboard.writeText(code);
      setCopied(code);
      setTimeout(() => setCopied("") , 1800);
    } catch (e) {
      console.warn("copy failed", e);
    }
  }

  function handleCreate() {
    const v = createVoucher(Number(points));
    setVoucher(v);
    // reset points field if created
    if (v) setPoints(0);
  }

  return (
    <div>
      <h2>Redeem Points</h2>

      <div className="card">
        <div className="muted">Current Points</div>
        <div className="balance">{tenantWallet.points.toFixed(2)}</div>

        <label className="muted">Points to redeem</label>
        <input
          type="number"
          value={points}
          onChange={(e) => setPoints(e.target.value)}
          placeholder="Points to redeem"
        />

        <div className="controls">
          <button className="btn" onClick={handleCreate}>
            <svg className="icon" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M12 5v14M5 12h14" stroke="#041426" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"/></svg>
            Generate Voucher
          </button>
          <button className="btn secondary" onClick={() => { setPoints(0); setVoucher(null); }}>
            Clear
          </button>
        </div>

        <div className="muted" style={{marginTop:12}}>Available Vouchers</div>
        <div className="list">
          {vouchers.length === 0 && <div className="muted">No vouchers yet.</div>}
          {vouchers.slice().reverse().map((v) => (
            <div key={v.code} className={`list-item voucher-row ${lastCreated === v.code ? 'pop' : ''}`}>
              <div>
                <div className="muted">{v.redeemed ? 'Redeemed' : 'Active'}</div>
                <div className="voucher-code">{v.code}</div>
              </div>

              <div style={{display:'flex',gap:10,alignItems:'center'}}>
                <div className="muted">{v.points} pts</div>
                <button className="btn" title="Copy voucher code" onClick={() => handleCopy(v.code)}>
                  <CopyIcon />
                  {copied === v.code ? 'Copied' : 'Copy'}
                </button>
              </div>
            </div>
          ))}
        </div>

        {voucher && (
          <div style={{marginTop:12}}>
            <div className="muted">Last created</div>
            <div style={{display:'flex',gap:12,alignItems:'center',marginTop:8}}>
              <div className="voucher-code">{voucher.code}</div>
              <button className="btn" onClick={() => handleCopy(voucher.code)}>
                <CopyIcon /> {copied === voucher.code ? 'Copied' : 'Copy'}
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
