// SHASE Vault tracker — reads one wallet's full history and pairs every
// movement with a member or an event. Static, no build step, no server.
(() => {
  const C = window.SHASE_CONFIG;
  const DEMO = !C.vault || new URLSearchParams(location.search).has("demo");
  const VAULT = (DEMO ? window.SHASE_DEMO.vault : C.vault).toLowerCase();
  const $ = (s) => document.querySelector(s);

  // ---------- address book ----------
  const memberOf = {};
  C.members.forEach((m) => m.addresses.forEach((a) => (memberOf[a.toLowerCase()] = m.name)));
  const labelOf = Object.fromEntries(Object.entries(C.labels || {}).map(([k, v]) => [k.toLowerCase(), v]));
  const events = Object.fromEntries(Object.entries({ ...(C.events || {}), ...(DEMO ? window.SHASE_DEMO.events : {}) }).map(([k, v]) => [k.toLowerCase(), v]));
  const START = DEMO ? window.SHASE_DEMO.startDate : C.startDate;
  const short = (a) => (a ? a.slice(0, 6) + "…" + a.slice(-4) : "");
  const who = (a) => memberOf[a] || labelOf[a] || short(a);

  // ---------- fetching ----------
  const addrOf = (x) => (typeof x === "string" ? x : x && x.hash) || "";
  async function getAll(path, maxPages = 10) {
    let items = [], params = "";
    for (let i = 0; i < maxPages; i++) {
      const sep = path.includes("?") ? "&" : "?";
      const r = await fetch(`${C.chain.explorerApi}${path}${params ? sep + params : ""}`);
      if (!r.ok) throw new Error(`${r.status} on ${path}`);
      const j = await r.json();
      items = items.concat(j.items || []);
      if (!j.next_page_params) break;
      params = new URLSearchParams(j.next_page_params).toString();
    }
    return items;
  }
  async function getJSON(path) {
    const r = await fetch(`${C.chain.explorerApi}${path}`);
    if (!r.ok) throw new Error(`${r.status} on ${path}`);
    return r.json();
  }
  async function getSigners() {
    // Optional: who confirmed each Safe transaction. Fails quietly if unavailable.
    try {
      const r = await fetch(`${C.chain.safeApi}/safes/${C.vault}/multisig-transactions/?executed=true&limit=100`);
      if (!r.ok) return {};
      const j = await r.json();
      const map = {};
      (j.results || []).forEach((t) => {
        if (t.transactionHash) map[t.transactionHash.toLowerCase()] = (t.confirmations || []).map((c) => c.owner.toLowerCase());
      });
      return map;
    } catch { return {}; }
  }
  async function load() {
    if (DEMO) return window.SHASE_DEMO;
    const v = VAULT;
    const [transfers, txs, internals, tokens, info, signers] = await Promise.all([
      getAll(`/addresses/${v}/token-transfers?type=ERC-20`),
      getAll(`/addresses/${v}/transactions`),
      getAll(`/addresses/${v}/internal-transactions`).catch(() => []),
      getJSON(`/addresses/${v}/tokens?type=ERC-20`).then((j) => j.items || []).catch(() => []),
      getJSON(`/addresses/${v}`).catch(() => ({})),
      getSigners()
    ]);
    return { vault: v, transfers, txs, internals, tokens, info, signers };
  }

  // ---------- turning raw chain data into a history ----------
  const units = (value, decimals) => Number(value) / 10 ** Number(decimals || 18);
  const txHashOf = (x) => (x.transaction_hash || x.tx_hash || x.hash || "").toLowerCase();

  function build(d) {
    const byHash = {};
    const get = (h, ts) => (byHash[h] ||= { hash: h, time: new Date(ts), ins: [], outs: [], failed: false });

    d.transfers.forEach((t) => {
      const h = txHashOf(t), from = addrOf(t.from).toLowerCase(), to = addrOf(t.to).toLowerCase();
      const amt = units(t.total?.value, t.total?.decimals ?? t.token?.decimals);
      const leg = { symbol: t.token?.symbol || "?", amount: amt, from, to, rate: Number(t.token?.exchange_rate) || null };
      const e = get(h, t.timestamp);
      if (to === d.vault) e.ins.push(leg);
      if (from === d.vault) e.outs.push(leg);
    });
    const ethLeg = (x) => {
      const val = units(x.value, 18);
      if (!val) return;
      const from = addrOf(x.from).toLowerCase(), to = addrOf(x.to).toLowerCase();
      const e = get(txHashOf(x), x.timestamp);
      const leg = { symbol: "ETH", amount: val, from, to, rate: Number(d.info?.exchange_rate) || null };
      if (to === d.vault) e.ins.push(leg);
      if (from === d.vault) e.outs.push(leg);
    };
    d.txs.forEach((t) => {
      const e = get(txHashOf(t), t.timestamp);
      if (t.status && t.status !== "ok") e.failed = true;
      e.method = t.method || e.method;
      ethLeg(t);
    });
    (d.internals || []).forEach(ethLeg);

    return Object.values(byHash).map((e) => classify(e, d)).sort((a, b) => b.time - a.time);
  }

  function classify(e, d) {
    const tag = events[e.hash];
    const near = (x, target) => Math.abs(x - target) < 0.01;
    let type = "other", title = "", member = null;

    if (e.ins.length && e.outs.length) {
      type = "trade";
      title = `Swap ${fmtLegs(e.outs)} → ${fmtLegs(e.ins)}`;
    } else if (e.ins.length) {
      const src = e.ins[0].from;
      member = memberOf[src] || null;
      const amt = e.ins.reduce((s, l) => s + l.amount, 0);
      if (member && near(amt, C.entryFee)) { type = "fee"; title = `${member} paid the entry fee`; }
      else if (member) { type = "contribution"; title = `${member} contributed ${fmtLegs(e.ins)}`; }
      else { type = "in"; title = `Received ${fmtLegs(e.ins)} from ${who(src)}`; }
    } else if (e.outs.length) {
      const dst = e.outs[0].to;
      member = memberOf[dst] || null;
      if (member) { type = "exit"; title = `Paid out ${fmtLegs(e.outs)} to ${member}`; }
      else { type = "out"; title = `Sent ${fmtLegs(e.outs)} to ${who(dst)}`; }
    } else {
      type = "admin"; title = e.method ? `Vault action: ${e.method}` : "Vault action";
    }
    if (e.failed) { type = "failed"; title = "Failed: " + title; }

    const signers = (d.signers?.[e.hash] || []).map((a) => memberOf[a] || short(a));
    const usd = [...e.ins, ...e.outs].reduce((s, l) => s + (l.rate ? l.amount * l.rate : 0), 0) / (e.ins.length && e.outs.length ? 2 : 1);
    return {
      ...e, type, member, signers, usd,
      title: tag?.label ? `${tag.label}` : title,
      auto: title,
      proposal: tag?.proposal || null,
      note: tag?.note || null,
      tagged: !!tag || type === "contribution" || type === "fee",
      week: weekOf(e.time)
    };
  }

  const fmtNum = (n) => n >= 1000 ? n.toLocaleString("en-US", { maximumFractionDigits: 0 }) : n >= 1 ? n.toLocaleString("en-US", { maximumFractionDigits: 2 }) : n.toPrecision(3);
  const fmtLegs = (legs) => legs.map((l) => `${fmtNum(l.amount)} ${l.symbol}`).join(" + ");
  const fmtUsd = (n) => "$" + n.toLocaleString("en-US", { maximumFractionDigits: n < 100 ? 2 : 0 });
  function weekOf(t) {
    const start = new Date(START + "T00:00:00Z");
    const w = Math.floor((t - start) / (7 * 864e5)) + 1;
    return w >= 1 ? w : null;
  }

  // ---------- rendering ----------
  const TYPE = {
    contribution: "Contribution", fee: "Entry fee", trade: "Trade", in: "Incoming",
    out: "Outgoing", exit: "Payout", admin: "Vault", failed: "Failed", other: "Other"
  };
  let history = [], filter = "all", person = "all", lastHashes = new Set();

  function holdings(d) {
    if (DEMO) return d.holdings;
    const list = (d.tokens || []).map((t) => {
      const amt = units(t.value, t.token?.decimals);
      const rate = Number(t.token?.exchange_rate) || 0;
      return { symbol: t.token?.symbol, amount: amt, usd: amt * rate };
    });
    const eth = units(d.info?.coin_balance || 0, 18);
    if (eth) list.push({ symbol: "ETH", amount: eth, usd: eth * (Number(d.info?.exchange_rate) || 0) });
    return list.filter((h) => h.amount > 0).sort((a, b) => b.usd - a.usd);
  }

  function render(d) {
    const hold = holdings(d);
    const total = hold.reduce((s, h) => s + h.usd, 0);
    const contrib = history.filter((h) => h.type === "contribution");
    const perMember = C.members.map((m) => ({
      name: m.name,
      total: contrib.filter((h) => h.member === m.name).reduce((s, h) => s + h.ins.reduce((x, l) => x + l.amount, 0), 0),
      count: contrib.filter((h) => h.member === m.name).length
    }));
    const untagged = history.filter((h) => !h.tagged).length;

    $("#addr").textContent = short(d.vault);
    $("#addr").title = d.vault;
    $("#demo").hidden = !DEMO;
    $("#stats").innerHTML = `
      <div><span class="k">Vault value</span><span class="v">${fmtUsd(total)}</span></div>
      <div><span class="k">Contributed</span><span class="v">${fmtUsd(perMember.reduce((s, m) => s + m.total, 0))}</span></div>
      <div><span class="k">Events</span><span class="v">${history.length}</span></div>
      <div><span class="k">Untagged</span><span class="v ${untagged ? "warn" : ""}">${untagged}</span></div>`;
    $("#holdings").innerHTML = hold.map((h) => `
      <div class="hold"><span>${h.symbol}</span><span>${fmtNum(h.amount)}</span><span class="muted">${fmtUsd(h.usd)} · ${total ? Math.round((h.usd / total) * 100) : 0}%</span></div>`).join("");
    $("#members").innerHTML = perMember.map((m) => `
      <button class="member ${person === m.name ? "on" : ""}" data-person="${m.name}">
        <span class="name">${m.name}</span><span class="muted">${m.count} contributions · ${fmtUsd(m.total)}</span>
      </button>`).join("");
    renderList();
  }

  function renderList() {
    const rows = history.filter((h) =>
      (filter === "all" || h.type === filter || (filter === "untagged" && !h.tagged)) &&
      (person === "all" || h.member === person || h.signers.includes(person)));
    let lastWeek;
    $("#list").innerHTML = rows.map((h) => {
      const head = h.week !== lastWeek ? `<li class="week">${h.week ? "Week " + h.week : "Before week 1"}</li>` : "";
      lastWeek = h.week;
      const isNew = lastHashes.size && !lastHashes.has(h.hash);
      return head + `
      <li class="row ${isNew ? "new" : ""}">
        <span class="time">${h.time.toLocaleDateString("en-GB", { day: "2-digit", month: "short" })}<br><span class="muted">${h.time.toLocaleTimeString("en-GB", { hour: "2-digit", minute: "2-digit" })}</span></span>
        <span class="type t-${h.type}">${TYPE[h.type]}</span>
        <span class="what">
          <span class="title">${h.title}</span>
          <span class="meta">
            ${h.proposal ? `<span class="chip">${h.proposal}</span>` : ""}
            ${h.member ? `<span class="chip">${h.member}</span>` : ""}
            ${h.signers.length ? `<span class="muted">Signed by ${h.signers.join(", ")}</span>` : ""}
            ${h.title !== h.auto ? `<span class="muted">${h.auto}</span>` : ""}
            ${!h.tagged ? `<span class="chip warn">untagged</span>` : ""}
          </span>
          ${h.note ? `<span class="note">${h.note}</span>` : ""}
        </span>
        <span class="amt">${h.usd ? fmtUsd(h.usd) : ""}</span>
        <a class="tx" href="${C.chain.explorerUrl}/tx/${h.hash}" target="_blank" rel="noopener">${short(h.hash)} ↗</a>
      </li>`;
    }).join("") || `<li class="empty">Nothing here yet.</li>`;
  }

  // ---------- controls ----------
  document.addEventListener("click", (ev) => {
    const f = ev.target.closest("[data-filter]");
    if (f) {
      filter = f.dataset.filter;
      document.querySelectorAll("[data-filter]").forEach((b) => b.classList.toggle("on", b === f));
      renderList();
    }
    const p = ev.target.closest("[data-person]");
    if (p) {
      person = person === p.dataset.person ? "all" : p.dataset.person;
      document.querySelectorAll("[data-person]").forEach((b) => b.classList.toggle("on", b.dataset.person === person));
      renderList();
    }
    if (ev.target.closest("#copy")) navigator.clipboard?.writeText(VAULT);
  });

  async function tick() {
    $("#status").textContent = "Syncing…";
    try {
      const d = await load();
      const next = build(d);
      if (history.length) lastHashes = new Set(history.map((h) => h.hash));
      history = next;
      render(d);
      $("#status").textContent = DEMO ? "Demo · sample data" : `Live · updated ${new Date().toLocaleTimeString("en-GB", { hour: "2-digit", minute: "2-digit" })}`;
      $("#dot").className = "dot ok";
    } catch (err) {
      console.error(err);
      $("#status").textContent = "Couldn't reach the chain. Retrying…";
      $("#dot").className = "dot err";
    }
  }
  tick();
  if (!DEMO) setInterval(tick, (C.refreshSeconds || 60) * 1000);
})();
