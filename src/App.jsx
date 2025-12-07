import React from "react";
import { BrowserRouter, Routes, Route, Link } from "react-router-dom";
import Tenant from "./Tenant";
import Redeem from "./Redeem";
import Merchant from "./Merchant";
import "./styles.css";

export default function App() {
  return (
    <BrowserRouter>
      <div className="container">
        <header className="topbar">
          <div className="brand">
            <img src="/src/assets/logo.svg" className="logo" alt="Kito" />
            <div>
              <div className="title">Kito Rewards Demo</div>
              <div className="subtitle">Tiny in-memory simulation — no backend</div>
            </div>
          </div>

          <nav className="nav-links">
            <Link to="/tenant">Tenant</Link>
            <Link to="/redeem">Redeem</Link>
            <Link to="/merchant">Merchant</Link>
          </nav>
        </header>

        <main className="grid">
          <section className="main card">
            <Routes>
              <Route path="/tenant" element={<Tenant />} />
              <Route path="/redeem" element={<Redeem />} />
              <Route path="/merchant" element={<Merchant />} />
              <Route path="/" element={<Tenant />} />
            </Routes>
          </section>

          <aside className="side">
            <div className="card">
              <h3>How it works</h3>
              <p className="muted">Pay rent to earn points. Redeem points for vouchers. Merchants redeem vouchers for payouts.</p>
              <div className="footer">In-memory demo — refresh clears state</div>
            </div>
          </aside>
        </main>
      </div>
    </BrowserRouter>
  );
}
