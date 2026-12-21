import React from "react";

export default function Header() {
  return (
    <header className="site-header">
      <div className="brand-mark">KRAKEN<span>://</span></div>
      <div className="status-pill"><span className="status-dot" /> SIMULATION MODE</div>
    </header>
  );
}
