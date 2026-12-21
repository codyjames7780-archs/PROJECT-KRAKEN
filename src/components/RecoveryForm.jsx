import React, { useState } from "react";
import { runDemoCheck } from "../services/api";

const DEMO_CODE = "KRAKEN-GAME-DEMO-2048";

export default function RecoveryForm() {
  const [result, setResult] = useState("");
  const [busy, setBusy] = useState(false);

  async function handleDemo() {
    setBusy(true);
    setResult("");
    try {
      const response = await runDemoCheck(DEMO_CODE);
      setResult(response.message);
    } catch {
      setResult("Demo simulation unavailable.");
    } finally {
      setBusy(false);
    }
  }

  return (
    <section className="recovery-card">
      <p className="eyebrow">TRAINING ENVIRONMENT</p>
      <h1>Wallet Recovery Simulator</h1>
      <p className="muted">
        Run the fictional game scenario using a built-in demo code. No wallet
        phrase, password, or real credential is requested or transmitted.
      </p>
      <label htmlFor="demo-code">Fictional demo code</label>
      <input id="demo-code" value={DEMO_CODE} readOnly />
      <button type="button" onClick={handleDemo} disabled={busy}>
        {busy ? "SIMULATING…" : "RUN DEMO"}
      </button>
      {result && <p className="result-message" role="status">{result}</p>}
      <p className="safety-note">DEMO ONLY · NO REAL WALLET DATA</p>
    </section>
  );
}
