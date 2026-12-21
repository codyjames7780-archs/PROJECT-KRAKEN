// Local-only game simulation. This module performs no network requests.
const ALLOWED_DEMO_CODE = "KRAKEN-GAME-DEMO-2048";

export async function runDemoCheck(code) {
  if (code !== ALLOWED_DEMO_CODE) {
    throw new Error("Only the built-in fictional demo code is accepted.");
  }

  return {
    success: true,
    message: "Demo complete: fictional wallet scenario verified locally."
  };
}
