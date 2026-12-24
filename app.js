// The page program. You do not need to edit this file.
const S = SETTINGS, app = document.getElementById("app"), page = document.body.dataset.page;
const esc = s => String(s ?? "").replace(/[&<>"']/g, c => "&#" + c.charCodeAt(0) + ";");
const fill = (t, o) => t.replace(/\{(\w+)\}/g, (m, k) => k in o ? o[k] : m);
const url = u => /^https:\/\//i.test(u || "") ? esc(u) : "#";
const store = { get() { try { return localStorage.getItem("lang"); } catch { return null; } }, set(v) { try { localStorage.setItem("lang", v); } catch {} } };
let lang = [new URLSearchParams(location.search).get("lang"), store.get(), S.defaultLanguage].find(l => S.text[l]) || "en";
let rows = [], resultsDay = "", failed = false, shown = 20, tab = "profit", asked = "", typed = "";

const CUP = t => `<svg role="img" aria-label="${esc(t)}" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#a86400" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M7 3h10v7a5 5 0 0 1-10 0z" fill="#ffc42e"/><path d="M7 5H3.5v1.5A3.5 3.5 0 0 0 7 10M17 5h3.5v1.5A3.5 3.5 0 0 1 17 10M12 15v4M8 21h8"/></svg>`;

// ---------- ranking.csv ----------
const mask = a => a.includes("*") || a.length < 5 ? a : a.slice(0, 2) + "****" + a.slice(-2);
function parse(csv) {
  const lines = csv.replace(/^\uFEFF/, "").split(/\r?\n/).filter(l => l.trim());
  if (!lines.length) throw Error("ranking.csv is empty");
  const sep = ["\t", ";", ","].find(x => lines[0].includes(x));
  const cells = l => { const out = [""]; let q = false; for (const c of l) { if (c === '"') q = !q; else if (c === sep && !q) out.push(""); else out[out.length - 1] += c; } return out.map(x => x.trim()); };
  const head = cells(lines[0].toLowerCase()), col = re => head.findIndex(h => re.test(h));
  const ix = [col(/account|login/), col(/profit|roi/), col(/lot|volume/), col(/position|trades|deals/)];
  if (ix.includes(-1)) throw Error("ranking.csv: a column is missing in: " + lines[0]);
  // The day the results belong to: the newest date in the "date" column
  const d = head.findIndex(h => /^date/.test(h));
  const day = v => { const m = /^(\d{4})-(\d\d?)-(\d\d?)/.exec(v || ""), n = /^(\d\d?)[./](\d\d?)[./](\d{4})/.exec(v || ""); const p = m ? [m[1], m[2], m[3]] : n ? [n[3], n[2], n[1]] : null; return p && +p[1] <= 12 && +p[2] <= 31 ? p.map(x => x.padStart(2, "0")).join("-") : ""; };
  if (d >= 0) resultsDay = lines.slice(1).map(l => day(cells(l)[d])).sort().pop() || "";
  const num = v => { v = (v || "").replace(/[%\s]/g, ""); v = v.includes(".") ? v.replace(/,/g, "") : v.replace(",", "."); return parseFloat(v) || 0; };
  return lines.slice(1).map(cells).filter(c => c[ix[0]]).map(c => {
    const r = { raw: c[ix[0]], a: mask(c[ix[0]]), profit: num(c[ix[1]]), volume: num(c[ix[2]]), trades: num(c[ix[3]]) };
    r.ok = r.volume >= S.minLots && r.trades >= S.minTrades;
    return r;
  });
}
const ranked = k => rows.filter(r => r.ok).sort((a, b) => b[k] - a[k]);
// A typed number fits a hidden one when the visible first and last digits are the same
const fits = r => { if (!asked) return false; if (!r.raw.includes("*")) return r.raw === asked; const [a, b] = [r.raw.split("*")[0], r.raw.split("*").pop()]; return asked.length > a.length + b.length && asked.startsWith(a) && asked.endsWith(b); };

// ---------- parts ----------
const T = () => S.text[lang];
const link = f => `${f}?lang=${lang}`;
const logo = '<img class="logo" src="weltrade-logo.png" width="717" height="128" alt="Weltrade, 20 years, since 2006">';
function table(k, n, full) {
  const t = T(), list = ranked(k);
  if (!list.length) return `<p class="none">${esc(failed ? t.loadError : t.empty)}</p>`;
  return `<table><thead><tr><th scope="col">${esc(t.place)}</th><th scope="col">${esc(t.account)}</th><th scope="col">${esc(t.trades)}</th><th scope="col">${esc(k === "profit" ? t.profitCol : t.lotsCol)}</th></tr></thead><tbody>${list.slice(0, n).map((r, i) => {
    const win = full && i < S.prizes.length && (k === "volume" || r.profit > 0);
    return `<tr class="${win ? "prize " : ""}${fits(r) ? "me" : ""}"><th scope="row"><div class="pl"><span>${i + 1}</span>${win ? CUP(t.cup) : ""}</div></th><td>${esc(r.a)}</td><td>${r.trades}</td><td>${k === "profit" ? (r.profit > 0 ? "+" : "") + r.profit.toFixed(1) + "%" : r.volume.toFixed(2)}</td></tr>`;
  }).join("")}</tbody></table>`;
}
const form = () => `<form><label for="acc">${esc(T().checkLabel)}</label><div><input id="acc" inputmode="numeric" autocomplete="off" value="${esc(typed)}" placeholder="${esc(T().checkPlaceholder)}"><button>${esc(T().check)}</button></div><p class="answer" role="status">${esc(answer())}</p></form>`;
function answer() {
  const t = T();
  if (!typed) return "";
  if (!asked) return t.enterFull;
  const m = rows.filter(fits); if (!m.length) return t.notFound;
  const p = ranked("profit"), v = ranked("volume");
  const out = m.map(r => r.ok ? fill(t.found, { account: r.a, p: p.indexOf(r) + 1, v: v.indexOf(r) + 1 }) : fill(t.notYet, { account: r.a, lots: r.volume, trades: r.trades }));
  return (m.length > 1 ? [t.several, ...out] : out).join("\n");
}
const when = style => resultsDay ? `<p class="soft"${style || ""}>${esc(fill(T().resultsUntil, { date: resultsDay.split("-").reverse().join(".") }))}</p>` : "";
function week() { // 0 = before the start, 1, 2, 3... = current week, 99 = finished
  const now = Date.now(), a = Date.parse(S.start);
  return now < a ? 0 : now >= Date.parse(S.end) ? 99 : Math.floor((now - a) / 6048e5) + 1;
}
const isOpen = () => !S.buttonsOpen || Date.now() >= Date.parse(S.buttonsOpen);
const langs = () => `<div class="lang">${["th", "en"].map(l => `<button type="button" data-lang="${l}" aria-pressed="${l === lang}">${l === "th" ? "ไทย" : "English"}</button>`).join("<span>/</span>")}</div>`;
const header = home => `<header class="wrap top"><a href="${link("index.html")}">${logo}</a><nav class="main">${home ? `<a href="#ranking">${esc(T().navRanking)}</a>${langs()}<a class="btn small" href="#join">${esc(T().joinNow)}</a>` : `<a href="${link("index.html")}">${esc(T().back)}</a>${langs()}`}</nav></header>`;
const footer = () => `<footer><div class="wrap">${logo}<p>${esc(T().risk)}</p></div></footer>`;

// ---------- pages ----------
const pages = {
  home() {
    const t = T(), w = week();
    const side = k => `<div class="side ${k[0]}"><div><h2>${esc(t[k])}</h2><p class="n">${esc(t[k + "Note"])}</p><div class="big">${esc(S.prizes[0])}</div><p class="first">${esc(t.places[0])}</p><dl>${S.prizes.slice(1).map((p, i) => `<div><dt>${esc(t.places[i + 1])}</dt><dd>${esc(p)}</dd></div>`).join("")}</dl></div></div>`;
    return `${header(true)}<main>
    <section class="wrap hero"><h1 lang="en">Double Win Challenge</h1><div><p class="slogan">${t.slogan.map(esc).join("<br>")}</p><p class="soft">${esc(t.intro)}</p></div></section>
    <section class="sides">${side("profit")}${side("volume")}</section>
    <section class="wrap weeks"><div class="headrow"><h2>${esc(t.weeksTitle)}</h2><p class="soft">${esc(t.weeksDates)}</p></div>
      <ol>${t.weeks.map((x, i) => `<li class="${i + 1 < w ? "past" : i + 1 === w ? "now" : ""}"${i + 1 === w ? ' aria-current="date"' : ""}><div class="wk">${i + 1}</div><b>${esc(x[0])}</b>${x[1] ? `<span>${esc(x[1])}</span>` : ""}${i + 1 === w ? `<span class="tw">${esc(t.thisWeek)}</span>` : ""}</li>`).join("")}</ol></section>
    <section class="wrap how" id="join"><div><h2>${esc(t.howTitle)}</h2><p class="soft">${esc(t.howNote)}</p><div class="btns">${isOpen() ? `<a class="btn" href="${url(S.signUpUrl)}">${esc(t.signUp)}</a><a class="btn line" href="${url(S.openProUrl)}">${esc(t.openPro)}</a>` : `<button type="button" class="btn off" disabled>${esc(t.signUp)}</button><button type="button" class="btn off" disabled>${esc(t.openPro)}</button><b>${esc(t.opensNote)}</b>`}</div></div>
      <ol>${t.steps.map((x, i) => `<li><span>${i + 1}</span><div><h3>${esc(x[0])}</h3><p>${esc(x[1])}</p></div></li>`).join("")}</ol></section>
    <section class="live" id="ranking"><div class="wrap"><div class="info"><div><h2>${esc(t.rankingTitle)}</h2>${when()}</div>${form()}<a class="btn" href="${link("ranking.html")}">${esc(t.seeFull)}</a></div>
      <div class="board p"><h3>${esc(t.profit)}</h3>${table("profit", 5)}</div><div class="board v"><h3>${esc(t.volume)}</h3>${table("volume", 5)}</div></div></section>
    <section class="wrap rules"><h2>${esc(t.rulesTitle)}</h2><a href="${link("terms.html")}">${esc(t.termsLink)}</a><ul>${t.rules.map(r => `<li>${esc(r)}</li>`).join("")}</ul></section>
    </main>${footer()}`;
  },
  ranking() {
    const t = T(), total = ranked("profit").length, n = Math.min(shown, total);
    const b = k => `<div class="board full ${k[0]}${k === tab ? "" : " off"}"><h2>${esc(t[k])}</h2>${table(k, n, true)}</div>`;
    return `${header()}<main class="wrap page"><div class="pagehead"><div><h1 class="page">${esc(t.fullTitle)}</h1>${when(' style="margin-top:14px"')}</div>${form()}</div>
    <div class="tabs">${["profit", "volume"].map(k => `<button type="button" class="${k[0]}" data-tab="${k}" aria-pressed="${k === tab}">${esc(t[k])}</button>`).join("")}</div>
    <div class="pair">${b("profit")}${b("volume")}</div>
    ${total ? `<div class="more"><p class="soft">${esc(fill(t.showing, { n, total }))}</p>${n < total ? `<button type="button" class="btn line" data-more>${esc(t.showMore)}</button>` : ""}</div>` : ""}
    <p class="note">${esc(t.rankingNote)}</p></main>${footer()}`;
  },
  terms() {
    const t = T(), list = S.terms[lang] || [];
    return `${header()}<main class="wrap page"><h1 class="page">${esc(t.termsTitle)}</h1><p class="soft" style="margin-top:16px">${esc(t.termsIntro)} ${S.termsUpdated ? esc(fill(t.termsUpdatedText, { date: S.termsUpdated })) : ""}</p>
    ${list.length ? `<div class="terms"><nav aria-label="${esc(t.termsTitle)}"><ol>${list.map((x, i) => `<li><a href="#t${i + 1}">${i + 1}. ${esc(x[0])}</a></li>`).join("")}</ol></nav><div>${list.map((x, i) => `<section id="t${i + 1}"><h2>${i + 1}. ${esc(x[0])}</h2><p>${esc(x[1])}</p></section>`).join("")}</div></div>` : `<p class="soon">${esc(t.termsSoon)}</p>`}</main>${footer()}`;
  }
};
function draw() { document.documentElement.lang = lang; app.innerHTML = pages[page](); }

app.addEventListener("click", e => {
  const b = e.target.closest("button"); if (!b) return;
  if (b.dataset.lang) { lang = b.dataset.lang; store.set(lang); const u = new URL(location); u.searchParams.set("lang", lang); try { history.replaceState(null, "", u); } catch {} draw(); app.querySelector(`[data-lang=${lang}]`).focus(); }
  if (b.dataset.tab) { tab = b.dataset.tab; draw(); app.querySelector(`[data-tab=${tab}]`).focus(); }
  if ("more" in b.dataset) { const y = scrollY; shown += 20; draw(); scrollTo({ top: y, behavior: "instant" }); }
});
app.addEventListener("submit", e => {
  e.preventDefault(); const y = scrollY;
  typed = document.getElementById("acc").value.trim(); asked = /^\d{5,}$/.test(typed) ? typed : "";
  if (page === "ranking" && rows.some(r => r.ok && fits(r))) shown = Math.max(shown, ...["profit", "volume"].map(k => ranked(k).reduce((m, r, i) => fits(r) ? i + 1 : m, 0)));
  draw(); scrollTo({ top: y, behavior: "instant" });
});

draw();
if (page !== "terms") (async () => {
  try {
    const r = await fetch("ranking.csv?v=" + Date.now(), { cache: "no-store" });
    if (!r.ok) throw Error("ranking.csv: " + r.status);
    rows = parse(await r.text());
  } catch (e) { console.error(e); failed = true; }
  draw();
  if (location.hash) document.getElementById(location.hash.slice(1))?.scrollIntoView();
})();
// Keep the week colour and the buttons right if the page stays open
if (page === "home") { const now = () => week() + "|" + isOpen(); let w = now(); setInterval(() => { if (now() !== w) { w = now(); draw(); } }, 30000); }
