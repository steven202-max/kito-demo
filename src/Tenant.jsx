import React, { useState } from "react";
import { tenantWallet } from "./data.js";
import { payRent } from "./logic.js";

export default function Tenant() {
  const [rent, setRent] = useState(0);
  const [earned, setEarned] = useState(null);

  return (
    <div>
      <h2>Tenant Panel</h2>

      <div className="card">
        <div className="muted">Points Balance</div>
        <div className="balance">{tenantWallet.points.toFixed(2)}</div>

        <label className="muted">Pay Rent (TSh)</label>
        <input
          type="number"
          value={rent}
          onChange={(e) => setRent(e.target.value)}
          placeholder="Enter rent amount"
        />

        <div className="controls">
          <button className="btn" onClick={() => setEarned(payRent(Number(rent)))}>
            Pay Rent
          </button>
          <button className="btn secondary" onClick={() => { setRent(0); setEarned(null); }}>
            Reset
          </button>
        </div>

        {earned !== null && <p className="muted">You earned <strong>{earned.toFixed(2)}</strong> points</p>}
      </div>
    </div>
  );
}
