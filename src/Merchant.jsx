import React, { useState } from "react";
import { redeemVoucher } from "./logic.js";

export default function Merchant() {
  const [code, setCode] = useState("");
  const [result, setResult] = useState(null);

  return (
    <div>
      <h2>Merchant Panel</h2>

      <div className="card">
        <label className="muted">Voucher Code</label>
        <input
          value={code}
          onChange={(e) => setCode(e.target.value)}
          placeholder="Enter voucher code"
        />

        <div className="controls">
          <button className="btn" onClick={() => setResult(redeemVoucher(code))}>
            Redeem Voucher
          </button>
          <button className="btn secondary" onClick={() => { setCode(""); setResult(null); }}>
            Clear
          </button>
        </div>

        {result && (
          <div className="list">
            <div className="list-item">
              <div>
                <div className="muted">Payout</div>
                <div className="balance">{result.payout.toFixed(2)} TSh</div>
              </div>
              <div>
                <div className="muted">Kito Profit</div>
                <div className="muted">{result.profit.toFixed(2)} TSh</div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
