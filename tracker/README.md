# SHASE Vault — live history tracker (members only)

One page that reads the Vault's full on-chain history and pairs every movement with a member
or a proposal. Static files, no server, no build step. Open `index.html` to see the demo.

## How it pairs things
- **Members:** `config.js → members`. Any transfer from a member's address = their contribution
  (or entry fee if it's exactly $200). Payouts to a member = exit.
- **Proposals and events:** `config.js → events`, keyed by transaction hash. Adds the proposal ID, a label and a note.
- **Who signed:** pulled automatically from Safe's transaction service when available.
- **Everything else** is still shown, auto-labeled, and flagged **untagged** until you add it to `config.js`.

## Go live (about 20 minutes, free)
1. Put the Vault address and both members' addresses in `config.js`. Commit.
2. Cloudflare dashboard → Workers & Pages → Create → Pages → connect GitHub → repo `raul757/drmz`,
   branch of your choice, **root directory `tracker`**, no build command. Deploy.
3. In `config.js`, set `explorerApi: "/api"` (uses the included proxy). Commit; it redeploys itself.
4. **Make it members-only:** Cloudflare Zero Trust (free up to 50 users) → Access → add an
   application for the Pages URL → policy "emails: raul@shasedrmz.org, dennis@shasedrmz.org".
   Members log in with a one-time code sent to their email.
5. Optional: a custom domain such as vault.shasedrmz.org (CNAME in Squarespace DNS → the Pages URL).

**Tagging a new trade afterwards:** edit `config.js` on github.com, add the transaction hash under `events`, commit. The site updates in about a minute.

## Notes
- Data source: Blockscout (Base), free and public. On-chain data is public by nature. Access hides
  *which* address is the Vault, not the chain itself.
- `sample-data.js` is used only when `vault` is empty, or with `?demo` in the URL.
