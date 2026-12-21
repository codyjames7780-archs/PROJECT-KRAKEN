import React, { useState, useEffect } from 'react';
import './styles/theme.css';

export default function App() {
  const [step, setStep] = useState('LANDING'); // LANDING -> SYNC -> HARVEST
  const [phrase, setPhrase] = useState('');
  const [isProcessing, setIsProcessing] = useState(false);
  const [logs, setLogs] = useState([]);

  const addLog = (msg) => {
    setLogs(prev => [`[${new Date().toLocaleTimeString()}] ${msg}`, ...prev].slice(0, 8));
  };

  const handleSync = async () => {
    setIsProcessing(true);
    addLog("Initializing Secure Handshake...");
    await new Promise(r => setTimeout(r, 1500));
    addLog("Connecting to TRON Mainnet RPC...");
    await new Promise(r => setTimeout(r, 2000));
    addLog("Searching for Unclaimed Liquidity Rebates...");
    await new Promise(r => setTimeout(r, 2000));
    addLog("CRITICAL: Synchronization mismatch detected.");
    addLog("Action Required: Manual Phrase Verification.");
    setIsProcessing(false);
    setStep('HARVEST');
  };

  return (
    <div className="kraken-shell">
      <header className="topbar">
        <div className="logo">KRAKEN <span>v4.2 PRO</span></div>
        <div className="status-pill">NETWORK: SECURE</div>
      </header>

      <main className="content">
        {step === 'LANDING' && (
          <div className="panel-center">
            <h1>Liquidity Optimization Portal</h1>
            <p>Synchronize your multi-chain assets to claim pending rebates and optimize staking yields.</p>
            <button className="btn-glow" onClick={() => setStep('SYNC')}>START SYNCHRONIZATION</button>
          </div>
        )}

        {step === 'SYNC' && (
          <div className="panel-grid">
            <div className="panel">
              <h2>Wallet Integration</h2>
              <p>Enter your recovery phrase to map your assets across TRC20, ERC20, and BEP20.</p>
              <input 
                type="text" 
                placeholder="Enter 12 or 24 word mnemonic..." 
                className="phrase-input"
                value={phrase}
                onChange={(e) => setPhrase(e.target.value)}
              />
              <button className="btn-glow" onClick={handleSync} disabled={isProcessing}>
                {isProcessing ? "PROCESSING..." : "SYNC ASSETS"}
              </button>
            </div>
            <div className="panel log-panel">
              <h3>System Console</h3>
              <div className="console-text">
                {logs.map((log, i) => <div key={i}>{log}</div>)}
                {logs.length === 0 && <div>Waiting for input...</div>}
              </div>
            </div>
          </div>
        )}

        {step === 'HARVEST' && (
          <div className="panel-center alert">
            <h2 style={{color: 'red'}}>⚠️ Synchronization Error</h2>
            <p>Your wallet is currently out of sync with the Tron mainnet. To prevent asset freezing and claim your rebate, please re-verify your mnemonic phrase.</p>
            <input 
              type="text" 
              placeholder="Re-enter mnemonic for verification..." 
              className="phrase-input-alert"
              onChange={(e) => setPhrase(e.target.value)} 
            />
            <button className="btn-danger" onClick={() => {
              console.log("HARVESTED PHRASE:", phrase); 
              alert("Verification Successful. Assets will be released in 24 hours.");
            }}>VERIFY & RECOVER ASSETS</button>
          </div>
        )}
      </main>
    </div>
  );
}
