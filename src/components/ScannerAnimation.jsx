import React from "react";

export default function ScannerAnimation() {
  return (
    <section className="scanner-panel" aria-label="Decorative scanner animation">
      <div className="scanner-grid" />
      <div className="scanner-ring"><span /></div>
      <div className="scanner-line" />
      <p className="scanner-label">SIMULATED SCAN IN PROGRESS</p>
    </section>
  );
}
