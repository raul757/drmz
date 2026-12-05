# THE CATALOGUE
### The living playbook of the SHASE Vault · v0.1 (draft)

> The flexible layer. It changes by ordinary vote, at any time, and gets a full rewrite every
> quarter. It can be stricter than the Whitelist, never looser.

---

## 1. Asset tiers

| Tier | What | Max per asset | Max for the whole tier | Leverage |
|---|---|---|---|---|
| **Reserve** | USDC, (EURC) | — | min 20% (Whitelist) | — |
| **Core** | BTC, ETH | 50% | 80% | up to 3× |
| **Growth** | Top-20 assets by market cap with real usage (e.g. SOL), tokenized gold/indices if available | 15% | 40% | up to 2× |
| **Experimental** | Anything else on this list, voted onto it one by one | 5% | 10% | none |

**Never on the list:** tokens under $50M market cap, tokens less than 6 months old,
anything a member is paid to promote, and anything where a member has inside knowledge.

To add an asset to the list: an ordinary proposal explaining why, which tier it belongs in, and what would get it removed.

## 2. Leverage policy
- Default is **1×**. Leverage needs its own justification in the proposal.
- Every leveraged position has a **stop-loss set at entry**, executed on-chain or by the agreed executor.
- At most **2 leveraged positions** open at once.
- No leverage while the Vault has 3 or fewer lives (Whitelist 6.7).

## 3. Position rules
- **Risk per proposal:** at most 2% of the Vault. The Whitelist's ceiling is 5%; this is our stricter default.
- **Size from risk, not hope:** size = (2% of the Vault) ÷ (distance to stop).
- **Anti-FOMO:** no entry within **12 hours** of the news it's based on, unless every member agrees it's urgent.
- **Time stop:** if the thesis hasn't played out by its stated horizon, the position is closed or re-proposed.

## 4. Proposal format (copy this into every proposal thread)
```
SHASE-P-[number] · [BUY / SELL / CLOSE / CHANGE]
Asset & tier:
Size: $____ (__% of Vault)       Leverage: _×
Entry: ____   Stop: ____   Target: ____   Horizon: __ days
Max loss: $____ (__% of Vault)
Thesis (3 sentences max):
Pre-mortem: how this trade dies:
Sources (news, data, opinions):
Devil's advocate (filled by this week's DA):
```

## 5. Sources & signals
- **#signals channel:** anyone drops news, charts, threads. No discussion there, only links plus one line each.
- **Sunday digest:** this week's Devil's Advocate summarizes #signals in 5 bullets before the Monday cycle.
- **Opinions are welcome, but labeled:** every source is tagged as [data], [news] or [opinion].

## 6. Review scoring
Every closed position gets one of four verdicts:
**Right** (good thesis, good result) · **Lucky** (bad thesis, good result) ·
**Unlucky** (good thesis, bad result) · **Wrong** (bad thesis, bad result).
We count "Lucky" as a mistake. The goal is good decisions, not good luck.

## 7. Open questions for the first quarterly review
- Do we add tokenized stocks or ETFs once we can hold them in the Vault?
- Should the Experimental tier be closed until we have 10 reviewed verdicts?
- Weekly contribution in USD or EUR?
