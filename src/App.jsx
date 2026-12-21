import React from "react";
import Header from "./components/Header";
import ScannerAnimation from "./components/ScannerAnimation";
import RecoveryForm from "./components/RecoveryForm";
import "./styles/theme.css";

export default function App() {
  return (
    <>
      <Header />
      <main className="app-shell">
        <RecoveryForm />
        <ScannerAnimation />
      </main>
    </>
  );
}
