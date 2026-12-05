// SHASE Vault tracker — configuration
// This is the only file you edit. Everything else reads from it.
// Members-only: this file contains the Vault address. Don't put it on the public site.

window.SHASE_CONFIG = {
  // The Vault (Safe multisig) address on Base. Copy it from app.safe.global.
  // Leave empty to run in DEMO mode with sample data.
  vault: "",

  chain: {
    name: "Base",
    // Free, no key. When hosted on Cloudflare Pages, use "/api" instead: the included
    // proxy (functions/api) fetches from Blockscout and avoids browser CORS errors.
    explorerApi: "https://base.blockscout.com/api/v2",
    explorerUrl: "https://base.blockscout.com",               // links to each transaction
    safeApi: "https://safe-transaction-base.safe.global/api/v1" // who signed what (optional)
  },

  startDate: "2026-12-07",       // Monday of week 1
  contribution: 50,              // weekly amount (USDC)
  entryFee: 200,                 // one-time (normally sent to the Treasury, not the Vault)
  refreshSeconds: 60,

  // Members: name + every address they send from or sign with (lowercase or checksummed).
  members: [
    { name: "Raul",   addresses: ["0x0000000000000000000000000000000000000001"] },
    { name: "Dennis", addresses: ["0x0000000000000000000000000000000000000002"] }
  ],

  // Known counterparties that aren't members (exchanges, DEX routers, the Treasury...).
  labels: {
    // "0xabc...": "Treasury",
  },

  // Pair transactions with events. Key = transaction hash.
  // Anything not listed here is still shown, auto-classified, and flagged "untagged".
  events: {
    // "0xHASH": { proposal: "SHASE-P-002", label: "Buy ETH (Core)", note: "Thesis: ..." },
  }
};
