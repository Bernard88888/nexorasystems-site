/* Nexora app: one file for the owner app (app.html) and the foreman app (field.html).
   Data: one call to "20. App load". Writes: the same automations the old pages used. */
(function(){
"use strict";
var C = window.NXC || {}, Q = new URLSearchParams(location.search);
var DEMO = Q.get("demo") === "1";
var KEY = Q.get("k") || "";
try { if(KEY) localStorage.setItem("nx_k", KEY); else if(!DEMO) KEY = localStorage.getItem("nx_k") || ""; } catch(e){}
var H = {
  load: "https://hook.us2.make.com/osu6jq70ivku146ixgaw63s79plcewgj",
  co: "https://hook.us2.make.com/u3n61fwxj6r098lhob8j7kjf4c5k81ub",
  approve: "https://hook.us2.make.com/w37yykhf8kyb4dsm3fd1uti2yoxqqgpl",
  parts: "https://hook.us2.make.com/ghbz5vpxnpqzpv1rg1nv8dcz11s1r2bf",
  delay: "https://hook.us2.make.com/a5b50s2dtspo6u5iwnoj1fh11piodl3f",
  quote: "https://hook.us2.make.com/d6oxyza5uruotwr5fmc4qxa4828co67k",
  paid: "https://hook.us2.make.com/zqarod7cmzw766q5fg2leul9q5mzwzkp",
  bids: "https://hook.us2.make.com/dpk8q5pasv12ww1ngnqv7jodqmuwili6",
  jd: "https://hook.us2.make.com/7eabokkasrezwy1ejkfkltntkcqgmdx7",
  text: "https://hook.us2.make.com/mxfpjiwcu2fvupk5hrb1gr509b0rjs2a",
  photos: "https://hook.us2.make.com/zob78bdrmw37l1hh5ktxkrh8ji4ol7nl",
  read: "https://hook.us2.make.com/6siyghqb9sgsy72daxrmdibbn5d1vybv",
  calls: "https://hook.us2.make.com/tkyhi3yyx4j05bl635qh20hcjru63dso",
  ocell: "https://hook.us2.make.com/dywo72114bchspi468plvu6ld4335fyw"
};
var GST = 5;

/* ---------- small helpers ---------- */
function esc(s){ return String(s == null ? "" : s).replace(/[&<>"']/g, function(c){ return {"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]; }); }
function num(v){ var n = parseFloat(String(v == null ? "" : v).replace(/[^0-9.\-]/g, "")); return isNaN(n) ? 0 : n; }
function money(n){ return "$" + Math.round(num(n)).toLocaleString("en-CA"); }
function money2(n){ return "$" + num(n).toLocaleString("en-CA", { minimumFractionDigits: 2, maximumFractionDigits: 2 }); }
function pad(r, n){ var v = []; for(var i = 0; i < n; i++) v[i] = r && r[i] != null ? r[i] : ""; return v; }
function ymd(d){ return d.getFullYear() + "-" + ("0" + (d.getMonth()+1)).slice(-2) + "-" + ("0" + d.getDate()).slice(-2); }
function today(){ return ymd(new Date()); }
function pd(s){ var m = String(s || "").match(/(\d{4})-(\d{1,2})-(\d{1,2})/); if(m) return new Date(+m[1], +m[2]-1, +m[3]);
  m = String(s || "").match(/^(\d{1,2})\/(\d{1,2})\/(\d{4})/); return m ? new Date(+m[3], +m[1]-1, +m[2]) : null; }
function addDays(s, n){ var d = pd(s); if(!d) return ""; d.setDate(d.getDate() + num(n)); return ymd(d); }
function days(s){ var d = pd(s); if(!d) return null; return Math.round((d - pd(today())) / 864e5); }
var MON = ["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"];
function nice(s){ var d = pd(s); if(!d) return s || ""; return MON[d.getMonth()] + " " + d.getDate() + (d.getFullYear() !== new Date().getFullYear() ? ", " + d.getFullYear() : ""); }
function plural(n, w){ return n + " " + w + (n === 1 ? "" : "s"); }
function initials(s){ return String(s || "").split(/\s+/).filter(function(w){ return /[A-Za-z]/.test(w); }).slice(0,2).map(function(w){ return w[0]; }).join("").toUpperCase() || "··"; }
function store(k, v){ try { if(v === undefined) return localStorage.getItem(k) || ""; localStorage.setItem(k, v); } catch(e){ return ""; } }
function post(hook, data){ var b = new URLSearchParams(data); if(!b.has("client")) b.set("client", C.slug); if(KEY && !b.has("k")) b.set("k", KEY);
  return fetch(hook, { method: "POST", body: b, keepalive: String(b).length < 50000 }).then(function(r){ return r.json().catch(function(){ return { ok: r.ok }; }); }); }
function toast(t){ var e = document.createElement("div"); e.className = "toast"; e.textContent = t; document.body.appendChild(e); setTimeout(function(){ e.remove(); }, 2600); }
function textOwner(kind, who, job){ if(DEMO) return; try { post(H.text, { kind: kind, who: who || "", job: job || "" }); } catch(e){} }

/* ---------- icons ---------- */
var I = {
  back:'<path d="M15 5l-7 7 7 7"/>', chev:'<path d="M9 6l6 6-6 6"/>', plus:'<path d="M12 5v14M5 12h14"/>',
  home:'<path d="M4 11l8-7 8 7v9h-5v-6H9v6H4z"/>', jobs:'<path d="M4 7h16v13H4z"/><path d="M9 7V4h6v3"/><path d="M4 12h16"/>',
  search:'<circle cx="11" cy="11" r="7"/><path d="M20 20l-3.5-3.5"/>', money:'<rect x="3" y="6" width="18" height="12" rx="2"/><circle cx="12" cy="12" r="2.5"/><path d="M6.5 9.5v5M17.5 9.5v5"/>',
  more:'<circle cx="5" cy="12" r="1.4"/><circle cx="12" cy="12" r="1.4"/><circle cx="19" cy="12" r="1.4"/>',
  extra:'<path d="M12 3v18M3 12h18"/>', clock:'<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
  cart:'<path d="M3 7h18l-2 12H5z"/><path d="M8 7V5a4 4 0 0 1 8 0v2"/>', cam:'<path d="M4 8h3l2-3h6l2 3h3v11H4z"/><circle cx="12" cy="13" r="3.5"/>',
  doc:'<path d="M14 3H6v18h12V7z"/><path d="M14 3v4h4M9 12h6M9 16h6"/>', check:'<path d="M5 12.5l4.5 4.5L19 7.5"/>', x:'<path d="M6 6l12 12M18 6L6 18"/>',
  pin:'<path d="M12 21s-7-6.5-7-12a7 7 0 0 1 14 0c0 5.5-7 12-7 12z"/><circle cx="12" cy="9" r="2.5"/>', phone:'<path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2"/>',
  shield:'<path d="M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z"/><path d="M8.5 12l2.5 2.5 4.5-5"/>', hire:'<circle cx="10" cy="8" r="3.5"/><path d="M3.5 20a6.5 6.5 0 0 1 13 0"/><path d="M19 8v6M16 11h6"/>',
  gear:'<circle cx="12" cy="12" r="3"/><path d="M12 2v3M12 19v3M4.2 4.2l2.1 2.1M17.7 17.7l2.1 2.1M2 12h3M19 12h3M4.2 19.8l2.1-2.1M17.7 6.3l2.1-2.1"/>',
  send:'<path d="M4 12l16-8-6 16-2.5-6.5z"/>', mic:'<rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5 11a7 7 0 0 0 14 0M12 18v3"/>', file:'<path d="M14 3H6v18h12V7z"/><path d="M14 3v4h4"/>',
  inbox:'<path d="M3 13l3-8h12l3 8v6H3z"/><path d="M3 13h5l1 3h6l1-3h5"/>', tag:'<path d="M3 12V4h8l10 10-8 8z"/><circle cx="7.5" cy="8.5" r="1.5"/>',
  cal:'<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M8 3v4M16 3v4"/>', link:'<path d="M7 17L17 7M9 7h8v8"/>', mail:'<path d="M4 6h16v12H4z"/><path d="M4 7l8 6 8-6"/>'
};
function ic(n, cls){ return '<svg' + (cls ? ' class="' + cls + '"' : '') + ' viewBox="0 0 24 24" aria-hidden="true">' + I[n] + '</svg>'; }

/* ---------- model ---------- */
var M = null, ROLE = "owner";
function V(R, i){ return (R[i] && R[i].values) || []; }
function kv(rows){ var o = {}; rows.forEach(function(r){ if(r && r[0]) o[String(r[0]).trim()] = r[1] == null ? "" : String(r[1]); }); return o; }
function rowsOf(list, n){ var out = []; list.forEach(function(r, i){ if(r && r.some(function(x){ return String(x || "").trim(); })) out.push({ row: i + 2, r: pad(r, n) }); }); return out; }
function buildOwner(R){
  var S = kv(V(R, 0)), P = kv(V(R, 1)), G = V(R, 8).map(function(r){ return r && r[1]; });
  var m = {
    company: P["Company name"] || S.company_name || C.company, rates: ratesOf(S), markup: num(S.markup_pct), markupSet: String(S.markup_pct || "").trim() !== "", setRows: V(R, 0),
    approver: P["Approver name"] || "Owner", settings: S, parts: P, gp: G,
    extras: rowsOf(V(R, 2), 22), delays: rowsOf(V(R, 3), 14), orders: rowsOf(V(R, 4), 17), quotes: rowsOf(V(R, 5), 15),
    jobs: rowsOf(V(R, 6), 16).filter(function(o){ return o.r[1]; }), inv: rowsOf(V(R, 7), 20).filter(function(o){ return o.r[0]; }),
    bids: rowsOf(V(R, 9), 12).filter(function(o){ return (o.r[3] || o.r[4]) && !/supplier quote/i.test(o.r[1]); }),
    subs: rowsOf(V(R, 10), 13).filter(function(o){ return o.r[0]; }), tickets: rowsOf(V(R, 11), 6).filter(function(o){ return o.r[0]; }),
    paper: rowsOf(V(R, 12), 7).filter(function(o){ return o.r[0]; }), foremen: rowsOf(V(R, 13), 3), search: V(R, 14), stores: V(R, 15).map(function(r, i){ r = (r || []).slice(); r.row = i + 2; return r; }).filter(function(r){ return r[0]; }), storeRows: V(R, 15).length, prices: V(R, 16).filter(function(r){ return r && r[1] && num(r[3]); }).reverse(),
    calls: rowsOf(V(R, 17), 7).filter(function(o){ return o.r[1]; }).reverse()
  };
  return m;
}
function buildField(R){
  var jobs = V(R, 1).map(function(r, i){ return { row: i + 2, r: [r[0] || "", r[1] || "", r[2] || "", "", "", "", (V(R, 2)[i] || [])[0] || ""] }; }).filter(function(o){ return o.r[1]; });
  var coS = V(R, 4), ordPO = V(R, 7), gcS = V(R, 10);
  return { company: (V(R, 0)[0] || [])[0] || C.company,
    jobs: jobs,
    extras: rowsOf(V(R, 3), 5).map(function(o){ o.r[13] = (coS[o.row - 2] || [])[0] || ""; o.r[20] = (gcS[o.row - 2] || [])[0] || ""; o.r[21] = (gcS[o.row - 2] || [])[1] || ""; return o; }),
    delays: rowsOf(V(R, 5), 5), orders: rowsOf(V(R, 6), 9).map(function(o){ o.r[10] = (ordPO[o.row - 2] || [])[0] || ""; o.r[11] = (ordPO[o.row - 2] || [])[1] || ""; return o; }),
    foremen: V(R, 8).map(function(r){ return r[0]; }), stores: V(R, 9).filter(function(r){ return r && r[0]; }).map(function(r){ return [r[0]]; }) };
}
/* Labour rates: the owner sets them in Settings. No defaults. Stored in the Settings tab: labour_rates = "Name|95" lines. */
function ratesOf(S){ var out = [];
  String(S.labour_rates || "").split(/\n/).forEach(function(l){ var p = l.split("|"); if(p[0] && p[0].trim() && num(p[1])) out.push([p[0].trim(), num(p[1])]); });
  if(!out.length && String(S.labour_rates || "").trim() === ""){ if(num(S.labour_rate)) out.push(["Labour", num(S.labour_rate)]); if(num(S.overtime_rate)) out.push(["Overtime", num(S.overtime_rate)]); }
  return out; }
function firstRate(){ return M.rates && M.rates.length ? M.rates[0][1] : ""; }
function activeJobs(){ return M.jobs.filter(function(o){ return !/done|closed|complete|lost/i.test(o.r[6]); }); }
function jobByName(name){ name = String(name || "").toLowerCase().replace(/^test\s*-\s*/, "");
  return M.jobs.filter(function(o){ var n = String(o.r[1]).toLowerCase(); return n && (n === name || name.indexOf(n) >= 0 || n.indexOf(name) >= 0 || String(o.r[0]).toLowerCase() === name); })[0]; }
function sameJob(o, name){ var j = jobByName(name); return j && j.row === o.row; }
function isPending(s){ return /pending/i.test(s || ""); }
function gp(i, d){ var v = M.gp && M.gp[i]; return v === undefined || v === null || v === "" ? d : v; }

/* invoices */
function owing(r){ return Math.max(0, num(r[7]) - num(r[13])); }
function isPaid(r){ return /^paid$/i.test(r[11] || ""); }
function hbHeld(r){ return num(r[9]) > 0 && !/paid/i.test(r[18] || ""); }
function invStatus(r){
  if(isPaid(r)) return hbHeld(r) ? ["Holdback held", "a"] : ["Paid", "g"];
  if(/disput/i.test(r[11])) return ["Disputed", "r"];
  var d = days(r[10]); if(d === null) return ["Sent", "b"];
  if(d < 0) return ["Late " + plural(-d, "day"), "r"];
  if(d <= 3) return [d === 0 ? "Due today" : "Due in " + plural(d, "day"), "a"];
  return ["Due " + nice(r[10]), "b"];
}

/* ---------- router ---------- */
var S = { tab: "today", stack: [] };
var app, tabsEl, shade, sheet;
function push(fn, arg){ S.stack.push({ fn: fn, arg: arg }); draw(true); }
function replaceTop(fn, arg){ S.stack[S.stack.length - 1] = { fn: fn, arg: arg }; draw(); }
function pop(){ S.stack.pop(); draw(); }
function home(){ S.stack = []; draw(); }
function goTab(t){ S.tab = t; S.stack = []; draw(); }
function draw(anim){
  if(!M){ return; }
  var top = S.stack[S.stack.length - 1], v = top ? top.fn(top.arg) : TABS[S.tab]();
  app.innerHTML = '<div class="' + (anim ? "slide" : "") + '">' + v.html + '</div>';
  window.scrollTo(0, 0);
  var full = /class="foot[ "]/.test(v.html); document.body.classList.toggle("full", full); app.classList.toggle("full", full);
  wire(app);
  var b = app.querySelector(".back"); if(b) b.onclick = pop;
  if(v.wire) v.wire(app);
  drawTabs();
}
function wire(root){ root.querySelectorAll("[data-go]").forEach(function(el){ el.onclick = function(e){ e.preventDefault(); var f = ACT[el.getAttribute("data-go")]; if(f) f(el.getAttribute("data-a"), el); }; }); }
function head(title){ return '<div class="top"><button class="back">' + ic("back") + 'Back</button><div class="tt">' + esc(title) + '</div></div>'; }
function bigTitle(t, sub, right){ return '<div style="height:' + (ROLE === "field" ? 14 : 12) + 'px"></div><div class="big" style="display:flex;align-items:flex-start;gap:10px;padding-top:calc(6px + env(safe-area-inset-top))"><div style="flex:1">' + (sub && sub.pre ? '<p style="margin:0 0 2px">' + esc(sub.pre) + '</p>' : '') + '<h1>' + esc(t) + '</h1>' + (sub && sub.p ? '<p>' + esc(sub.p) + '</p>' : '') + '</div>' + (right || "") + '</div>'; }
function lbl(t, right){ return '<div class="lbl"><span>' + t + '</span>' + (right || "") + '</div>'; }
function item(o){ return '<button class="item" data-go="' + o.go + '" data-a="' + esc(o.a == null ? "" : o.a) + '"><span class="av ' + (o.c || "n") + '">' + (o.icon ? ic(o.icon) : esc(o.av || "")) + '</span><span class="it"><b>' + esc(o.t) + '</b>' + (o.s ? '<span>' + esc(o.s) + '</span>' : '') + '</span>' +
  (o.r || o.chip ? '<span class="ir">' + (o.r ? '<b>' + esc(o.r) + '</b>' : '') + (o.chip ? '<span class="chip ' + (o.cc || "n") + '">' + esc(o.chip) + '</span>' : '') + '</span>' : '') + ic("chev", "chev") + '</button>'; }
function card(items, empty){ return items.length ? '<div class="wrap"><div class="card">' + items.join("") + '</div></div>' : '<div class="wrap"><div class="empty">' + empty + '</div></div>'; }
function kvs(list){ return list.filter(function(x){ return x[1] !== "" && x[1] != null; }).map(function(x){ return '<div class="kv"><span>' + esc(x[0]) + '</span><b>' + esc(x[1]) + '</b></div>'; }).join(""); }
function done(msg, then, extra){ push(function(){ return { html: '<div class="done"><span class="ok">' + ic("check") + '</span><h2>Done</h2><p>' + esc(msg) + '</p></div><div class="wrap">' + (extra || "") + '<button class="btn ' + (extra && !/class="btn p"/.test(extra) ? "p" : "s") + '" data-go="afterDone">Back</button></div>' }; }); ACT.afterDone = function(){ S.stack = []; if(then) then(); draw(); reload(); }; }
function busy(btn, on, txt){ if(!btn) return; btn.disabled = on; if(txt) btn.setAttribute("data-t", btn.innerHTML), btn.textContent = txt; else if(!on && btn.getAttribute("data-t")) btn.innerHTML = btn.getAttribute("data-t"); }
function msg(root, t, good){ var e = root.querySelector(".msg"); if(!e) return; e.textContent = t; e.className = "msg on " + (good ? "good" : "bad"); }

/* ---------- tab bar ---------- */
function counts(){
  if(ROLE === "field") return {};
  var todo = M.extras.filter(function(o){ return isPending(o.r[13]); }).length + M.orders.filter(function(o){ return isPending(o.r[2]); }).length;
  var bids = M.bids.filter(function(o){ return !o.r[10]; }).length;
  return { todo: todo, bids: bids };
}
var SOLO = false;
function drawTabs(){
  var c = counts();
  var t = ROLE === "field"
    ? [["fjobs", "jobs", "My jobs"], ["cal", "cal", "Calendar"], ["+"], ["sent", "inbox", "Sent"]]
    : [["today", "home", "Today", c.todo], ["jobs", "jobs", "Jobs"], ["cal", "cal", "Calendar"], ["+"], ["work", "search", "Find work", c.bids], ["money", "money", "Money"]];
  tabsEl.innerHTML = t.map(function(x){
    if(x[0] === "+") return '<button class="plus" aria-label="Add"><span>' + ic("plus") + '</span></button>';
    return '<button class="tab' + (S.tab === x[0] && !S.stack.length ? " on" : (S.tab === x[0] ? " on" : "")) + '" data-t="' + x[0] + '">' + ic(x[1]) + x[2] + (x[3] ? '<span class="n">' + x[3] + '</span>' : '') + '</button>';
  }).join("");
  tabsEl.querySelectorAll("[data-t]").forEach(function(b){ b.onclick = function(){ goTab(b.getAttribute("data-t")); }; });
  tabsEl.querySelector(".plus").onclick = addSheet;
}

/* ---------- bottom sheet ---------- */
function openSheet(html, wireFn){ sheet.innerHTML = '<div class="grab"></div>' + html; shade.classList.add("on"); sheet.classList.add("on");
  sheet.querySelectorAll("[data-go]").forEach(function(el){ el.onclick = function(e){ e.preventDefault(); var keep = el.hasAttribute("data-keep"); if(!keep) closeSheet(); var f = ACT[el.getAttribute("data-go")]; if(f) f(el.getAttribute("data-a"), el); }; });
  if(wireFn) wireFn(sheet); }
function closeSheet(){ shade.classList.remove("on"); sheet.classList.remove("on"); }
function opt(go, a, icon, c, t, s){ return '<button class="item" data-go="' + go + '" data-a="' + esc(a || "") + '"><span class="av ' + c + '">' + ic(icon) + '</span><span class="it"><b>' + t + '</b><span>' + s + '</span></span>' + ic("chev", "chev") + '</button>'; }
function addSheet(){
  var o = [];
  if(ROLE === "field" || SOLO){
    o.push(opt("form", "extra", "extra", "b", "Extra work or delay", SOLO ? "Goes straight to your billing list" : "Work not in the contract, or time lost"));
    o.push(opt("form", "parts", "cart", "g", "Order parts", SOLO ? "Check the list, it goes to the store" : "The office approves, then it goes to the store"));
  }
  o.push(opt("form", "walk", "cam", "n", "Start a quote", "Site walk: photos, each with a note"));
  if(ROLE !== "field") o.push(opt("form", "invoice", "doc", "a", "Track an invoice you sent", "Payment clock and reminders"));
  openSheet('<h3>What do you want to add?</h3><div class="card">' + o.join("") + '</div>');
}

/* ============================================================
   OWNER SCREENS
   ============================================================ */
var TABS = {};
var KIND = { extra: ["extra", "b", "Extra work"], delay: ["clock", "a", "Delay"], rework: ["clock", "a", "Rework"], parts: ["cart", "g", "Parts order"], walk: ["cam", "n", "Site walk"] };
function extraAmt(r){ return num(r[12]) || num(r[9]); }

TABS.today = function(){
  var open = M.inv.filter(function(o){ return !isPaid(o.r); }), owed = open.reduce(function(a, o){ return a + owing(o.r); }, 0);
  var late = open.filter(function(o){ var d = days(o.r[10]); return d !== null && d < 0; });
  var pendX = M.extras.filter(function(o){ return isPending(o.r[13]); }), pendO = M.orders.filter(function(o){ return isPending(o.r[2]); });
  var newD = M.delays.filter(function(o){ var d = days(o.r[0]); return d !== null && d >= -7 && !o.r[12]; });
  var openBids = M.bids.filter(function(o){ return !o.r[10]; });
  var hr = new Date().getHours(), hi = hr < 12 ? "Good morning" : hr < 18 ? "Good afternoon" : "Good evening";
  var h = bigTitle(hi, { pre: new Date().toLocaleDateString("en-CA", { weekday: "long", month: "short", day: "numeric" }) },
    '<button class="icon-btn" style="background:#fff;width:44px;height:44px;border-radius:14px;display:grid;place-items:center;box-shadow:0 1px 2px rgba(20,40,30,.06)" data-go="more" aria-label="More">' + ic("more") + '</button>');
  h += '<div class="stats"><div class="stat"><b>' + money(owed) + '</b><span>Owed to you</span></div><div class="stat' + (late.length ? " alert" : "") + '"><b>' + late.length + '</b><span>Late payment' + (late.length === 1 ? "" : "s") + '</span></div>' +
    (SOLO ? '<div class="stat"><b>' + openBids.length + '</b><span>Jobs to bid on</span></div>' : '<div class="stat"><b>' + (pendX.length + pendO.length) + '</b><span>To approve</span></div>') + '</div>';
  {
    var todo = pendX.map(function(o){ var j = jobByName(o.r[2]); return item({ go: "extra", a: o.row, icon: "extra", c: "b", t: o.r[4] || "Extra work", s: "Extra work · " + (j ? j.r[1] : o.r[2]) + (o.r[3] ? " · " + o.r[3] : ""), r: extraAmt(o.r) ? money(extraAmt(o.r)) : "" }); })
      .concat(pendO.map(function(o){ return item({ go: "order", a: o.row, icon: "cart", c: "g", t: "Parts for " + (o.r[6] || "the job").toLowerCase(), s: "Parts order · " + o.r[3] + (o.r[4] ? " · " + o.r[4] : "") }); }));
    h += lbl(SOLO ? "Check and send" : "Needs your OK") + card(todo, "Nothing waiting for you. Nice.");
  }
  var newC = M.calls.filter(function(o){ return !/called back|done/i.test(o.r[4]); });
  if(newC.length) h += lbl("Missed calls") + card(newC.slice(0, 5).map(callItem), "");
  if(newD.length) h += lbl("Delays this week") + card(newD.map(function(o){ return item({ go: "delay", a: o.row, icon: "clock", c: "a", t: (o.r[4] || o.r[3] || "Delay"), s: o.r[1] + (o.r[2] ? " · " + o.r[2] : ""), chip: nice(o.r[0]), cc: "n" }); }), "");
  if(late.length) h += lbl("Chase payment") + card(late.map(function(o){ var s = invStatus(o.r); return item({ go: "inv", a: o.row, av: initials(o.r[3]), c: "r", t: o.r[3], s: o.r[0] + (o.r[2] ? " · " + o.r[2] : ""), r: money(owing(o.r)), chip: s[0], cc: s[1] }); }), "");
  var exp = expiring();
  if(exp.length) h += lbl("Papers expiring") + card([item({ go: "page", a: "paper", icon: "shield", c: "a", t: plural(exp.length, "paper") + " expire soon", s: exp.slice(0, 2).map(function(x){ return x.who; }).join(", ") })], "");
  h += '<div class="wrap" style="margin-top:18px"><button class="banner" data-go="tab" data-a="work"><span class="av">' + ic("search") + '</span><span style="flex:1"><b>' + plural(openBids.length, "job") + ' to bid on</b><span>' + esc(areaNames() || "Set your areas in Find work") + '</span></span>' + ic("chev") + '</button></div>';
  return { html: h };
};
window.NX_AREA_SAVED = function(w){ if(!M.search) M.search = []; if(!M.search[0]) M.search[0] = ["Service area", ""]; M.search[0][1] = w; try{ draw(); }catch(e){} };
function areaNames(){ var a = (M.search[0] || [])[1] || "";
  var km = a.match(/Within\s+(\d+)\s*km\s+of\s+([^;]+)/i);
  if(km) return km[2].trim() + " + " + km[1] + " km" + (/;\s*also:/i.test(a) ? " + more" : "");
  var n = a.replace(/\s*\([^)]*\)/g, "").split(/\s*;\s*|\s*\n\s*/).filter(Boolean).map(function(x){ return x.replace(/ area$/i, "").replace(/ \/ Wood Buffalo$/i, ""); });
  if(n.some(function(x){ return /^all of alberta$/i.test(x); })) return "All of Alberta";
  return n.length > 4 ? n.slice(0, 3).join(", ") + " + " + (n.length - 3) + " more" : n.join(", "); }

/* ---------- Jobs ---------- */
var jobSeg = "Active";
TABS.jobs = function(){
  var h = bigTitle("Jobs") + '<div class="seg">' + ["Active", "Quotes", "Done"].map(function(s){ return '<button data-go="jseg" data-a="' + s + '" class="' + (s === jobSeg ? "on" : "") + '">' + s + '</button>'; }).join("") + '</div><div style="height:12px"></div>';
  if(jobSeg === "Quotes") return { html: h + quoteList() };
  var list = M.jobs.filter(function(o){ var d = /done|closed|complete|lost/i.test(o.r[6]); return jobSeg === "Done" ? d : !d; });
  h += card(list.map(function(o){ return item({ go: "job", a: o.row, av: initials(o.r[2] || o.r[1]), c: jobSeg === "Done" ? "n" : "g", t: o.r[1], s: [o.r[2], o.r[0]].filter(Boolean).join(" · "), chip: o.r[4] ? "PM " + o.r[4] : "", cc: "n" }); }),
    jobSeg === "Done" ? "No finished jobs yet." : "No active jobs. A won quote or bid becomes a job.");
  return { html: h };
};
function jobHub(row){
  var j = M.jobs.filter(function(o){ return o.row === +row; })[0]; if(!j) return { html: head("Job") + '<div class="loading">Not found.</div>' };
  var r = j.r, id = j.row, ex = M.extras.filter(function(o){ return sameJob(j, o.r[2]); }), dl = M.delays.filter(function(o){ return sameJob(j, o.r[1]); }),
      od = M.orders.filter(function(o){ return sameJob(j, o.r[3]); }), iv = (M.inv || []).filter(function(o){ return o.r[2] && (o.r[2] === r[0] || sameJob(j, o.r[2])); });
  var h = head("") + '<div class="hero"><h2>' + esc(r[1]) + '</h2><p>' + esc([r[2], r[0]].filter(Boolean).join(" · ")) + '</p><div class="meta">' + (r[4] ? '<span class="pill">PM ' + esc(r[4]) + '</span>' : '') + '<span class="chip ' + (/done|closed/i.test(r[6]) ? "n" : "g") + '" style="align-self:center">' + esc(r[6] || "Active") + '</span></div></div>';
  if(ROLE !== "owner") h += jobBack(j, ex, dl, od, iv);
  if(ROLE === "owner" && !SOLO) h += '<div class="acts">' + [["extra", "extra", "Extra"], ["parts", "cart", "Parts"], ["photos", "cam", "Photos"], ["invoice", "doc", "Invoice"]].map(function(a){ return '<button class="act" data-go="form" data-a="' + a[0] + '|' + id + '"><span class="c">' + ic(a[1]) + '</span>' + a[2] + '</button>'; }).join("") + '</div>';
  else h += '<div class="bigacts">' + bigAct("extra|" + id, "extra", "b", "Extra work or delay", "Work not in the contract, or time lost") + bigAct("parts|" + id, "cart", "g", "Order parts", "For this job") + bigAct("photos|" + id, "cam", "n", "Job photos", "Progress, problems, before and after") + (SOLO ? bigAct("invoice|" + id, "doc", "a", "Track an invoice", "Payment clock and reminders") : "") + '</div>';
  if(ROLE === "owner"){
    var waiting = ex.filter(function(o){ return isPending(o.r[13]); }).map(function(o){ return item({ go: "extra", a: o.row, icon: "extra", c: "b", t: o.r[4] || "Extra work", s: "Extra work · from " + (o.r[3] || "the crew"), r: extraAmt(o.r) ? money(extraAmt(o.r)) : "" }); })
      .concat(od.filter(function(o){ return isPending(o.r[2]); }).map(function(o){ return item({ go: "order", a: o.row, icon: "cart", c: "g", t: "Parts for " + (o.r[6] || "the job").toLowerCase(), s: "Parts order · from " + (o.r[4] || "the crew") }); }));
    if(waiting.length) h += lbl(SOLO ? "Check and send" : "Needs your OK") + card(waiting, "");
    var exApproved = ex.filter(function(o){ return /approved|billed/i.test(o.r[13]); }).reduce(function(a, o){ return a + extraAmt(o.r); }, 0);
    var invd = iv.reduce(function(a, o){ return a + num(o.r[7]); }, 0), paid = iv.reduce(function(a, o){ return a + (isPaid(o.r) ? num(o.r[7]) : num(o.r[13])); }, 0);
    h += lbl("Money on this job") + '<div class="wrap"><div class="money"><div><b>' + (num(r[9]) ? money(num(r[9])) : "—") + '</b><span>Bid material</span></div><div><b>' + money(exApproved) + '</b><span>Extras approved</span></div><div><b>' + money(invd) + '</b><span>Invoiced</span></div><div><b>' + money(paid) + '</b><span>Paid</span></div></div></div>';
  }
  if(ROLE === "owner") h += jobBack(j, ex, dl, od, iv);
  h = jobGlance(j, ex, dl, od, iv, h);
  return { html: h };
}
/* ---------- Job page at a glance: tiles = summary + filter; sent-back items on top with the reason ---------- */
var JF = {}, JMORE = {}, PREFILL = null, REFIX = null;
function whyOf(s){ s = String(s || ""); var w = s.split(/needs:\s*/i)[1]; if(w == null) w = s.replace(/^\s*sent back\s*[-:–]?\s*/i, ""); return w.trim(); }
function stOf(kind, s){ s = String(s || "");
  if(/resent/i.test(s)) return ["n", "Fixed and resent", ""];
  if(/sent back/i.test(s)) return ["r", "Sent back", whyOf(s)];
  if(isPending(s)) return ["a", "Waiting for OK", ""];
  if(/declin/i.test(s)) return ["n", "Declined", ""];
  if(/cancel/i.test(s)) return ["n", "Cancelled", ""];
  if(kind === "extra") return /approved|billed/i.test(s) ? ["g", /billed/i.test(s) ? "Billed" : "Approved", ""] : ["n", s || "Sent", ""];
  if(kind === "order") return ["g", /approved/i.test(s) ? "Approved" : "Ordered", ""];
  return ["n", s || "Logged", ""]; }
function jobEntries(ex, dl, od, iv){ var e = [];
  ex.forEach(function(o){ var r = o.r, st = stOf("extra", r[13]), amt = ROLE === "owner" && extraAmt(r) ? money(extraAmt(r)) : "";
    e.push({ k: "extra", go: "extra", a: o.row, d: r[0], icon: "extra", c: "b", t: r[4] || "Extra work", s: [r[3], nice(r[0]), amt].filter(Boolean).join(" · "), st: st, again: r[4] || "" }); });
  dl.forEach(function(o){ var r = o.r, hrs = num(r[9]);
    e.push({ k: "delay", go: "delay", a: o.row, d: r[0], icon: "clock", c: "a", t: r[6] || ((r[3] || "Delay") + ": " + (r[4] || "")), s: [(r[3] || "Delay") + (r[4] ? " for " + String(r[4]).toLowerCase() : ""), r[2], nice(r[0])].filter(Boolean).join(" · "), st: hrs ? ["a", hrs + " h lost", ""] : ["n", r[3] || "Delay", ""] }); });
  od.forEach(function(o){ var r = o.r, st = stOf("order", r[2]);
    e.push({ k: "order", go: "order", a: o.row, d: String(r[1]).slice(0, 10), icon: "cart", c: "g", t: r[8] || ("Parts from " + (r[5] || "the store")), s: [r[5], r[4], nice(String(r[1]).slice(0, 10)), poWo(r)].filter(Boolean).join(" · "), st: st }); });
  if(ROLE === "owner") iv.forEach(function(o){ var r = o.r, pd = isPaid(r);
    e.push({ k: "inv", go: "inv", a: o.row, d: r[1], icon: "doc", c: "n", t: "Invoice " + r[0], s: [money(r[7]), nice(r[1])].filter(Boolean).join(" · "), st: pd ? ["g", "Paid", ""] : ["a", "Not paid yet", ""] }); });
  e.sort(function(a, b){ return String(b.d).localeCompare(String(a.d)); }); return e; }
function tileState(list, kind){ var back = list.filter(function(x){ return x.st[1] === "Sent back"; }).length, wait = list.filter(function(x){ return x.st[1] === "Waiting for OK" || x.st[1] === "Not paid yet"; }).length;
  if(!list.length) return ["n", "None yet"];
  if(back) return ["r", back + " sent back"];
  if(wait) return ["a", wait + (kind === "inv" ? " not paid" : " waiting")];
  if(kind === "delay"){ var h = list.reduce(function(a, x){ return a + (parseFloat(x.st[1]) || 0); }, 0); return ["a", h ? h + " h lost" : "Logged"]; }
  return ["g", kind === "inv" ? "All paid" : "All OK"]; }
function entryRow(x){ return '<button class="item tall" data-go="' + x.go + '" data-a="' + x.a + '"><span class="av ' + x.c + '">' + ic(x.icon) + '</span><span class="it"><b>' + esc(x.t) + '</b><span class="sl"><span class="chip ' + x.st[0] + '">' + esc(x.st[1]) + '</span>' + esc(x.s) + '</span>' +
  (x.st[2] ? '<span class="why">' + esc(x.st[2]) + '</span>' : '') + '</span>' + ic("chev", "chev") + '</button>'; }
function jobBack(j, ex, dl, od, iv){ var id = j.row, h = "", all = jobEntries(ex, dl, od, iv);
  var back = all.filter(function(x){ return x.st[1] === "Sent back"; });
  if(back.length){
    h += lbl(ROLE === "owner" ? "Sent back, waiting for the crew" : "Sent back to you: fix and send again") + '<div class="wrap"><div class="card att">' + back.map(function(x){
      return '<div class="attrow"><div class="attt"><span class="av r">' + ic(x.icon) + '</span><span class="it"><b>' + esc(x.t) + '</b><span>' + esc(x.s) + '</span></span></div>' +
        '<div class="why big"><small>' + (ROLE === "owner" ? "Your note" : "What to fix") + '</small>' + esc(x.st[2] || "No note was added.") + '</div>' +
        (ROLE !== "owner" && x.k === "extra" ? '<button class="btn p sm" data-go="refix" data-a="' + id + '|' + x.a + '">' + ic("send") + 'Fix it and send again</button>' : '<button class="btn s sm" data-go="' + x.go + '" data-a="' + x.a + '">Open it</button>') + '</div>'; }).join("") + '</div></div>';
  }
  return h; }
function jobGlance(j, ex, dl, od, iv, h){
  var id = j.row, all = jobEntries(ex, dl, od, iv), f = JF[id] || "", kinds = [["extra", "Extras"], ["delay", "Delays"], ["order", "Parts"]].concat(ROLE === "owner" ? [["inv", "Invoices"]] : []);
  h += lbl("On this job") + '<div class="wrap"><div class="tiles n' + kinds.length + '">' + kinds.map(function(k){ var l = all.filter(function(x){ return x.k === k[0]; }), t = tileState(l, k[0]);
    return '<button class="tile' + (f === k[0] ? " on" : "") + '" data-go="jfilter" data-a="' + id + '|' + k[0] + '" aria-pressed="' + (f === k[0]) + '"><b>' + l.length + '</b><span>' + k[1] + '</span><small class="' + t[0] + '">' + esc(t[1]) + '</small></button>'; }).join("") + '</div></div>';
  if(ROLE === "owner") h += '<div style="height:10px"></div>' + card([item({ go: "jrep", a: id, icon: "doc", c: "g", t: "Job report", s: "Extras, delays, parts and invoices. PDF or Excel" })], "");
  var list = f ? all.filter(function(x){ return x.k === f; }) : all, name = f ? kinds.filter(function(k){ return k[0] === f; })[0][1] : "Everything, newest first", more = JMORE[id] || list.length <= 6;
  h += lbl(name, f ? '<button data-go="jfilter" data-a="' + id + '|">Show everything</button>' : '');
  if(!list.length) return h + '<div class="wrap"><div class="empty">' + (f ? "Nothing here yet." : "Nothing yet on this job. Use the buttons above to send the first one.") + '</div></div>';
  h += '<div class="wrap"><div class="card">' + (more ? list : list.slice(0, 6)).map(entryRow).join("") + '</div>' + (more ? '' : '<button class="btn s sm" style="margin-top:10px" data-go="jmore" data-a="' + id + '">Show all ' + list.length + '</button>') + '</div>';
  return h; }
function bigAct(a, icon, c, t, s){ return '<button class="bigact" data-go="form" data-a="' + a + '"><span class="av ' + c + '">' + ic(icon) + '</span><span style="flex:1"><b>' + t + '</b><span>' + s + '</span></span>' + ic("chev", "chev") + '</button>'; }

/* ---------- approvals ---------- */
var XF = "";
function xGroup(r){ var s = String(r[13] || ""); return /resent/i.test(s) ? "no" : /sent back/i.test(s) ? "back" : isPending(s) ? "wait" : /billed/i.test(s) ? "billed" : /approved/i.test(s) ? "bill" : /declin/i.test(s) ? "no" : "wait"; }
function xRow(o){ var r = o.r, st = stOf("extra", r[13]), j = jobByName(r[2]), amt = extraAmt(r);
  return '<button class="item tall" data-go="extra" data-a="' + o.row + '"><span class="av b">' + ic("extra") + '</span><span class="it"><b>' + esc(r[4] || "Extra work") + '</b><span class="sl"><span class="chip ' + st[0] + '">' + esc(st[1]) + '</span>' + esc([j ? j.r[1] : r[2], r[3], nice(r[0])].filter(Boolean).join(" · ")) + '</span>' +
    (st[2] ? '<span class="why">' + esc(st[2]) + '</span>' : '') + '</span><span class="xamt">' + (amt ? money(amt) : '<em>No price</em>') + '<small>' + esc(r[1] || "") + '</small></span></button>'; }
function extrasBoard(){
  var all = M.extras.slice().sort(function(a, b){ return String(b.r[0]).localeCompare(String(a.r[0])); }), g = {};
  all.forEach(function(o){ var k = xGroup(o.r); (g[k] = g[k] || []).push(o); });
  var tot = function(k){ return (g[k] || []).reduce(function(a, o){ return a + extraAmt(o.r); }, 0); }, cnt = function(k){ return (g[k] || []).length; };
  var tiles = [["wait", "To approve", "a", money(tot("wait")), cnt("wait") + " waiting"], ["bill", "To bill", "g", money(tot("bill")), cnt("bill") + " approved"], ["back", "With the crew", "r", String(cnt("back")), "sent back"]];
  var h = '<div class="wrap" style="padding-top:14px"><div class="tiles">' + tiles.map(function(t){ return '<button class="tile xt' + (XF === t[0] ? " on" : "") + '" data-go="xfilter" data-a="' + t[0] + '" aria-pressed="' + (XF === t[0]) + '"><span>' + t[1] + '</span><b>' + t[3] + '</b><small class="' + t[2] + '">' + esc(t[4]) + '</small></button>'; }).join("") + '</div></div>';
  var secs = [["wait", "To approve: check the price, then approve"], ["back", "Sent back: waiting for the crew to fix"], ["bill", "Approved: put these on your next invoice"], ["billed", "Billed"], ["no", "Declined or replaced"]];
  if(XF) secs = secs.filter(function(x){ return x[0] === XF; });
  var any = false;
  secs.forEach(function(x){ var l = g[x[0]] || []; if(!l.length) return; any = true;
    h += lbl(x[1] + " (" + l.length + ")", XF ? '<button data-go="xfilter" data-a="">Show all</button>' : '') + '<div class="wrap"><div class="card">' + l.map(xRow).join("") + '</div></div>'; });
  if(!any) h += '<div class="wrap" style="padding-top:12px"><div class="empty">' + (XF ? 'Nothing here right now. <button class="linkb" data-go="xfilter" data-a="">Show all extras</button>' : "No extras yet. When the crew sends one, it shows here.") + '</div></div>';
  return h; }
function extraView(row){
  var o = M.extras.filter(function(x){ return x.row === +row; })[0]; if(!o) return { html: head("Extra") + '<div class="loading">Not found.</div>' };
  var r = o.r, j = jobByName(r[2]), grp = xGroup(r), st = stOf("extra", r[13]), own = ROLE === "owner", miss = String(r[13]).split("missing: ")[1];
  var hrs = num(r[6]), rate = hrs && num(r[9]) ? num(r[9]) / hrs : num(firstRate()), lab = num(r[9]), mat = num(r[10]), mk = num(r[11] || M.markup), matT = mat * (1 + mk / 100), total = extraAmt(r);
  var banner = { wait: ["a", own ? "Waiting for your OK" : "Waiting for the owner's OK", own ? "Check the price below, then approve, send back or decline." : "You'll see here when it's approved or sent back."],
    back: ["r", own ? "Sent back to " + (r[3] || "the crew") : "Sent back to you", st[2] || "No note was added."],
    bill: ["g", "Approved" + (r[16] ? " by " + r[16] : ""), own ? "Ready to bill. Put it on the next invoice for this job." : "Approved. Good work."],
    billed: ["g", "Billed", "It's on an invoice."], no: /resent/i.test(r[13]) ? ["n", "Fixed and resent", "A corrected extra was sent. This one is closed."] : ["n", "Declined" + (r[16] ? " by " + r[16] : ""), r[18] || "Not paid as an extra."] }[grp];
  var h = head(r[1] || "Extra work") + '<div class="xban ' + banner[0] + '"><b>' + esc(banner[1]) + '</b><span>' + esc(banner[2]) + '</span></div>';
  h += '<div class="wrap"><div class="block co"><div class="cohead"><span>' + esc(r[1] || "Extra") + '</span><span>' + esc(nice(r[0])) + '</span></div><h2 class="cot">' + esc(r[4] || "Extra work") + '</h2><div class="coj">' + esc(j ? j.r[1] : r[2]) + (j && j.r[2] ? ' · ' + esc(j.r[2]) : '') + '</div>' +
    (r[20] ? '<div class="flag ' + (/^declin/i.test(r[20]) ? "r" : "g") + '">GC: ' + esc(r[20]) + '</div>' : r[21] && grp === "wait" ? '<div class="flag a">No GC OK yet</div>' : '') + (r[15] ? '<div class="said"><small>What ' + esc(r[3] || "the crew") + ' said</small>' + esc(r[15]) + '</div>' : '') + '</div></div>';
  if(own){
    h += lbl("Price") + '<div class="wrap"><div class="block pbox">' +
      '<div class="pr"><span>Labour<small>' + (hrs ? hrs + " h × " + money2(rate) + "/h" : '<em>Hours not given</em>') + '</small></span><b>' + money2(lab) + '</b></div>' +
      '<div class="pr"><span>Material<small>' + (mat ? money2(mat) + " cost + " + mk + "% markup" : "None added yet") + '</small></span><b>' + money2(matT) + '</b></div>' +
      '<div class="pr tot"><span>Total for the customer</span><b>' + money2(total) + '</b></div>' +
      (!hrs && grp === "wait" ? '<div class="flag a" style="margin-top:10px">No hours were given, so labour is $0. Send it back and ask for the hours.</div>' : '') + '</div></div>';
  }
  h += lbl("Details") + '<div class="wrap"><div class="block" style="padding-top:4px;padding-bottom:4px">' + kvs([["Asked for by", r[8]], ["Done by", (r[3] || "") + (r[5] ? " (crew of " + r[5] + ")" : "")], ["Material used", r[7]], ["GC\u2019s OK", r[20] || (r[21] ? "Not yet" : "")]]) + (miss ? '<div class="flag a">Missing: ' + esc(miss) + '</div>' : '') + '</div></div>';
  if(r[21] && !r[20] && grp !== "no") h += '<div class="wrap">' + gcBtns("row|" + o.row) + '</div>';
  var hist = [["Sent", (r[3] || "The crew") + " sent it", r[0], "b"]];
  if((r[17] || grp === "back") && grp !== "wait") hist.push([grp === "back" ? "Sent back" : grp === "no" ? "Declined" : "Approved", (r[16] || "The owner") + (grp === "back" ? " sent it back" : grp === "no" ? " declined it" : " approved it") + ((r[18] || st[2]) && grp !== "bill" ? ': "' + (r[18] || st[2]) + '"' : ""), String(r[17] || "").slice(0, 10), grp === "back" ? "r" : grp === "no" ? "n" : "g"]);
  if(grp === "billed") hist.push(["Billed", "Put on an invoice", "", "g"]);
  h += lbl("History") + '<div class="wrap"><div class="block hist">' + hist.map(function(x){ return '<div class="hs"><i class="' + x[3] + '"></i><div><b>' + esc(x[0]) + (x[2] ? ' <small>' + esc(nice(x[2])) + '</small>' : '') + '</b><span>' + esc(x[1]) + '</span></div></div>'; }).join("") + '</div></div><div style="height:' + ((grp === "wait" && own) || (grp === "back" && !own) ? 190 : 24) + 'px"></div>';
  if(grp === "wait" && own) h += '<div class="foot"><button class="btn p" data-go="xapprove" data-a="' + o.row + '">' + ic("check") + 'Approve ' + (total ? money2(total) : "") + '</button><div class="row2"><button class="btn s" data-go="xback" data-a="' + o.row + '">Send back</button><button class="btn d" data-go="xdecline" data-a="' + o.row + '">Decline</button></div></div>';
  if(grp === "back" && !own) h += '<div class="foot"><button class="btn p" data-go="refix" data-a="' + (j ? j.row : "") + '|' + o.row + '">' + ic("send") + 'Fix it and send again</button></div>';
  return { html: h };
}
function xDecide(row, action){
  var o = M.extras.filter(function(x){ return x.row === +row; })[0], r = o.r;
  var body = action === "approve"
    ? '<label>Material cost (your cost, before markup)</label><input id="s-mat" inputmode="decimal" value="' + esc(num(r[10]) ? num(r[10]).toFixed(2) : "") + '" placeholder="0.00"><div class="hint">Leave empty if there was no material. Markup of ' + (r[11] || M.markup) + '% is added.</div>'
    : '<label>' + (action === "sendback" ? "What do you need from " + esc(r[3] || "the foreman") + "?" : "Why? (short)") + '</label><input id="s-why" placeholder="' + (action === "sendback" ? "Example: how many hours, and who asked?" : "Example: in the contract already") + '">';
  openSheet('<h3>' + (action === "approve" ? "Approve this extra" : action === "sendback" ? "Send it back" : "Decline it") + '</h3><div class="f" style="padding:0">' + body + '</div><div style="margin-top:16px"><button class="btn p" data-keep data-go="xgo" data-a="' + action + '|' + row + '">' + (action === "approve" ? "Approve" : action === "sendback" ? "Send back" : "Decline") + '</button></div><div class="msg" style="margin:12px 0 0"></div>');
}
function parseLines(j){ try { var o = JSON.parse(j || "{}"); return (o.lines || []).map(function(l){ return { qty: l.qty || "", unit: l.unit || "ea", said: l.said || "", sup: l.supplier_part || "", mfr: l.mfr_part || "", desc: l.description || "", match: l.match || "new", note: l.note || "" }; }); } catch(e){ return []; } }
var LTAG = { known: ["g", "Bought before"], guess: ["a", "Best guess, check it"], "new": ["r", "Not sure, fill it in"], approved: ["g", "Approved"] };
function lineEdit(l){ var t = LTAG[l.match] || LTAG["new"];
  return '<div class="pl"><div class="pl1"><input class="qty" inputmode="decimal" value="' + esc(l.qty) + '" aria-label="Quantity"><input class="unit" value="' + esc(l.unit) + '" aria-label="Unit"><button class="del" aria-label="Remove">' + ic("x") + '</button></div>' +
    '<input class="desc" value="' + esc(l.desc) + '" placeholder="Description" aria-label="Description"><div class="pl1"><input class="sup" value="' + esc(l.sup) + '" placeholder="Store part #" aria-label="Store part number"><input class="mfr" value="' + esc(l.mfr) + '" placeholder="Mfr part #" aria-label="Manufacturer part number"></div>' +
    '<span class="chip ' + t[0] + '">' + t[1] + '</span>' + (l.said ? '<span class="pls">said "' + esc(l.said) + '"' + (l.note ? " · " + esc(l.note) : "") + '</span>' : '') + '</div>'; }
/* One PO covers the whole job; each parts order under it gets its own WO #. Scenario 5 decides both when the owner approves. */
function jobOrders(job){ var n = String(job || "").trim().toLowerCase(); return M.orders.filter(function(x){ return x.r[10] && String(x.r[3]).trim().toLowerCase() === n; }); }
function woTag(w){ w = String(w || "").trim(); return w ? (/^wo/i.test(w) ? w : "WO " + w) : ""; }
function poWo(r){ return [r[10] ? "PO " + r[10] : "", woTag(r[11])].filter(Boolean).join(", "); }
/* Everything that goes to a store, a customer or a GC opens in the contractor's OWN email app. Nexora never emails them. */
function mailHref(to, sub, body){ return "mailto:" + encodeURIComponent(to || "").replace("%40", "@") + "?subject=" + encodeURIComponent(sub) + "&body=" + encodeURIComponent(String(body).replace(/\r?\n/g, "\r\n")); }
/* The order goes to the store from the contractor's OWN email app: he checks it and taps Send there. Nexora never emails a store. */
function orderMail(x){
  var st = M.stores.filter(function(s){ return s[0] === x.store; })[0] || [], to = String(st[1] || x.to || "").trim(), P = M.parts || {}, ship = P[Object.keys(P).filter(function(k){ return /^ship/i.test(k); })[0]] || "";
  var line = function(k, v){ return v ? k + ": " + v + "\n" : ""; };
  var body = "Hello,\n\nPlease process this order for " + M.company + ".\n\n" + line("PO #", x.po) + line("WO #", x.wo) + line("Our order #", x.id) + line("Account #", st[2]) + line("Job", x.job) + line("Needed", [x.when, x.where].filter(Boolean).join(", ")) + (/deliver/i.test(x.where) ? line("Ship to", ship) : "") + line("Contact", x.who) + "\n" +
    x.lines.map(function(l, i){ return (i + 1) + ") " + l.qty + " " + l.unit + " - " + (l.desc || l.said) + (l.sup ? ", store part # " + l.sup : "") + (l.mfr ? ", mfr # " + l.mfr : ""); }).join("\n") + "\n" + (x.note ? "\nNote: " + x.note + "\n" : "") +
    "\nPlease reply to confirm, or tell us about anything backordered or substituted.\n\nThank you,\n" + (x.by ? x.by + "\n" : "") + M.company;
  ORDERTXT = body;
  return '<a class="btn p" href="' + esc(mailHref(to, "PO " + x.po + (x.wo ? ", " + woTag(x.wo) : "") + " - " + M.company + " - " + x.job, body)) + '">' + ic("mail") + 'Email it to ' + esc(x.store || "the store") + '</a>' +
    '<div class="hint" style="margin:8px 2px 10px">Your own email opens with the order written' + (to ? "" : " (no email saved for this store: type it in)") + '. Check it, then tap Send there. <button class="linkb" data-go="ocopy">Copy the order instead</button></div>';
}
var ORDERTXT = "";
function orderView(row){
  var o = M.orders.filter(function(x){ return x.row === +row; })[0]; if(!o) return { html: head("Parts") + '<div class="loading">Not found.</div>' };
  var r = o.r, lines = parseLines(r[9]), pend = isPending(r[2]) && ROLE === "owner";
  var h = head("Parts order") + '<div class="wrap" style="padding-top:6px"><div class="block"><span class="chip ' + (pend ? "a" : "g") + '">' + esc(pend ? "Waiting for your OK" : r[2]) + '</span><div style="font-size:21px;font-weight:800;margin-top:8px">' + esc(r[3]) + '</div><div style="margin-top:10px">' +
    kvs([["From", r[4]], ["Store", r[5]], ["When", /\d{4}-\d{2}-\d{2}/.test(r[6]) ? nice(r[6]) : r[6]], ["Where", r[7]], ["PO # (whole job)", r[10]], ["WO # (this order)", r[11]], ["Order #", r[0]], ["Sent", r[1]]]) + '</div>' + (r[8] ? '<div class="flag b">"' + esc(r[8]) + '"</div>' : '') + '</div></div>';
  if(!pend){ h += lines.length ? lbl("Parts") + '<div class="wrap"><div class="block" style="padding:4px 16px">' + lines.map(function(l){ return '<div class="price"><div class="q">' + esc(l.desc || l.said) + '<span style="color:var(--mute)">' + esc([l.sup, l.mfr].filter(Boolean).join(" · ")) + '</span></div><b>' + esc(l.qty + " " + l.unit) + '</b></div>'; }).join("") + '</div></div>' : '';
    if(ROLE === "owner" && r[10] && lines.length && !/cancel|declin|sent back/i.test(r[2])) h += '<div class="wrap" style="padding-top:14px">' + orderMail({ po: r[10], id: r[0], store: r[5], to: r[16], job: r[3], wo: r[11], when: r[6], where: r[7], who: r[4], by: r[12], note: r[14], lines: lines }) + '</div>';
    return { html: h }; }
  var prev = jobOrders(r[3]), jpo = prev.length ? prev[0].r[10] : "";
  h += lbl("Check the parts") + '<div class="wrap"><div class="plines" id="pl">' + lines.map(lineEdit).join("") + '</div><button class="addph" id="pl-add" style="width:100%;margin-top:10px">+ Add a line</button></div>' +
    '<div class="f"><div class="row2"><div><label for="p-wo">WO # for this order</label><input id="p-wo" value="' + esc(r[11]) + '" placeholder="Automatic"></div><div><label for="p-by">Approved by</label><input id="p-by" value="' + esc(M.approver) + '"></div></div>' +
    '<div class="hint">' + (jpo ? "This job already has PO " + esc(jpo) + ". This order goes under it with its own WO #." : "First order on this job: it gets a PO #. Later orders on this job keep that PO and get their own WO #.") + '</div>' +
    '<label for="p-note">Note to the store (optional)</label><input id="p-note" placeholder="Example: call Mike when it’s ready"></div><div class="msg"></div>' +
    '<div class="foot"><button class="btn p" id="p-ok">' + ic("check") + 'Approve and email ' + esc(r[5] || "the store") + '</button><button class="btn s" id="p-back">Send back to ' + esc(r[4] || "the foreman") + '</button></div>';
  return { html: h, wire: function(root){
    var box = root.querySelector("#pl"), bind = function(){ box.querySelectorAll(".del").forEach(function(b){ b.onclick = function(e){ e.preventDefault(); b.closest(".pl").remove(); }; }); };
    bind(); root.querySelector("#pl-add").onclick = function(e){ e.preventDefault(); var d = document.createElement("div"); d.innerHTML = lineEdit({ qty: "1", unit: "ea", desc: "", sup: "", mfr: "", match: "new", note: "" }); box.appendChild(d.firstChild); bind(); box.lastChild.querySelector(".desc").focus(); };
    var read = function(){ return Array.prototype.map.call(box.querySelectorAll(".pl"), function(L, i){ var g = function(c){ return L.querySelector("." + c).value.trim(); }; return { qty: g("qty"), unit: g("unit"), sup: g("sup"), mfr: g("mfr"), desc: g("desc"), said: (lines[i] || {}).said || "" }; }).filter(function(l){ return l.qty && l.desc; }); };
    root.querySelector("#p-ok").onclick = function(){ var btn = this, L = read(), by = root.querySelector("#p-by").value.trim() || M.approver, wo = root.querySelector("#p-wo").value.trim(), note = root.querySelector("#p-note").value.trim();
      if(!L.length) return msg(root, "Add at least one line with a quantity and description.", false);
      if(wo && prev.some(function(x){ return String(x.r[11]).trim().toLowerCase() === wo.toLowerCase(); })) return msg(root, "WO # " + wo + " is already used on this job. Type another one, or leave it empty.", false);
      var lj = JSON.stringify({ lines: L.map(function(l){ return { qty: l.qty, unit: l.unit, said: l.said, supplier_part: l.sup, mfr_part: l.mfr, description: l.desc, match: "approved" }; }) });
      var st = M.stores.filter(function(s){ return s[0] === r[5]; })[0] || [];
      var rowsOut = L.map(function(l){ return ["__DATE__", "__PO__", r[3], r[5], l.sup, l.mfr, l.desc, l.qty, l.unit, l.said]; });
      busy(btn, true, jpo ? "Making the WO…" : "Making the PO…");
      (DEMO ? Promise.resolve({ ok: true, po: jpo || "2026-0149", wo: wo || "WO-" + (prev.length < 9 ? "0" : "") + (prev.length + 1) }) : post(H.parts, { action: "approve", row: o.row, id: r[0], by: by, wo: wo, account: st[2] || "", vals: JSON.stringify([[lj, "__PO__", wo || "__WO__", by, "__NOW__", note]]), lines_rows: JSON.stringify(rowsOut), own: "1" }))
        .then(function(d){ busy(btn, false); if(d && d.already) return done("Already handled: " + d.status); if(!d || !d.ok) throw 0; wo = d.wo || wo; done("Approved. PO " + d.po + (wo ? ", " + woTag(wo) : "") + ". Last step: email it to the store. " + (r[4] || "The foreman") + " sees both numbers under Sent.", null, orderMail({ po: d.po, id: r[0], store: r[5], to: r[16], job: r[3], wo: wo, when: r[6], where: r[7], who: r[4], by: by, note: note, lines: L })); })
        .catch(function(){ busy(btn, false); msg(root, "Didn’t go through. Check your signal and try again.", false); }); };
    root.querySelector("#p-back").onclick = function(){ openSheet('<h3>Send it back</h3><div class="f" style="padding:0"><label for="s-why" style="margin-top:4px">What does ' + esc(r[4] || "the foreman") + ' need to fix?</label><input id="s-why" placeholder="Example: which box depth, 1-1/2 or 2-1/8?"></div><div style="margin-top:16px"><button class="btn p" id="s-go">Send back</button></div><div class="msg" style="margin:12px 0 0"></div>', function(sh){
      sh.querySelector("#s-go").onclick = function(){ var why = sh.querySelector("#s-why").value.trim(), by = root.querySelector("#p-by").value.trim() || M.approver; if(!why) return msg(sh, "Say what needs fixing.", false); this.disabled = true;
        (DEMO ? Promise.resolve({ ok: true }) : post(H.parts, { action: "sendback", row: o.row, id: r[0], by: by, reason: why, vals: JSON.stringify([[r[9] || "", "", "", by, "__NOW__", why]]) }))
          .then(function(d){ if(!d || !d.ok) throw 0; closeSheet(); done("Sent back to " + (r[4] || "the foreman") + "."); }).catch(function(){ msg(sh, "Didn’t go through. Try again.", false); }); }; }); };
  } };
}
function oldLink(p){ return p + "?k=" + encodeURIComponent(KEY) + (DEMO ? "&demo=1" : ""); }
function delayView(row){
  var o = M.delays.filter(function(x){ return x.row === +row; })[0]; if(!o) return { html: head("Delay") + '<div class="loading">Not found.</div>' };
  var r = o.r;
  var h = head(r[3] || "Delay") + '<div class="wrap" style="padding-top:6px"><div class="block"><span class="chip a">' + esc(r[3] || "Delay") + (r[4] ? " · " + esc(r[4]) : "") + '</span><div style="font-size:20px;font-weight:800;margin-top:8px;line-height:1.35">' + esc(r[6] || r[11]) + '</div><div style="margin-top:10px">' +
    kvs([["Job", r[1]], ["From", r[2]], ["Caused by", r[5]], ["Where", r[7]], ["Crew", r[8]], ["Hours lost", r[9]], ["Crew did instead", r[10]], ["Date", nice(r[0])], ["GC notice", r[12] || "Not sent yet"]]) + '</div>' +
    (r[11] ? '<div class="flag b">"' + esc(r[11]) + '"</div>' : '') + '</div></div>';
  if(ROLE === "owner") h += '<div class="foot"><button class="btn ' + (r[12] ? "s" : "p") + '" data-go="dnotice" data-a="' + o.row + '">' + ic("mail") + (r[12] ? "Send the notice again" : "Send a delay notice to the GC") + '</button></div>';
  return { html: h };
}

/* ---------- Find work ---------- */
var bidSeg = "New";
TABS.work = function(){
  var open = M.bids.filter(function(o){ return !o.r[10]; }), bidding = M.bids.filter(function(o){ return /^bid/i.test(o.r[10]); });
  open.sort(function(a, b){ var x = days(a.r[7]), y = days(b.r[7]); return (x == null ? 999 : x) - (y == null ? 999 : y); });
  var list = bidSeg === "New" ? open : bidding;
  var h = bigTitle("Find work", { p: areaNames() ? "In " + areaNames() : "New every morning" }, '<button class="icon-btn" style="background:#fff;width:44px;height:44px;border-radius:14px;display:grid;place-items:center;box-shadow:0 1px 2px rgba(20,40,30,.06)" id="b-ss" aria-label="Search areas">' + ic("gear") + '</button>') +
    '<div class="seg">' + [["New", open.length], ["Bidding", bidding.length]].map(function(s){ return '<button data-go="bseg" data-a="' + s[0] + '" class="' + (s[0] === bidSeg ? "on" : "") + '">' + s[0] + ' (' + s[1] + ')</button>'; }).join("") + '</div><div style="height:12px"></div>';
  h += card(list.map(function(o){ var r = o.r, d = days(r[7]), k = bidKind(r);
    return item({ go: "bid", a: o.row, icon: k[1], c: k[2], t: r[3] || r[4], s: [r[5], r[2]].filter(Boolean).join(" · "), chip: d !== null && d >= 0 ? (d === 0 ? "Closes today" : "Closes in " + plural(d, "day")) : k[0], cc: d !== null && d >= 0 && d < 7 ? "a" : "n" }); }),
    bidSeg === "New" ? "No new jobs right now. New ones come in every morning." : "Nothing you're bidding on yet. Tap Bid on a job to keep it here.");
  return { html: h};
};
function bidKind(r){ var t = String(r[1] || ""); return /permit/i.test(t) ? ["Permit lead", "tag", "a"] : /service|maint/i.test(t) ? ["Service contract", "file", "b"] : /property|manager/i.test(t) ? ["Property manager", "home", "p"] : /invite/i.test(t) ? ["Bid invite", "mail", "g"] : [t || "Public tender", "file", "g"]; }
function bidView(row){
  var o = M.bids.filter(function(x){ return x.row === +row; })[0]; if(!o) return { html: head("Job") + '<div class="loading">Not found.</div>' };
  var r = o.r, k = bidKind(r), d = days(r[7]), conds = String(r[8] || "").split(/\s*\|\s*|\s*;\s*/).filter(function(x){ return x && !/^none$/i.test(x); });
  var h = head("Job to bid on") + '<div class="hero"><span class="chip ' + k[2] + '">' + esc(k[0]) + '</span><h2 style="margin-top:8px">' + esc(r[3] || r[4]) + '</h2><p>' + esc([r[5], r[2]].filter(Boolean).join(" · ")) + '</p>' +
    '<div class="meta">' + (r[7] ? '<span class="pill">' + ic("cal") + 'Closes ' + esc(nice(String(r[7]).slice(0, 10))) + (d !== null && d >= 0 ? ' · ' + (d === 0 ? "today" : plural(d, "day")) : '') + '</span>' : '') + (num(r[9]) ? '<span class="pill">' + ic("money") + money(r[9]) + '</span>' : '') + '</div></div>' +
    (conds.length ? lbl("Conditions to bid") + '<div class="wrap"><div class="block" style="padding:6px 16px">' + conds.map(function(c){ var bad = /only|invited|prequalif|no public bid|standing offer|ariba|sap/i.test(c), q = /required|need|bond|cor|insurance|liabil|mandatory/i.test(c);
      return '<div class="cond ' + (bad ? "no" : q ? "q" : "ok") + '">' + ic(bad ? "x" : q ? "shield" : "check") + '<span>' + esc(c) + '</span></div>'; }).join("") + '</div></div>' : '') +
    (r[6] ? lbl("What it is") + '<div class="wrap"><div class="block" style="font-size:15px;line-height:1.55;font-weight:600">' + esc(r[6]) + '</div></div>' : '') +
    '<div class="wrap" style="margin-top:14px;display:flex;flex-direction:column;gap:10px">' + (r[4] ? '<button class="btn s det" data-row="' + o.row + '">' + ic("doc") + 'Job details</button>' : '') + (r[11] ? '<a class="btn s" href="' + esc(r[11]) + '" target="_blank" rel="noopener">' + ic("link") + 'Open the posting</a>' : '') + '</div>';
  if(!r[10]) h += '<div class="foot"><div class="row2"><button class="btn p" data-go="bdec" data-a="Bid|' + o.row + '">Bid</button><button class="btn d" data-go="bdec" data-a="Pass|' + o.row + '">Delete</button></div></div>';
  else h += '<div class="wrap" style="margin-top:12px"><div class="flag g">' + esc(r[10]) + '</div></div>';
  return { html: h };
}


/* ---------- Reports (job report, money report): print/PDF and Excel (CSV) ---------- */
function rTable(head, rows){ if(!rows.length) return '<p class="rnone">None.</p>';
  return '<table class="rt"><thead><tr>' + head.map(function(x){ return '<th>' + esc(x) + '</th>'; }).join("") + '</tr></thead><tbody>' + rows.map(function(r){ return '<tr>' + r.map(function(x){ return '<td>' + esc(x == null ? "" : x) + '</td>'; }).join("") + '</tr>'; }).join("") + '</tbody></table>'; }
function rKpis(list){ return '<div class="rk">' + list.map(function(k){ return '<div><b>' + esc(k[1]) + '</b><span>' + esc(k[0]) + '</span></div>'; }).join("") + '</div>'; }
function csvOf(title, sections){ var q = function(v){ v = String(v == null ? "" : v); return /[",\n]/.test(v) ? '"' + v.replace(/"/g, '""') + '"' : v; };
  var out = [[title], ["Made " + today() + " by Nexora for " + M.company], []];
  sections.forEach(function(sec){ out.push([sec.t]); if(sec.k) sec.k.forEach(function(k){ out.push([k[0], k[1]]); }); if(sec.h){ out.push(sec.h); sec.rows.forEach(function(r){ out.push(r); }); } out.push([]); });
  return "﻿" + out.map(function(r){ return r.map(q).join(","); }).join("\r\n"); }
function repPage(title, sub, sections, fileName){
  var body = sections.map(function(sec){ return '<h3>' + esc(sec.t) + '</h3>' + (sec.k ? rKpis(sec.k) : '') + (sec.h ? rTable(sec.h, sec.rows) : ''); }).join("");
  var h = head("Report") + '<div class="rep"><div class="rhead"><div><div class="rco">' + esc(M.company) + '</div><h2>' + esc(title) + '</h2><div class="rsub">' + esc(sub) + '</div></div><div class="rdate">Made ' + esc(nice(today())) + '</div></div>' + body + '<p class="rfoot">Made with Nexora from your records. Check the numbers before you send it.</p></div>' +
    '<div class="foot noprint"><button class="btn p" id="r-pdf">' + ic("doc") + 'Save as PDF or print</button><button class="btn s" id="r-csv">Download for Excel</button></div>';
  return { html: h, wire: function(root){
    root.querySelector("#r-pdf").onclick = function(){ try { window.print(); } catch(e){ toast("Printing isn’t available here. Open the app in Chrome and try again."); } };
    root.querySelector("#r-csv").onclick = function(){ var csv = csvOf(title + " — " + sub, sections), name = fileName.replace(/[^\w\- ]+/g, "").trim() + ".csv";
      try { var file = new File([csv], name, { type: "text/csv" });
        if(navigator.canShare && navigator.canShare({ files: [file] })){ navigator.share({ files: [file], title: title }).catch(function(){}); return; } } catch(e){}
      var a = document.createElement("a"); a.href = URL.createObjectURL(new Blob([csv], { type: "text/csv" })); a.download = name; document.body.appendChild(a); a.click(); setTimeout(function(){ URL.revokeObjectURL(a.href); a.remove(); }, 1500); toast("Saved to your Downloads."); };
  } };
}
function jobReport(row){
  var j = M.jobs.filter(function(o){ return o.row === +row; })[0]; if(!j) return { html: head("Report") + '<div class="loading">Not found.</div>' };
  var r = j.r, ex = M.extras.filter(function(o){ return sameJob(j, o.r[2]); }), dl = M.delays.filter(function(o){ return sameJob(j, o.r[1]); }),
      od = M.orders.filter(function(o){ return sameJob(j, o.r[3]); }), iv = (M.inv || []).filter(function(o){ return o.r[2] && (o.r[2] === r[0] || sameJob(j, o.r[2])); });
  var appr = ex.filter(function(o){ return /approv/i.test(o.r[13]); }), pend = ex.filter(function(o){ return isPending(o.r[13]); });
  var sum = function(list, f){ return list.reduce(function(a, o){ return a + f(o.r); }, 0); };
  var invd = sum(iv, function(x){ return num(x[7]); }), paid = sum(iv, function(x){ return isPaid(x) ? num(x[7]) - (hbHeld(x) ? num(x[9]) : 0) : num(x[13]); }), owed = sum(iv.filter(function(o){ return !isPaid(o.r); }), owing), hb = sum(iv.filter(function(o){ return hbHeld(o.r); }), function(x){ return num(x[9]); });
  var secs = [
    { t: "Summary", k: [["Extras approved", money(sum(appr, extraAmt))], ["Extras waiting", money(sum(pend, extraAmt))], ["Invoiced", money(invd)], ["Paid", money(paid)], ["Still owed", money(owed)], ["Holdback held", money(hb)], ["Delays", dl.length ? plural(dl.length, "delay") + " · " + sum(dl, function(x){ return num(x[9]); }) + " person-hours" : "None"], ["Parts orders", String(od.length)]] },
    { t: "Extras", h: ["Date", "CO #", "What", "Crew", "Hours", "Materials", "Total", "Status", "Decided by"], rows: ex.map(function(o){ var x = o.r; return [x[0], x[1], x[4], x[5], x[6], num(x[10]) ? money2(x[10]) : "", extraAmt(x) ? money2(extraAmt(x)) : "", String(x[13] || "").split(" - ")[0], x[16]]; }) },
    { t: "Delays", h: ["Date", "Reason", "Caused by", "What happened", "Crew", "Person-hours", "GC notice"], rows: dl.map(function(o){ var x = o.r; return [x[0], x[4], x[5], x[6], x[8], x[9], x[12]]; }) },
    { t: "Parts orders", h: ["Date", "Order #", "PO", "WO", "Store", "Needed", "Delivery", "Status", "Ordered by"], rows: od.map(function(o){ var x = o.r; return [String(x[1] || "").slice(0, 10), x[0], x[10], x[11], x[5], x[6], x[7], x[2], x[4]]; }) },
    { t: "Invoices", h: ["Invoice", "Sent", "Amount", "Holdback", "Due", "Paid on", "Status"], rows: iv.map(function(o){ var x = o.r; return [x[0], x[1], money2(x[7]), num(x[9]) ? money2(x[9]) : "", x[10], x[12], invStatus(x)[0]]; }) }
  ];
  return repPage(r[1], [r[0], r[2], r[4] ? "PM " + r[4] : "", r[6] || "Active"].filter(Boolean).join(" · "), secs, "Job report " + r[1] + " " + today());
}
var repPer = "thism";
function perRange(k){ var d = new Date(), y = d.getFullYear(), m = d.getMonth();
  if(k === "lastm"){ m--; if(m < 0){ m = 11; y--; } }
  if(k === "thisy" || k === "lasty"){ if(k === "lasty") y--; return [y + "-01-01", y + "-12-31", "Year " + y]; }
  var last = new Date(y, m + 1, 0).getDate(), mm = ("0" + (m + 1)).slice(-2);
  return [y + "-" + mm + "-01", y + "-" + mm + "-" + last, MON[m] + " " + y]; }
function moneyReport(per){
  if(per) repPer = per; var R = perRange(repPer), from = R[0], to = R[1];
  var inP = function(v){ var x = isoOf(v); return x && x >= from && x <= to; };
  var sentIn = M.inv.filter(function(o){ return inP(o.r[1]); }), paidIn = M.inv.filter(function(o){ return isPaid(o.r) && inP(o.r[12]); });
  var exIn = M.extras.filter(function(o){ return /approv/i.test(o.r[13]) && inP(o.r[17] || o.r[0]); });
  var open = M.inv.filter(function(o){ return !isPaid(o.r); }), late = open.filter(function(o){ var d = days(o.r[10]); return d !== null && d < 0; });
  var tot = function(list, f){ return list.reduce(function(a, o){ return a + f(o.r); }, 0); };
  var byJob = {}; function add(job, k, v){ job = job || "No job"; var b = byJob[job] = byJob[job] || { inv: 0, paid: 0, ex: 0 }; b[k] += v; }
  sentIn.forEach(function(o){ var j = jobByName(o.r[2]); add(j ? j.r[1] : o.r[2], "inv", num(o.r[7])); });
  paidIn.forEach(function(o){ var j = jobByName(o.r[2]); add(j ? j.r[1] : o.r[2], "paid", num(o.r[7]) - (hbHeld(o.r) ? num(o.r[9]) : 0)); });
  exIn.forEach(function(o){ var j = jobByName(o.r[2]); add(j ? j.r[1] : o.r[2], "ex", extraAmt(o.r)); });
  var secs = [
    { t: "Summary for " + R[2], k: [["Invoiced", money(tot(sentIn, function(x){ return num(x[7]); }))], ["Paid to you", money(tot(paidIn, function(x){ return num(x[7]) - (hbHeld(x) ? num(x[9]) : 0); }))], ["Extras approved", money(tot(exIn, extraAmt))], ["Owed today", money(tot(open, owing))], ["Late today", late.length + " · " + money(tot(late, owing))], ["Holdbacks held today", money(tot(M.inv.filter(function(o){ return hbHeld(o.r); }), function(x){ return num(x[9]); }))]] },
    { t: "By job", h: ["Job", "Invoiced", "Paid", "Extras approved"], rows: Object.keys(byJob).sort().map(function(k){ var b = byJob[k]; return [k, money2(b.inv), money2(b.paid), money2(b.ex)]; }) },
    { t: "Invoices sent", h: ["Invoice", "Customer", "Job", "Sent", "Amount", "Status"], rows: sentIn.map(function(o){ var x = o.r; return [x[0], x[3], x[2], x[1], money2(x[7]), invStatus(x)[0]]; }) },
    { t: "Payments received", h: ["Invoice", "Customer", "Paid on", "Amount"], rows: paidIn.map(function(o){ var x = o.r; return [x[0], x[3], x[12], money2(num(x[7]) - (hbHeld(x) ? num(x[9]) : 0))]; }) },
    { t: "Still owed today", h: ["Invoice", "Customer", "Due", "Owed", "Status"], rows: open.map(function(o){ var x = o.r; return [x[0], x[3], x[10], money2(owing(x)), invStatus(x)[0]]; }) }
  ];
  var pg = repPage("Money report", R[2], secs, "Money report " + R[2]);
  pg.html = pg.html.replace('<div class="rep">', '<div class="seg noprint" style="margin:0 16px 12px">' + [["thism", "This month"], ["lastm", "Last month"], ["thisy", "This year"], ["lasty", "Last year"]].map(function(p){ return '<button data-go="mrep" data-a="' + p[0] + '" class="' + (p[0] === repPer ? "on" : "") + '">' + p[1] + '</button>'; }).join("") + '</div><div class="rep">');
  return pg;
}
/* ---------- Money ---------- */
var monSeg = "Invoices";
TABS.money = function(){
  var h = bigTitle("Money") + '<div class="seg">' + ["Invoices", "Extras", "Quotes"].map(function(s){ return '<button data-go="mseg" data-a="' + s + '" class="' + (s === monSeg ? "on" : "") + '">' + s + '</button>'; }).join("") + '</div>';
  if(monSeg === "Quotes") return { html: h + '<div style="height:4px"></div>' + quoteList() };
  if(monSeg === "Extras") return { html: h + extrasBoard() };
  var open = M.inv.filter(function(o){ return !isPaid(o.r); }), held = M.inv.filter(function(o){ return isPaid(o.r) && hbHeld(o.r); }), closed = M.inv.filter(function(o){ return isPaid(o.r) && !hbHeld(o.r); });
  var owed = open.reduce(function(a, o){ return a + owing(o.r); }, 0), hb = M.inv.filter(function(o){ return hbHeld(o.r); }).reduce(function(a, o){ return a + num(o.r[9]); }, 0);
  open.sort(function(a, b){ var x = days(a.r[10]), y = days(b.r[10]); return (x == null ? 9e3 : x) - (y == null ? 9e3 : y); });
  var late = open.filter(function(o){ var d = days(o.r[10]); return d !== null && d < 0; }), wait = open.filter(function(o){ return late.indexOf(o) < 0; });
  function L(list){ return card(list.map(function(o){ var s = invStatus(o.r); return item({ go: "inv", a: o.row, av: initials(o.r[3]), c: s[1] === "r" ? "r" : "n", t: o.r[3], s: [o.r[0], o.r[2]].filter(Boolean).join(" · "), r: money(isPaid(o.r) ? o.r[9] : owing(o.r)), chip: s[0], cc: s[1] }); }), ""); }
  h += '<div class="stats"><div class="stat"><b>' + money(owed) + '</b><span>Owed</span></div><div class="stat' + (late.length ? " alert" : "") + '"><b>' + late.length + '</b><span>Late</span></div><div class="stat"><b>' + money(hb) + '</b><span>Holdbacks</span></div></div>';
  if(late.length) h += lbl("Late: chase these") + L(late);
  if(wait.length) h += lbl("Waiting for payment") + L(wait);
  if(held.length) h += lbl("Paid, holdback still held") + L(held);
  if(!M.inv.length) h += '<div style="height:12px"></div>' + card([], 'No invoices yet. Tap the green <b>+</b> › Track an invoice you sent.');
  h += lbl("More") + card([item({ go: "mrep", a: "thism", icon: "doc", c: "g", t: "Money report", s: "Month or year: invoiced, paid, extras, owed. PDF or Excel" }), item({ go: "custs", icon: "clock", c: "n", t: "How fast each customer pays", s: "Check before you bid for a slow payer" })].concat(closed.length ? [item({ go: "closed", icon: "check", c: "g", t: "Paid and closed", s: plural(closed.length, "invoice") })] : []), "");
  return { html: h };
};
function clockHtml(r){ var a = pd(r[1]), b = pd(r[10]); if(!a || !b || isPaid(r)) return "";
  var total = Math.max(1, Math.round((b - a) / 864e5)), day = Math.round((pd(today()) - a) / 864e5), late = day > total, cls = late ? "r" : (total - day <= 3 ? "a" : "");
  return '<div class="bar ' + cls + '"><i style="width:' + Math.min(100, Math.max(3, day / total * 100)) + '%"></i></div><div class="barl"><span>Day ' + Math.max(0, day) + (late ? ' · pay within ' + total + ' days' : ' of ' + total) + '</span><span>' + (late ? plural(day - total, "day") + ' late' : 'due ' + nice(r[10])) + '</span></div>'; }
function invView(row){
  var o = M.inv.filter(function(x){ return x.row === +row; })[0]; if(!o) return { html: head("Invoice") + '<div class="loading">Not found.</div>' };
  var r = o.r, s = invStatus(r), paid = isPaid(r), flags = "", warn = num(gp(3, 10)), ld = days(r[16]);
  if(!paid && r[16] && ld !== null && ld >= 0 && ld <= warn) flags += '<div class="flag r">Lien deadline in ' + plural(ld, "day") + ' (' + nice(r[16]) + '). After that you lose your lien rights on this project. Talk to your lawyer before it passes.</div>';
  if(hbHeld(r) && r[19]){ var hd = days(r[19]); if(hd !== null && hd <= 7) flags += '<div class="flag a">Holdback of ' + money2(r[9]) + (hd < 0 ? ' could be asked for since ' : ' can be asked for on ') + nice(r[19]) + '.</div>'; }
  if(/not a proper invoice/i.test(r[17])) flags += '<div class="flag a">This invoice was saved as missing proper-invoice items. Fix the invoice so the payment clock counts.</div>';
  var h = head(r[0]) + '<div class="wrap" style="padding-top:6px"><div class="block"><span class="chip ' + s[1] + '">' + esc(s[0]) + '</span><div class="amount">' + money2(paid ? (hbHeld(r) ? r[9] : r[7]) : owing(r)) + '</div><div class="hint" style="margin-top:0">' + esc(r[3]) + (paid ? " · paid " + nice(r[12]) : num(r[13]) ? " · still owing of " + money2(r[7]) : " · including GST") + '</div>' + clockHtml(r) + flags + '</div>' +
    '<div class="block" style="margin-top:12px;padding:6px 16px">' + kvs([["Project", r[2]], ["Sent", nice(r[1])], ["Due", nice(r[10])], ["Holdback", num(r[9]) ? money2(r[9]) + " · " + (r[18] || "Held") : ""], ["Ask for holdback on", hbHeld(r) ? nice(r[19]) : ""], ["Work finished", nice(r[15])], ["Lien deadline", nice(r[16])], ["Last reminder", nice(r[14])], ["Notes", r[17]]]) + '</div></div>';
  h += '<div class="foot">' + (paid ? '' : '<button class="btn p" data-go="ipaid" data-a="' + o.row + '">' + ic("check") + 'I got paid</button><button class="btn s" data-go="iremind" data-a="' + o.row + '">' + ic("mail") + 'Send a reminder</button>') +
    '<div class="row2"><button class="btn s" data-go="ifinish" data-a="' + o.row + '">' + (r[15] ? "Change finish date" : "Work is finished") + '</button>' + (hbHeld(r) ? '<button class="btn s" data-go="ihb" data-a="' + o.row + '">Holdback came in</button>' : '<span></span>') + '</div></div>';
  return { html: h };
}
function invSave(range, vals, append){ if(DEMO) return Promise.resolve({ ok: true }); return post(H.paid, { action: "save", range: range, vals: JSON.stringify(vals), mode: append ? "append" : "" }); }
function custsView(){ var m = {};
  M.inv.forEach(function(o){ var r = o.r, c = r[3] || "?", x = m[c] = m[c] || { n: 0, d: 0, k: 0, owed: 0 }; x.n++;
    if(isPaid(r)){ var a = pd(r[1]), b = pd(r[12]); if(a && b){ x.d += Math.round((b - a) / 864e5); x.k++; } } else x.owed += owing(r); });
  var rows = Object.keys(m).map(function(c){ var x = m[c]; return { c: c, avg: x.k ? Math.round(x.d / x.k) : null, n: x.n, owed: x.owed }; }).sort(function(a, b){ return (b.avg || 0) - (a.avg || 0); });
  return { html: head("How fast they pay") + '<div style="height:6px"></div>' + (rows.length ? '<div class="wrap"><div class="card">' + rows.map(function(x){ return '<div class="item"><span class="av n">' + esc(initials(x.c)) + '</span><span class="it"><b>' + esc(x.c) + '</b><span>' + plural(x.n, "invoice") + (x.owed ? " · " + money(x.owed) + " owed now" : "") + '</span></span><span class="ir">' + (x.avg === null ? '<span class="chip n">no payment yet</span>' : '<span class="chip ' + (x.avg > 45 ? "r" : x.avg > 30 ? "a" : "g") + '">' + x.avg + ' days</span>') + '</span></div>'; }).join("") + '</div></div>' : card([], "No invoices yet.")) + '<div class="note">From the day you sent the invoice to the day you got paid. A slow payer ties up your cash: look here before you bid for them again.</div>' }; }
function closedView(){ var list = M.inv.filter(function(o){ return isPaid(o.r) && !hbHeld(o.r); });
  return { html: head("Paid and closed") + '<div style="height:6px"></div>' + card(list.map(function(o){ return item({ go: "inv", a: o.row, av: initials(o.r[3]), c: "g", t: o.r[3], s: o.r[0] + (o.r[12] ? " · paid " + nice(o.r[12]) : ""), r: money(o.r[7]) }); }), "Nothing here yet.") }; }

/* ---------- Quotes ---------- */
function quoteList(){
  var list = M.quotes.slice().sort(function(a, b){ return String(b.r[0]).localeCompare(String(a.r[0])); });
  return lbl("Small job quotes", '<button data-go="form" data-a="walk">+ Start a quote</button>') + card(list.map(function(o){ var r = o.r, st = quoteSt(r);
    return item({ go: "quote", a: o.row, av: initials(r[3]), c: st[1], t: r[3] || r[1], s: [r[1], r[5]].filter(Boolean).join(" · "), r: num(r[9]) ? money(r[9]) : "", chip: st[0], cc: st[1] }); }), "No quotes yet. Tap <b>+ Start a quote</b>.") +
    '<div class="note">Quotes up to ' + money(C.quoteLimit || 20000) + '. A quote starts with a site walk: photos, each with what you see and need.</div>';
}
function quoteSt(r){ var s = String(r[2] || ""); return /accept|won/i.test(s) ? ["Accepted", "g"] : /sent/i.test(s) ? ["Sent " + nice(r[10] || r[0]), "b"] : /lost|declin/i.test(s) ? ["Lost", "n"] : ["Price it", "a"]; }
var VERIFY = "https://hook.us2.make.com/yjmcp07dr6h5ud9ncj6ta55y6q0x1ngv", SITE = "https://nexorasystems.one/";
function creds(){ return (M.paper || []).map(function(o){ return o.r; }).filter(function(x){ if(!x[0] || /^TEST/i.test(x[0])) return false; var d = days(x[3]); return d === null || d >= 0; }); }
function words(t){ return String(t || "").toLowerCase().replace(/[^a-z0-9/ ]+/g, " ").split(/\s+/).filter(function(w){ return w.length > 1 && !/^(the|and|for|with|ea|of|to|a|in)$/.test(w); }); }
function bestMatch(desc, code, list, getDesc, getCode){ var w = words(desc), best = null, score = 0;
  list.forEach(function(x){ var c = String(getCode(x) || "").toLowerCase(); if(code && c && c === String(code).toLowerCase()){ best = x; score = 99; return; }
    var xw = words(getDesc(x)), n = w.filter(function(t){ return xw.indexOf(t) >= 0; }).length; if(n > score){ score = n; best = x; } });
  return score >= 2 ? best : null; }
function lastPaid(desc){ var p = M.prices || []; return bestMatch(desc, "", p, function(r){ return r[1] + " " + r[0]; }, function(r){ return r[0]; }); }
function quoteView(row){
  var o = M.quotes.filter(function(x){ return x.row === +row; })[0]; if(!o) return { html: head("Quote") + '<div class="loading">Not found.</div>' };
  var r = o.r, st = quoteSt(r), d = {}; try { d = JSON.parse(r[8] || "{}"); } catch(e){}
  var draftQ = /draft/i.test(r[2] || "") || !r[2];
  var head1 = head("Quote") + '<div class="hero"><span class="chip ' + st[1] + '">' + esc(st[0]) + '</span><h2 style="margin-top:8px">' + esc(r[3] || r[1]) + '</h2><p>' + esc([r[5], r[6] ? "site walk by " + r[6] : "", r[1]].filter(Boolean).join(" · ")) + '</p></div>';
  var notes = String(r[7] || "").split(/\s*\|\s*/).filter(Boolean);
  var walk = lbl("From the site walk" + (num(r[11]) ? " · " + plural(num(r[11]), "photo") + " in your email" : "")) + '<div class="wrap"><div class="block" style="font-size:15px;line-height:1.55;font-weight:600">' + notes.map(function(n){ return '<p style="margin:0 0 8px">' + esc(n) + '</p>'; }).join("") + '</div></div>' +
    ((d.questions || []).length ? lbl("Check before you price") + '<div class="wrap"><div class="block" style="padding:6px 16px">' + d.questions.map(function(x){ return '<div class="cond q">' + ic("shield") + '<span>' + esc(x) + '</span></div>'; }).join("") + '</div></div>' : '');
  if(!draftQ) return { html: head1 + walk + '<div class="wrap" style="margin-top:12px"><div class="block" style="padding:6px 16px">' + kvs([["Total", money2(r[9])], ["Sent", nice(r[10])], ["Customer email", r[4]]]) + '</div></div>' + (quoteSaved(r[1]) ? '<div class="wrap" style="margin-top:14px">' + quoteAgain(r[1]) + '</div>' : '') };
  if(!QI[o.row]) QI[o.row] = (d.items || []).map(function(it){ var lab = /labou?r/i.test(it.type), x = { type: lab ? "labour" : "material", desc: it.desc || "", qty: it.qty || (/^lots?$/i.test(it.unit || "") ? 1 : ""), unit: lab ? "hr" : (/^lots?$/i.test(it.unit || "") || !it.unit ? "ea" : it.unit), price: lab ? (M.rates.length === 1 ? M.rates[0][1] : "") : "", src: lab ? null : { k: "hand" } };
    if(!lab){ var p = lastPaid(x.desc); if(p){ x.price = num(p[3]); x.src = { k: "paid", d: p[4], s: p[2] }; } else x.price = ""; } return x; });
  var items = QI[o.row], valid = addDays(today(), 14);
  var h = head1 + walk + lbl("Scope the customer sees") + '<div class="f" style="padding-top:0"><textarea id="q-scope">' + esc((d.scope || []).join("\n")) + '</textarea></div>' +
    lbl("Materials, labour, other trades", '<button data-go="qstore" data-a="' + o.row + '">Get store price</button>') + '<div class="wrap"><div class="plines" id="qi"></div>' +
    '<div class="row2" style="margin-top:10px"><button class="addph" data-add="material">+ Material</button><button class="addph" data-add="labour">+ Labour</button></div><button class="addph" data-add="trade" style="width:100%;margin-top:10px">+ Another trade’s quote</button>' +
    '<div class="block" style="margin-top:12px;padding:6px 16px" id="q-tot"></div></div>' +
    '<div class="f"><label for="q-valid">Prices good until</label><input id="q-valid" type="date" value="' + valid + '"><div class="hint">Printed on the quote with a line that material is re-priced after that date (copper and tariffs move fast). Have your lawyer check the wording once.</div>' +
    '<div class="checks" style="margin-top:12px"><label class="cond" style="margin:0;font-weight:700"><input type="checkbox" id="q-show" style="width:22px;height:22px;accent-color:var(--accent)"><span>Show line prices to the customer</span></label>' +
    '<label class="cond" style="margin:0;font-weight:700"><input type="checkbox" id="q-pinc" style="width:22px;height:22px;accent-color:var(--accent)" checked><span>Permit and inspection included</span></label></div>' +
    '<label for="q-permit">Permit # (optional)</label><input id="q-permit" placeholder="Example: EL-2026-01234">' +
    '<div class="flag ' + (creds().length ? "g" : "a") + '">' + (creds().length ? 'Printed on the quote: ' + esc(creds().map(function(x){ return x[0]; }).join(" · ")) + ', and a link the customer can open to check them.' : 'No licence or insurance on file yet. Add them in More › Paperwork so they show on your quotes.') + '</div>' +
    '<label for="q-to">Customer email</label><input id="q-to" type="email" value="' + esc(r[4]) + '"><label for="q-terms">Terms</label><textarea id="q-terms" style="min-height:70px">Any extra work found on site will be quoted before it is done.</textarea></div><div class="msg"></div>' +
    '<div class="foot"><button class="btn p" id="q-send">' + ic("send") + 'Review and send</button></div>';
  return { html: h, wire: function(root){ quoteWire(root, o, items); } };
}
var QI = {};
var SRC = { store: ["g", "Store quote"], paid: ["a", "Last paid"], hand: ["r", "Typed by hand"] };
function qiHtml(x, i){ var lab = x.type === "labour", tr = x.type === "trade", s = x.src && SRC[x.src.k];
  return '<div class="pl" data-i="' + i + '"><div class="pl1"><input class="desc" value="' + esc(x.desc) + '" placeholder="' + (lab ? "Labour task" : tr ? "Trade and company (example: plumbing, Prairie Plumbing)" : "Material") + '" aria-label="Description"><button class="del" aria-label="Remove">' + ic("x") + '</button></div>' +
    (tr ? '<div class="pl1"><input class="price" inputmode="decimal" value="' + esc(x.price) + '" placeholder="Their price $" aria-label="Their price" style="flex:1"></div>' :
      (lab ? (M.rates.length ? '<div class="rpick">' + (x.rname ? '<button class="rp on" data-r="x">' + esc(x.rname) + ' $' + esc(x.price) + '</button><button class="rp" data-r="c">Change rate</button>' : M.rates.map(function(rt, j){ return '<button class="rp" data-r="' + j + '">' + esc(rt[0]) + ' $' + rt[1] + '</button>'; }).join("")) + '</div>' : '<div class="hint" style="margin:4px 0 8px">No labour rates set yet. Type the price, or add your rates in More › Settings.</div>') + '<div class="pl1 cap"><label>Hours<input class="qty" inputmode="decimal" value="' + esc(x.qty) + '" placeholder="flat"></label><label style="flex:1">$ per hour, or flat price<input class="price" inputmode="decimal" value="' + esc(x.price) + '"></label></div>'
      : '<div class="pl1 cap"><label>How many<input class="qty" inputmode="decimal" value="' + esc(x.qty) + '" placeholder="1"></label><label>Unit<input class="unit" value="' + esc(x.unit) + '" placeholder="ea"></label><label style="flex:1">$ each<input class="price" inputmode="decimal" value="' + esc(x.price) + '"></label></div>')) +
    '<div style="display:flex;justify-content:space-between;align-items:center;gap:8px"><span>' + (lab ? '<span class="chip b">Labour</span>' : tr ? '<span class="chip p">Other trade, + your ' + M.markup + '% markup</span>' : s ? '<span class="src chip ' + s[0] + '"><i style="background:currentColor;width:7px;height:7px;border-radius:7px;display:inline-block;margin-right:5px"></i>' + s[1] + (x.src.d ? " · " + esc(nice(x.src.d)) : "") + (x.src.s ? " · " + esc(x.src.s) : "") + '</span>' : '') + '</span><b class="amt"></b></div></div>'; }
function qAmt(x){ var q = String(x.qty == null ? "" : x.qty).trim(), a = x.type === "trade" ? num(x.price) : (q === "" ? 1 : num(q)) * num(x.price); return x.type === "labour" ? a : a * (1 + M.markup / 100); }
function quoteWire(root, o, items){
  var box = root.querySelector("#qi"), r = o.r;
  var tot = function(){ var m = 0, l = 0, t2 = 0; items.forEach(function(x, i){ var a = qAmt(x); if(x.type === "labour") l += a; else if(x.type === "trade") t2 += a; else m += a; var el = box.querySelector('[data-i="' + i + '"] .amt'); if(el) el.textContent = a ? money2(a) : ""; });
    var g = (m + l + t2) * GST / 100; root.querySelector("#q-tot").innerHTML = (M.markupSet ? "" : '<div class="hint" style="padding:8px 0">No markup set, so material has no markup. Set it in More › Settings.</div>') + kvs([["Material (with " + M.markup + "% markup)", money2(m)], ["Labour", money2(l)], ["Other trades", t2 ? money2(t2) : ""], ["GST " + GST + "%", money2(g)]]) + '<div class="kv"><span style="color:var(--ink);font-weight:800">Total</span><b style="font-size:19px">' + money2(m + l + t2 + g) + '</b></div>';
    return { m: m, l: l, t2: t2, g: g, t: m + l + t2 + g }; };
  var draw2 = function(){ box.innerHTML = items.map(qiHtml).join("");
    box.querySelectorAll(".pl").forEach(function(L){ var i = +L.getAttribute("data-i"), x = items[i];
      L.querySelectorAll("input").forEach(function(inp){ inp.oninput = function(){ x[inp.className] = inp.value; if(inp.className === "price" && x.type === "labour" && x.rname){ x.rname = ""; } if(inp.className === "price" && x.type === "material"){ x.src = { k: "hand" }; var c = L.querySelector(".src"); if(c){ c.className = "src chip r"; c.textContent = "Typed by hand"; } } tot(); }; });
      L.querySelector(".del").onclick = function(e){ e.preventDefault(); items.splice(i, 1); draw2(); };
      L.querySelectorAll(".rp").forEach(function(b){ b.onclick = function(e){ e.preventDefault(); var k = b.getAttribute("data-r"); if(k === "x") return; if(k === "c"){ x.rname = ""; draw2(); return; } var rt = M.rates[+k], old = x.rname; x.price = rt[1]; x.rname = rt[0]; if(!x.desc || x.desc === old) x.desc = rt[0]; draw2(); }; }); });
    tot(); };
  root.querySelectorAll("[data-add]").forEach(function(b){ b.onclick = function(e){ e.preventDefault(); var t = b.getAttribute("data-add"); items.push({ type: t, desc: "", qty: t === "trade" ? 1 : "", unit: t === "labour" ? "hr" : "ea", price: t === "labour" && M.rates.length === 1 ? M.rates[0][1] : "", rname: t === "labour" && M.rates.length === 1 ? M.rates[0][0] : "", desc: t === "labour" && M.rates.length === 1 ? M.rates[0][0] : "", src: t === "material" ? { k: "hand" } : null }); draw2(); var all = box.querySelectorAll(".desc"); all[all.length - 1].focus(); }; });
  draw2();
  QW = { o: o, items: items, redraw: draw2 };
  root.querySelector("#q-send").onclick = function(){ var btn = this, to = root.querySelector("#q-to").value.trim(), T = tot();
    if(!/@/.test(to)) return msg(root, "Add the customer’s email.", false);
    if(!T.t) return msg(root, "Add prices so the quote has a total.", false);
    var noP = items.filter(function(x){ return x.desc && !qAmt(x); }).length;
    var showP = root.querySelector("#q-show").checked, pinc = root.querySelector("#q-pinc").checked, permit = root.querySelector("#q-permit").value.trim(), valid = root.querySelector("#q-valid").value;
    var scope = root.querySelector("#q-scope").value.trim().split(/\n+/).filter(Boolean), td = 'style="padding:9px 8px;border-bottom:1px solid #E3EAE5;font-size:14px"';
    var terms = (valid ? "Prices are good until " + nice(valid) + ". Material prices (copper, wire and other products) change often; if the work is approved after that date, material is re-priced at the supplier’s current price. " : "") + root.querySelector("#q-terms").value.trim();
    var u = SITE + "verify.html?c=" + encodeURIComponent(C.slug) + "&q=" + encodeURIComponent(r[1]), li = 'style="padding:3px 0;font-size:14px;color:#14231B"', cr = creds();
    var proof = '<table width="100%" cellpadding="0" cellspacing="0" style="margin-top:18px;border:1px solid #D3DDD6;border-radius:14px;background:#F6F9F7"><tr><td style="padding:14px 16px;vertical-align:top"><div style="font-size:15px;font-weight:800;color:#16754A;margin-bottom:6px">Licensed, insured and safe</div>' +
      cr.map(function(x){ return '<div ' + li + '>&#10003; ' + esc(x[0]) + (x[1] ? ' <span style="color:#56655C">#' + esc(x[1]) + '</span>' : '') + '</div>'; }).join("") +
      (pinc ? '<div ' + li + '>&#10003; <b>Permit and inspection included</b>' + (permit ? ' <span style="color:#56655C">(permit #' + esc(permit) + ')</span>' : '') + '</div>' : '') +
      '<div style="font-size:12px;color:#56655C;margin-top:8px;line-height:1.4">Scan the code or <a href="' + u + '" style="color:#16754A">tap here</a> to check our papers and your permit and inspection. No prices are shown.</div></td>' +
      '<td width="124" style="padding:12px;vertical-align:middle;text-align:center"><a href="' + u + '"><img src="https://quickchart.io/qr?size=200&margin=1&text=' + encodeURIComponent(u) + '" width="100" height="100" alt="Scan to check this contractor" style="display:block;border:0;margin:0 auto"></a></td></tr></table>';
    var html = '<div style="background:#EEF3EF;padding:24px 12px;font-family:Manrope,Segoe UI,Roboto,Helvetica,Arial,sans-serif"><table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:600px;margin:0 auto;background:#FFFFFF;border:1px solid #D3DDD6;border-radius:18px"><tr><td style="padding:26px">' +
      '<div style="font-size:22px;font-weight:800;color:#14231B">' + esc(M.company) + '</div><div style="color:#56655C;font-size:14px;margin:2px 0 18px">Quote ' + esc(r[1]) + ' · ' + new Date().toLocaleDateString("en-CA", { year: "numeric", month: "long", day: "numeric" }) + '</div>' +
      '<div style="font-size:15px;color:#14231B;line-height:1.5"><b>Prepared for:</b> ' + esc(r[3]) + (r[5] ? '<br><b>Site:</b> ' + esc(r[5]) : '') + '</div>' +
      '<div style="font-size:16px;font-weight:800;margin:18px 0 6px;color:#14231B">Scope of work</div><ul style="margin:0;padding-left:20px;font-size:15px;line-height:1.55;color:#14231B">' + scope.map(function(x){ return '<li>' + esc(x.replace(/^[-•]\s*/, "")) + '</li>'; }).join("") + '</ul>' +
      (showP ? '<table width="100%" cellpadding="0" cellspacing="0" style="margin-top:16px;border-collapse:collapse">' + items.filter(function(x){ return x.desc; }).map(function(x){ var a = qAmt(x); return '<tr><td ' + td + '>' + esc(x.desc) + (x.type !== "trade" && x.qty ? ' <span style="color:#56655C">(' + esc(x.qty) + ' ' + esc(x.unit) + ')</span>' : '') + '</td><td ' + td + ' align="right">' + (a ? money2(a) : '') + '</td></tr>'; }).join("") + '</table>' : '') +
      '<table width="100%" cellpadding="0" cellspacing="0" style="margin-top:16px;font-size:15px"><tr><td style="padding:4px 0;color:#56655C">Subtotal</td><td align="right">' + money2(T.m + T.l + T.t2) + '</td></tr><tr><td style="padding:4px 0;color:#56655C">GST ' + GST + '%</td><td align="right">' + money2(T.g) + '</td></tr><tr><td style="padding:8px 0;font-size:20px;font-weight:800;color:#14231B">Total</td><td align="right" style="font-size:20px;font-weight:800;color:#16754A">' + money2(T.t) + '</td></tr></table>' +
      proof + '<p style="font-size:13px;color:#56655C;line-height:1.5;margin-top:16px">' + esc(terms) + '</p><p style="font-size:15px;color:#14231B">Reply to this email to accept or ask a question.</p></td></tr></table></div>';
    var txt = "Hello " + (r[3] || "") + ",\n\nHere is your quote from " + M.company + ".\n\nQuote: " + r[1] + "\nDate: " + nice(today()) + (r[5] ? "\nSite: " + r[5] : "") +
      "\n\nSCOPE OF WORK\n" + scope.map(function(x){ return "- " + x.replace(/^[-•]\s*/, ""); }).join("\n") +
      (showP ? "\n\nPRICES\n" + items.filter(function(x){ return x.desc; }).map(function(x){ var a = qAmt(x); return "- " + x.desc + (x.type !== "trade" && x.qty ? " (" + x.qty + " " + x.unit + ")" : "") + (a ? ": " + money2(a) : ""); }).join("\n") : "") +
      "\n\nSubtotal: " + money2(T.m + T.l + T.t2) + "\nGST " + GST + "%: " + money2(T.g) + "\nTOTAL: " + money2(T.t) +
      (cr.length || pinc ? "\n\nLICENSED, INSURED AND SAFE\n" + cr.map(function(x){ return "- " + x[0] + (x[1] ? " #" + x[1] : ""); }).concat(pinc ? ["- Permit and inspection included" + (permit ? " (permit #" + permit + ")" : "")] : []).join("\n") + "\nCheck our papers and your permit here: " + u : "") +
      "\n\n" + terms + "\n\nReply to this email to accept or ask a question.\n\nThank you,\n" + M.company;
    if(btn.getAttribute("data-go1") !== "1"){
      /* Review before sending: the owner sees exactly what the customer gets, plus a short check list. Nothing is sent from here. */
      var chk = [], nLab = items.filter(function(x){ return x.type === "labour" && x.desc; }).length, nMat = items.filter(function(x){ return x.type === "material" && x.desc; }).length;
      if(noP) chk.push(["r", plural(noP, "line") + " with no price. " + (noP > 1 ? "They show" : "It shows") + " as $0 on the quote."]);
      if(!scope.length) chk.push(["r", "No scope of work written."]);
      if(!nLab) chk.push(["a", "No labour on this quote."]);
      if(!M.markupSet) chk.push(["a", "No markup set, so material has no markup."]);
      var handP = items.filter(function(x){ return x.type === "material" && x.desc && x.src && x.src.k === "hand"; }).length;
      if(handP) chk.push(["a", plural(handP, "material price") + " typed by hand (not from a store quote)."]);
      if(!cr.length) chk.push(["a", "No licence or insurance on the quote."]);
      if(!valid) chk.push(["a", "No ‘prices good until’ date."]);
      var sum = kvs([["Material (with " + M.markup + "% markup)", money2(T.m)], ["Labour", money2(T.l)], ["Other trades", T.t2 ? money2(T.t2) : ""], ["GST " + GST + "%", money2(T.g)], ["Total", money2(T.t)]]);
      openSheet('<h3 style="margin:6px 0 4px">Review before you send</h3><p class="note" style="margin:0 0 10px">Only you see this. Next, your own email opens with the quote ready.</p>' +
        '<div class="block" style="padding:6px 16px">' + kvs([["To", to], ["Lines", nMat + " material, " + nLab + " labour"]]) + sum + '</div>' +
        (chk.length ? '<div style="margin:12px 0">' + chk.map(function(c){ return '<div class="flag ' + c[0] + '" style="margin:6px 0">' + esc(c[1]) + '</div>'; }).join("") + '</div>' : '<div class="flag g" style="margin:12px 0">Everything is filled in.</div>') +
        '<div class="lbl" style="padding:6px 0"><span>The email your customer gets</span></div><div class="block" style="white-space:pre-wrap;overflow-wrap:anywhere;font-size:14px;line-height:1.5;box-shadow:inset 0 0 0 1.5px var(--line)">' + esc(txt) + '</div>' +
        '<div style="display:grid;gap:10px;margin-top:14px"><button class="btn p" id="rv-send">' + ic("mail") + 'Open in my email</button><button class="btn s" id="rv-fix">Fix something</button></div>',
        function(sh){ sh.querySelector("#rv-fix").onclick = function(e){ e.preventDefault(); closeSheet(); };
          sh.querySelector("#rv-send").onclick = function(e){ e.preventDefault(); closeSheet(); btn.setAttribute("data-go1", "1"); btn.onclick(); }; });
      return;
    }
    btn.removeAttribute("data-go1");
    var sub = "Your quote from " + M.company + " (" + r[1] + ")", href = mailHref(to, sub, txt);
    store("nx_q_" + r[1], JSON.stringify({ to: to, sub: sub, txt: txt, html: html }));
    var go = DEMO ? Promise.resolve({ ok: true }) : post(H.quote, { action: "send", own: "1", row: o.row, to: to, total: T.t.toFixed(2) });
    location.href = href; busy(btn, true, "Opening your email…");
    go.then(function(d){ busy(btn, false); if(!d || !d.ok) throw 0;
      if(!DEMO){ var info = { q: r[1], kind: String(r[7] || "").split(/\.\s*Needs:/)[0].trim(), sent: today(), pinc: pinc ? "Y" : "N", permit: permit, insp: "" }; try { fetch(VERIFY, { method: "POST", keepalive: true, body: new URLSearchParams({ c: C.slug, action: "save", k: KEY, q: r[1], row: o.row, pinc: info.pinc, permit: permit, insp: "", info: JSON.stringify(info) }) }); } catch(e){} }
      delete QI[o.row]; done("Your email opened with the quote for " + to + ". Tap Send there if you haven\u2019t yet.", null, quoteAgain(r[1])); }).catch(function(){ busy(btn, false); msg(root, "Your email opened with the quote, but the app couldn\u2019t mark it as sent. Check your signal, then tap Review again.", false); });
  };
}
var QW = null;
/* The quote as sent, kept on this phone: open the email again, or save the nice version as a PDF to attach */
function quoteSaved(q){ try { return JSON.parse(store("nx_q_" + q) || "null"); } catch(e){ return null; } }
function quoteAgain(q){ var x = quoteSaved(q); if(!x) return "";
  return '<a class="btn s" href="' + esc(mailHref(x.to, x.sub, x.txt)) + '">' + ic("mail") + 'Open the email again</a><button class="btn s" style="margin:10px 0" data-go="qpaper" data-a="' + esc(q) + '">' + ic("doc") + 'Save the quote as a PDF</button>'; }
function quotePaper(q){ var x = quoteSaved(q); return { html: head("Quote " + q) + '<div class="rep">' + (x ? x.html : "") + '</div><div class="foot noprint"><button class="btn p" id="r-pdf">' + ic("doc") + 'Print or save as PDF</button></div>', wire: function(root){
  root.querySelector("#r-pdf").onclick = function(){ try { window.print(); } catch(e){ toast("Printing isn\u2019t available here. Open the app in Chrome and try again."); } }; } }; }
function storeSheet(row){
  var it = QW && QW.items.filter(function(x){ return x.type === "material" && x.desc; }) || [], o = QW.o;
  var list = it.map(function(x){ return (x.qty || "") + " " + (x.unit || "") + "  " + x.desc; }).join("\n");
  var stores = M.stores.filter(function(r){ return /@/.test(r[1] || ""); });
  var body = "Hi,\n\nCould you price these for a quote (account " + "[ACCOUNT]" + ")?\n\n" + list + "\n\nThanks,\n" + M.approver + "\n" + M.company;
  openSheet('<h3>Get store price</h3><p class="hint" style="margin:0 4px 10px">1. Send your list to your counter rep. It opens in <b>your own email</b>.</p><div class="card">' +
    (stores.length ? stores.map(function(r){ var b = body.replace("[ACCOUNT]", r[2] || "your account"); return '<a class="item" href="mailto:' + esc(r[1]) + '?subject=' + encodeURIComponent("Price request: " + (o.r[3] || "quote") + " (" + o.r[1] + ")") + '&body=' + encodeURIComponent(b) + '"><span class="av g">' + ic("mail") + '</span><span class="it"><b>' + esc(r[0]) + '</b><span>' + esc(r[1]) + '</span></span>' + ic("chev", "chev") + '</a>'; }).join("") : '<div class="empty">No store emails yet. Add them in your Stores tab.</div>') + '</div>' +
    '<p class="hint" style="margin:16px 4px 10px">2. When the store replies, bring their prices in. Paste the email text, or attach their PDF or a photo.</p>' +
    '<div class="f" style="padding:0"><textarea id="sq-text" placeholder="Paste the store’s reply here" style="min-height:90px"></textarea></div>' +
    '<div class="row2" style="margin-top:10px"><button class="btn s" id="sq-file">' + ic("file") + 'Attach PDF or photo</button><button class="btn p" id="sq-go">Read prices</button></div><input type="file" id="sq-f" accept="application/pdf,image/*" hidden><div class="msg" style="margin:12px 0 0"></div>', function(sh){
      var read = function(text, img){ if(!img && String(text).trim().length < 20) return msg(sh, "Paste the store’s reply first.", false); msg(sh, "Reading the prices… about 15 seconds.", true);
        (DEMO ? Promise.resolve({ ok: true, read: { store: "EECOL Sherwood Park", date: today(), lines: [{ code: "", desc: "LED pot light 4 inch", price: 57 }, { code: "", desc: "12 circuit sub-panel", price: 268 }] } }) : post(H.read, img ? { kind: "storequote", text: "", image: img } : { kind: "storequote", text: String(text).slice(0, 20000) }))
          .then(function(d){ if(!d || !d.ok || !d.read) throw 0; var n = 0;
            QW.items.forEach(function(x){ if(x.type !== "material") return; var m = bestMatch(x.desc, "", d.read.lines || [], function(l){ return l.desc + " " + l.code; }, function(l){ return l.code; }); if(m && num(m.price)){ x.price = num(m.price); x.src = { k: "store", d: d.read.date || today(), s: d.read.store || "" }; n++; } });
            closeSheet(); QW.redraw(); if(d.read.valid_until){ var v = document.getElementById("q-valid"); if(v) v.value = d.read.valid_until; }
            toast(n ? plural(n, "price") + " filled in from the store." : "No lines matched. Type the prices you see."); }).catch(function(){ msg(sh, "Couldn’t read that. Try pasting the whole email.", false); }); };
      sh.querySelector("#sq-go").onclick = function(){ read(sh.querySelector("#sq-text").value); };
      sh.querySelector("#sq-file").onclick = function(){ sh.querySelector("#sq-f").click(); };
      sh.querySelector("#sq-f").onchange = function(){ var f = this.files[0]; if(!f) return; msg(sh, "Reading the file…", true); docPayload(f).then(function(pl){ read(pl.text, pl.image); }).catch(function(){ msg(sh, "Couldn’t read that file. Paste the text instead.", false); }); };
    });
}
/* a photo goes to Make as a picture (Make's AI reads it, far better than reading on the phone); a PDF is read here as text */
function isPdf(f){ return /pdf/i.test(f.type) || /\.pdf$/i.test(f.name); }
function photoB64(file){ return new Promise(function(ok, no){ var img = new Image(), url = URL.createObjectURL(file);
  img.onload = function(){ var s = Math.min(1, 1600 / Math.max(img.width, img.height)), c = document.createElement("canvas"); c.width = Math.round(img.width * s); c.height = Math.round(img.height * s);
    c.getContext("2d").drawImage(img, 0, 0, c.width, c.height); URL.revokeObjectURL(url); ok(c.toDataURL("image/jpeg", 0.8).split(",")[1]); };
  img.onerror = function(){ URL.revokeObjectURL(url); no(); }; img.src = url; }); }
function docPayload(file){ return isPdf(file) ? docText(file).then(function(t){ return { text: String(t).slice(0, 20000) }; }) : photoB64(file).then(function(b){ return { text: "", image: b }; }); }
/* text from a PDF (pdf.js) or a photo (Tesseract), loaded only when needed */
function loadScript(src){ return new Promise(function(ok, no){ if(document.querySelector('script[src="' + src + '"]')) return ok(); var s = document.createElement("script"); s.src = src; s.onload = ok; s.onerror = no; document.head.appendChild(s); }); }
function docText(file){
  if(/pdf/i.test(file.type) || /\.pdf$/i.test(file.name)){
    return loadScript("https://cdn.jsdelivr.net/npm/pdfjs-dist@3.11.174/build/pdf.min.js").then(function(){ var P = window.pdfjsLib; P.GlobalWorkerOptions.workerSrc = "https://cdn.jsdelivr.net/npm/pdfjs-dist@3.11.174/build/pdf.worker.min.js";
      return file.arrayBuffer().then(function(b){ return P.getDocument({ data: b }).promise; }).then(function(pdf){ var n = Math.min(pdf.numPages, 8), ps = [];
        for(var i = 1; i <= n; i++) ps.push(pdf.getPage(i).then(function(p){ return p.getTextContent(); }).then(function(c){ return c.items.map(function(x){ return x.str; }).join(" "); }));
        return Promise.all(ps).then(function(a){ return a.join("\n"); }); }); });
  }
  return loadScript("https://cdn.jsdelivr.net/npm/tesseract.js@5/dist/tesseract.min.js").then(function(){ return window.Tesseract.recognize(file, "eng").then(function(r){ return r.data.text; }); });
}
/* ---------- Calendar ---------- */
var calY, calM, calD;
function calEvents(){
  var ev = [], add = function(date, kind, text, field){ var d = pd(date); if(d) ev.push({ d: ymd(d), k: kind, t: text, f: !!field }); };
  (M.orders || []).forEach(function(o){ var r = o.r, w = String(r[6] || ""), m = w.match(/\d{4}-\d{2}-\d{2}/); var when = m ? m[0] : /tomorrow/i.test(w) ? addDays(String(r[1]).slice(0, 10), 1) : /today/i.test(w) ? String(r[1]).slice(0, 10) : "";
    if(when && !/cancel|declin/i.test(r[2])) add(when, "pick", (/deliver/i.test(r[7]) ? "Delivery" : "Pick up") + (r[10] ? " " + poWo(r) : "") + " · " + (r[5] || "store") + " · " + r[3], true); });
  if(ROLE === "owner"){
    M.inv.forEach(function(o){ var r = o.r; if(!isPaid(r) && r[10]) add(r[10], "pay", r[3] + " invoice " + r[0] + " due");
      if(!isPaid(r) && r[16]) add(r[16], "lien", "Lien deadline · " + r[3] + " " + r[0]);
      if(hbHeld(r) && r[19]) add(r[19], "quote", "Ask for holdback · " + r[3]); });
    M.bids.forEach(function(o){ var r = o.r; if(r[7] && !/^pass/i.test(r[10] || "")) add(String(r[7]).slice(0, 10), "bid", "Bid closes: " + (r[3] || r[4])); });
    M.subs.forEach(function(o){ var r = o.r; if(r[7]) add(r[7], "paper", r[0] + ": WCB clearance expires"); if(r[8]) add(r[8], "paper", r[0] + ": insurance expires"); });
    M.paper.forEach(function(o){ var r = o.r; if(r[3]) add(r[3], "paper", r[0] + " expires"); });
    M.tickets.forEach(function(o){ var r = o.r; if(r[3]) add(r[3], "paper", r[0] + ": " + r[2] + " expires"); });
    M.quotes.forEach(function(o){ var r = o.r; if(/sent/i.test(r[2]) && r[10]) add(addDays(r[10], 7), "quote", "Follow up: " + (r[3] || r[1]) + " quote"); });
  }
  return ev;
}
var CK = { pick: ["cart", "g", "Pick-up or delivery"], pay: ["money", "r", "Payment due"], lien: ["money", "r", "Deadline"], bid: ["search", "b", "Bid closes"], paper: ["shield", "a", "Paperwork"], quote: ["doc", "b", "Follow up"], insp: ["clock", "a", "Inspection"] };
TABS.cal = function(){
  var now = new Date(); if(calY == null){ calY = now.getFullYear(); calM = now.getMonth(); calD = now.getDate(); }
  var all = calEvents(), first = new Date(calY, calM, 1).getDay(), lead = (first + 6) % 7, last = new Date(calY, calM + 1, 0).getDate(), isNow = calY === now.getFullYear() && calM === now.getMonth();
  var cells = ["M","T","W","T","F","S","S"].map(function(d){ return '<div class="cw">' + d + '</div>'; }).join("");
  for(var i = 0; i < lead; i++) cells += '<div></div>';
  for(var d = 1; d <= last; d++){ var key = ymd(new Date(calY, calM, d)), ev = all.filter(function(e){ return e.d === key; });
    cells += '<button class="cd' + (d === calD ? " sel" : "") + (isNow && d === now.getDate() ? " now" : "") + '" data-go="cday" data-a="' + d + '"><span>' + d + '</span><i>' + ev.slice(0, 3).map(function(e){ return '<b class="' + CK[e.k][1] + '"></b>'; }).join("") + '</i></button>'; }
  var dayKey = ymd(new Date(calY, calM, calD)), day = all.filter(function(e){ return e.d === dayKey; }), mname = new Date(calY, calM, 1).toLocaleDateString("en-CA", { month: "long", year: "numeric" });
  var legend = [["g", "Pick-up, delivery"], ["a", "Paperwork, inspection"], ["b", "Bid closes, follow up"]].concat(ROLE === "owner" ? [["r", "Payment due, deadline"]] : []);
  var h = bigTitle("Calendar") + '<div class="mnav"><button data-go="cmon" data-a="-1" aria-label="Previous month">' + ic("back") + '</button><b>' + mname + '</b><button data-go="cmon" data-a="1" aria-label="Next month">' + ic("chev") + '</button></div>' +
    '<div class="wrap"><div class="block cal">' + cells + '</div><div class="legend">' + legend.map(function(l){ return '<span><b class="' + l[0] + '"></b>' + l[1] + '</span>'; }).join("") + '</div></div>' +
    lbl(isNow && calD === now.getDate() ? "Today" : new Date(calY, calM, calD).toLocaleDateString("en-CA", { weekday: "long", month: "short", day: "numeric" })) +
    (day.length ? '<div class="wrap"><div class="card">' + day.map(function(e){ var k = CK[e.k]; return '<div class="item"><span class="av ' + k[1] + '">' + ic(k[0]) + '</span><span class="it"><b style="white-space:normal">' + esc(e.t) + '</b><span>' + k[2] + '</span></span></div>'; }).join("") + '</div></div>' : '<div class="wrap"><div class="empty">Nothing planned.</div></div>') +
    '<div class="note">Fills in by itself from your parts orders' + (ROLE === "owner" ? ', invoices, bids, quotes and paperwork.' : '.') + '</div>';
  return { html: h };
};

/* ---------- More, Paperwork ---------- */
function expiring(){ var out = [], add = function(who, what, date){ var d = days(date); if(d !== null && d <= 30) out.push({ who: who, what: what, date: date, d: d }); };
  (M.subs || []).forEach(function(o){ add(o.r[0], "WCB clearance", o.r[7]); add(o.r[0], "Insurance", o.r[8]); });
  (M.paper || []).forEach(function(o){ add("Your company", o.r[0], o.r[3]); });
  (M.tickets || []).forEach(function(o){ add(o.r[0], o.r[2], o.r[3]); });
  return out.sort(function(a, b){ return a.d - b.d; }); }
function moreSheet(){ openSheet('<h3>More</h3><div class="card">' +
  opt("page", "calls", "phone", "b", "Missed calls", "Voicemails from customers, call them back") +
  opt("page", "paper", "shield", "a", "Paperwork", "Subs’ WCB and insurance, crew tickets, your papers") +
  opt("page", "hire", "hire", "g", "Hire", "Write a job ad, find electricians") +
  opt("page", "settings", "gear", "n", "Settings", "Company, rates, stores, your areas") + '</div>'); }
function paperPage(){
  var st = function(date){ var d = days(date); return d === null ? ["No date", "n"] : d < 0 ? ["Expired", "r"] : d <= 30 ? [plural(d, "day") + " left", "a"] : ["Good to " + nice(date), "g"]; };
  var subs = M.subs.map(function(o){ var w = st(o.r[7]), i = st(o.r[8]), worst = [w, i].sort(function(a, b){ return "rang".indexOf(a[1]) - "rang".indexOf(b[1]); })[0];
    return '<button class="item" data-go="psub" data-a="' + o.row + '"><span class="av ' + worst[1] + '">' + esc(initials(o.r[0])) + '</span><span class="it"><b>' + esc(o.r[0]) + '</b><span>WCB: ' + esc(w[0]) + ' · Insurance: ' + esc(i[0]) + '</span></span>' + ic("chev", "chev") + '</button>'; });
  var tix = M.tickets.map(function(o){ var s = st(o.r[3]); return '<button class="item" data-go="ptix" data-a="' + o.row + '"><span class="av ' + s[1] + '">' + esc(initials(o.r[0])) + '</span><span class="it"><b>' + esc(o.r[0]) + '</b><span>' + esc(o.r[2]) + '</span></span><span class="ir"><span class="chip ' + s[1] + '">' + esc(s[0]) + '</span></span>' + ic("chev", "chev") + '</button>'; });
  var own = M.paper.map(function(o){ var s = st(o.r[3]); return '<button class="item" data-go="pown" data-a="' + o.row + '"><span class="av ' + s[1] + '">' + ic("shield") + '</span><span class="it"><b>' + esc(o.r[0]) + '</b><span>' + esc([o.r[1], o.r[2]].filter(Boolean).join(" · ")) + '</span></span><span class="ir"><span class="chip ' + s[1] + '">' + esc(s[0]) + '</span></span>' + ic("chev", "chev") + '</button>'; });
  var blk = function(t, a, e){ return lbl(t) + (a.length ? '<div class="wrap"><div class="card">' + a.join("") + '</div></div>' : '<div class="wrap"><div class="empty">' + e + '</div></div>'); };
  return { html: head("Paperwork") + '<div class="big" style="padding-top:0"><h1>Paperwork</h1><p>A reminder 30 days before anything expires</p></div>' + blk("Subs", subs, "No subs yet.") + blk("Crew safety tickets", tix, "No tickets yet.") + blk("Your company", own, "None yet.") +
    '<div class="note">Tap a line to see it or change its dates. Subs can also upload their own papers from their link. To add a new sub, ticket or paper, add a row in your Nexora sheet (tabs Subs, Crew Tickets, Paperwork).</div>' };
}

/* ---------- Paperwork detail pages ---------- */
function papState(date){ var d = days(date); return d === null ? ["No date", "n"] : d < 0 ? ["Expired " + nice(date), "r"] : d <= 30 ? [plural(d, "day") + " left (" + nice(date) + ")", "a"] : ["Good to " + nice(date), "g"]; }
function isoOf(s){ var d = pd(s); return d ? d.getFullYear() + "-" + ("0" + (d.getMonth() + 1)).slice(-2) + "-" + ("0" + d.getDate()).slice(-2) : ""; }
function papBlock(title, rows, flags){ return '<div class="wrap" style="padding-top:6px"><div class="block"><div style="font-size:21px;font-weight:800;line-height:1.3">' + esc(title) + '</div>' + flags + '<div style="margin-top:10px">' + kvs(rows) + '</div></div></div>'; }
function papFlag(label, date){ var s = papState(date); return '<div class="flag ' + (s[1] === "g" ? "g" : s[1] === "n" ? "b" : s[1]) + '" style="margin-top:10px">' + esc(label) + ': ' + esc(s[0]) + '</div>'; }
function papDates(title, fields, save){
  openSheet('<h3>' + esc(title) + '</h3><div class="f" style="padding:0">' + fields.map(function(f, i){ return '<label for="pd' + i + '">' + esc(f[0]) + '</label><input id="pd' + i + '" ' + (f[2] === "text" ? '' : 'type="date" ') + 'value="' + esc(f[1]) + '">'; }).join("") +
    '</div><div style="margin-top:16px"><button class="btn p" data-keep id="pd-save">Save</button></div><div class="msg" style="margin:12px 0 0"></div>', function(sh){
    sh.querySelector("#pd-save").onclick = function(){ var b = this, vals = fields.map(function(f, i){ return sh.querySelector("#pd" + i).value.trim(); });
      busy(b, true, "Saving...");
      save(vals).then(function(d){ if(!d || d.ok === false) throw 0; closeSheet(); done("Saved." + (DEMO ? " (Demo: nothing was saved.)" : "")); })
        .catch(function(){ busy(b, false); var m = sh.querySelector(".msg"); if(m) m.textContent = "Could not save. Check your signal and try again."; }); }; });
}
function subPaperView(row){
  var o = M.subs.filter(function(x){ return x.row === +row; })[0]; if(!o) return { html: head("Sub") + '<div class="loading">Not found.</div>' };
  var r = o.r, link = r[5] ? location.origin + location.pathname.replace(/[^\/]*$/, "") + "sub.html?s=" + o.row + "&sk=" + r[5] : "";
  var h = head("Sub") + papBlock(r[0], [["Trade", r[1]], ["Contact", r[2]], ["Email", r[3]], ["Phone", r[4] ? niceTel(r[4]) : ""], ["WCB #", r[6]], ["Pay", r[9]], ["Status", r[11]], ["Notes", r[10]]], papFlag("WCB", r[7]) + papFlag("Insurance", r[8]));
  if(link) h += lbl("Their upload link") + '<div class="wrap"><div class="block" style="font-size:13.5px;word-break:break-all;font-weight:600">' + esc(link) + '</div></div>';
  h += '<div class="foot"><button class="btn p" id="ps-dates">' + ic("clock") + 'Update WCB / insurance dates</button><div class="row2">' + (r[4] ? '<a class="btn s" href="tel:' + esc(telOf(r[4])) + '">Call</a>' : '') + (link ? '<button class="btn s" id="ps-copy">Copy their link</button>' : '') + '</div></div>';
  return { html: h, wire: function(root){
    root.querySelector("#ps-dates").onclick = function(){ papDates("WCB and insurance", [["WCB good until", isoOf(r[7])], ["Insurance good until", isoOf(r[8])]], function(v){ if(!DEMO && !v[0] && !v[1]) return Promise.reject(); r[7] = v[0]; r[8] = v[1]; return invSave("Subs!H" + o.row + ":I" + o.row, [[v[0], v[1]]]); }); };
    var c = root.querySelector("#ps-copy"); if(c) c.onclick = function(){ try { navigator.clipboard.writeText(link); toast("Link copied. Send it to " + (r[2] || r[0]) + "."); } catch(e){ toast("Press and hold the link to copy it."); } }; } };
}
function ticketView(row){
  var o = M.tickets.filter(function(x){ return x.row === +row; })[0]; if(!o) return { html: head("Ticket") + '<div class="loading">Not found.</div>' };
  var r = o.r;
  return { html: head("Safety ticket") + papBlock(r[0], [["Ticket", r[2]], ["Email", r[1]], ["Last reminder", r[5] ? nice(r[5]) : ""]], papFlag(r[2] || "Ticket", r[3])) +
    '<div class="foot"><button class="btn p" id="pt-date">' + ic("clock") + 'Update the expiry date</button></div>',
    wire: function(root){ root.querySelector("#pt-date").onclick = function(){ papDates((r[2] || "Ticket") + " for " + r[0], [["Good until", isoOf(r[3])]], function(v){ r[3] = v[0]; return invSave("'Crew Tickets'!D" + o.row, [[v[0]]]); }); }; } };
}
function ownPaperView(row){
  var o = M.paper.filter(function(x){ return x.row === +row; })[0]; if(!o) return { html: head("Paper") + '<div class="loading">Not found.</div>' };
  var r = o.r, file = /^https?:/.test(r[4]) ? r[4] : "";
  return { html: head("Your paperwork") + papBlock(r[0], [["Number", r[1]], ["From", r[2]], ["Notes", r[6]]], papFlag("Valid", r[3])) +
    (file ? '<div class="wrap"><a class="item" href="' + esc(file) + '" target="_blank" rel="noopener" style="border-radius:16px;margin-top:10px"><span class="av g">' + ic("doc") + '</span><span class="it"><b>Open the document</b><span>The copy saved in your Drive</span></span>' + ic("chev", "chev") + '</a></div>' : '') +
    '<div class="foot"><button class="btn p" id="po-edit">' + ic("clock") + 'Renewed? Update it</button></div>',
    wire: function(root){ root.querySelector("#po-edit").onclick = function(){ papDates(r[0], [["Number", r[1], "text"], ["Good until", isoOf(r[3])]], function(v){ r[1] = v[0]; r[3] = v[1]; return invSave("Paperwork!B" + o.row, [[v[0]]]).then(function(d){ if(!d || d.ok === false) return d; return invSave("Paperwork!D" + o.row, [[v[1]]]); }); }); }; } };
}
function hirePage(){
  return { html: head("Hire") + '<div class="f"><label>Who do you need?</label><div class="opts" data-one id="h-who"><button class="on">Journeyman electrician</button><button>Apprentice</button></div>' +
    '<label for="h-pay">Pay</label><input id="h-pay" placeholder="Example: $42 - $46 / hr"><label for="h-area">Area</label><input id="h-area" value="' + esc(areaNames().split(/,| \+ /)[0] || "") + '"><label>Type of work</label><div class="opts" data-one id="h-kind"><button class="on">Commercial</button><button>Residential</button><button>Industrial</button><button>Service</button></div>' +
    '<label for="h-extra">Anything else? (optional)</label><input id="h-extra" placeholder="Example: 4 x 10s, truck provided">' +
    '<div class="flag b">Apprentice grant: Ottawa announced up to $10,000 for hiring a first-year apprentice. It isn’t open yet. We’ll tell you the day it opens.</div></div>' +
    '<div class="foot"><button class="btn p" id="h-go">' + ic("doc") + 'Write my ad</button></div>', wire: function(root){ optWire(root); root.querySelector("#h-go").onclick = function(){
      var g = function(id){ var b = root.querySelector("#" + id + " .on"); return b ? b.textContent : ""; }, who = g("h-who"), kind = g("h-kind"), pay = root.querySelector("#h-pay").value.trim(), area = root.querySelector("#h-area").value.trim(), more = root.querySelector("#h-extra").value.trim();
      var ad = M.company + " is hiring: " + who + (area ? " (" + area + ")" : "") + "\n\n" + "We do " + kind.toLowerCase() + " electrical work" + (area ? " in the " + area : "") + ". Steady work with a crew that plans ahead.\n\n" +
        "What you need:\n- " + (/apprentice/i.test(who) ? "Registered apprentice (or ready to register), willing to learn" : "Journeyman electrician certificate (Alberta or Red Seal)") + "\n- CSTS and a valid driver's licence\n- Your own hand tools\n\nWhat we offer:\n- " + (pay || "Competitive pay") + "\n- " + (more || "Regular hours, overtime paid") + "\n\nApply: send your resume to " + (M.settings.owner_email || "us") + ".";
      push(function(){ return { html: head("Your job ad") + '<div class="wrap" style="padding-top:6px"><div class="block" style="white-space:pre-wrap;font-size:15px;line-height:1.55;font-weight:600" id="ad">' + esc(ad) + '</div></div>' + lbl("Post it yourself here") +
        '<div class="wrap"><div class="card">' + [["Indeed", "Where most journeymen look. Free to post.", "https://employers.indeed.com/"], ["Job Bank", "Government job board. Free.", "https://www.jobbank.gc.ca/employer"], ["NAIT / SAIT / Sask Polytech / BCIT", "Trade school boards for apprentices.", "https://www.nait.ca/employers"]].map(function(x){
          return '<a class="item" href="' + x[2] + '" target="_blank" rel="noopener"><span class="av g">' + ic("link") + '</span><span class="it"><b>' + x[0] + '</b><span>' + x[1] + '</span></span>' + ic("chev", "chev") + '</a>'; }).join("") + '</div></div>' +
        '<div class="foot"><button class="btn p" id="ad-copy">Copy the ad</button></div>', wire: function(r2){ r2.querySelector("#ad-copy").onclick = function(){ try { navigator.clipboard.writeText(ad); toast("Copied. Paste it on the job site."); } catch(e){ toast("Press and hold the ad to copy it."); } }; } }; });
    }; } };
}
function settingsPage(){
  var s = M.settings, p = M.parts;
  return { html: head("Settings") + '<div class="wrap" style="padding-top:6px"><div class="block" style="padding:6px 16px">' + kvs([["Company", M.company], ["Parts approver", p["Approver name"]], ["Approver cell", p["Approver cell"]], ["PO format", p["PO number format"]], ["Size", (C.size || "shop").replace(/^./, function(c){ return c.toUpperCase(); })]]) + '</div>' +
    '</div>' + lbl("Your labour rates and markup") + '<div class="wrap"><div class="block" style="padding:6px 16px">' + (M.rates.length ? kvs(M.rates.map(function(rt){ return [rt[0], "$" + rt[1] + "/hr"]; })) : '<div class="kv"><span>Labour rates</span><b style="color:var(--r,#B42318)">Not set</b></div>') + kvs([["Markup on material", M.markupSet ? M.markup + "%" : "Not set"]]) + '</div><button class="btn s" data-go="rates" style="margin-top:10px">' + ic("gear") + 'Change rates and markup</button></div>' + lbl("Stores your crew orders from") + card(M.stores.map(function(r){ return item({ go: "store", a: r.row, av: initials(r[0]), c: r[1] ? "g" : "a", t: r[0], s: [r[1] || "No order email: orders can't be emailed", r[2] ? "Account " + r[2] : ""].filter(Boolean).join(" · ") }); }), "No stores yet.") +
    '<div class="wrap" style="padding-top:10px"><button class="btn s" data-go="store" data-a="new">' + ic("plus") + 'Add a store</button></div>' +
    '<div class="wrap"><div class="note" style="padding:12px 4px">Parts approver and PO format: ask Nexora to change them, or edit the Parts Setup tab in your Nexora sheet.</div></div>' };
}
/* Owner sets his own labour rates (as many as he needs) and markup. Saved to the Settings tab. */
function setRow(key){ var rows = M.setRows || [], free = 0; for(var i = 0; i < rows.length; i++){ var k = String((rows[i] || [])[0] || "").trim(); if(k === key) return i + 2; if(!k && !free) free = i + 2; } return free || rows.length + 2; }
function setSave(key, val){ var row = setRow(key); if(!M.setRows[row - 2]) M.setRows[row - 2] = []; M.setRows[row - 2] = [key, val]; M.settings[key] = val; return invSave("Settings!A" + row + ":B" + row, [[key, val]]); }
function ratesView(){
  var list = M.rates.length ? M.rates.map(function(r){ return r.slice(); }) : [["", ""]];
  var h = head("Rates and markup") + '<div class="f"><label>Your labour rates</label><div class="hint" style="margin-top:0">Add one line for each rate you charge. Example: Journeyman $95, Apprentice 2nd year $60, Service call $150.</div><div id="rl"></div>' +
    '<button class="addph" id="r-add" style="width:100%;margin-top:10px">+ Add a rate</button>' +
    '<label for="r-mk">Markup on material (%)</label><input id="r-mk" inputmode="decimal" placeholder="Example: 15" value="' + (M.markupSet ? esc(M.markup) : "") + '"><div class="hint">Added to material and other trades’ prices on quotes and extras. Labour has no markup.</div><div class="msg"></div></div>' +
    '<div class="foot"><button class="btn p" id="r-save">' + ic("check") + 'Save rates and markup</button></div>';
  return { html: h, wire: function(root){
    var box = root.querySelector("#rl");
    var drawL = function(){ box.innerHTML = list.map(function(r, i){ return '<div class="pl1" style="gap:8px;margin-top:8px" data-i="' + i + '"><input class="rn" placeholder="Name (example: Journeyman)" value="' + esc(r[0]) + '" aria-label="Rate name" style="flex:2"><input class="rv" inputmode="decimal" placeholder="$ per hour" value="' + esc(r[1]) + '" aria-label="Dollars per hour" style="flex:1"><button class="del" aria-label="Remove">' + ic("x") + '</button></div>'; }).join("");
      box.querySelectorAll("[data-i]").forEach(function(L){ var i = +L.getAttribute("data-i");
        L.querySelector(".rn").oninput = function(){ list[i][0] = this.value; }; L.querySelector(".rv").oninput = function(){ list[i][1] = this.value; };
        L.querySelector(".del").onclick = function(e){ e.preventDefault(); list.splice(i, 1); if(!list.length) list.push(["", ""]); drawL(); }; }); };
    drawL();
    root.querySelector("#r-add").onclick = function(e){ e.preventDefault(); list.push(["", ""]); drawL(); var n = box.querySelectorAll(".rn"); n[n.length - 1].focus(); };
    root.querySelector("#r-save").onclick = function(){ var b = this, good = [], bad = 0;
      list.forEach(function(r){ var n = String(r[0] || "").trim(), v = num(r[1]); if(!n && !String(r[1] || "").trim()) return; if(!n || !(v > 0)) bad++; else good.push([n.replace(/[|\n]/g, " "), Math.round(v * 100) / 100]); });
      if(bad) return msg(root, "Each rate needs a name and a $ per hour.", false);
      if(!good.length) return msg(root, "Add at least one rate.", false);
      var mkT = root.querySelector("#r-mk").value.trim(), mk = num(mkT);
      if(mkT === "" ) return msg(root, "Type your markup. Type 0 if you don’t mark up material.", false);
      if(!(mk >= 0) || mk > 300) return msg(root, "Markup doesn’t look right.", false);
      busy(b, true, "Saving...");
      setSave("labour_rates", good.map(function(r){ return r[0] + "|" + r[1]; }).join("\n"))
        .then(function(d){ if(!d || d.ok === false) throw 0; return setSave("labour_rate", String(good[0][1])); })
        .then(function(d){ if(!d || d.ok === false) throw 0; return setSave("markup_pct", String(mk)); })
        .then(function(d){ if(!d || d.ok === false) throw 0; M.rates = good; M.markup = mk; M.markupSet = true; done("Saved. New quotes use these rates and a " + mk + "% markup."); })
        .catch(function(){ busy(b, false); msg(root, "Didn’t save. Check your signal and try again.", false); }); };
  } };
}
/* Add, change or remove a store (Stores tab A-D: name, order email, account #, phone) */
function storeView(a){
  var isNew = a === "new", r = isNew ? ["", "", "", ""] : M.stores.filter(function(x){ return x.row === +a; })[0];
  if(!r) return { html: head("Store") + '<div class="loading">Not found.</div>' };
  var f = [["Store name and branch", "Example: EECOL Electric – Grande Prairie", r[0], "text"], ["Order email", "The branch's order or counter email", r[1], "email"], ["Your account number", "Optional", r[2], "text"], ["Phone", "Optional", r[3], "tel"]];
  var h = head(isNew ? "Add a store" : "Store") + '<div class="f">' + f.map(function(x, i){ return '<label for="st' + i + '">' + esc(x[0]) + '</label><input id="st' + i + '" type="' + x[3] + '" placeholder="' + esc(x[1]) + '" value="' + esc(x[2] || "") + '">'; }).join("") +
    '<div class="hint">Your crew picks this store when they order parts. After you approve, your own email opens with the PO, addressed to this email.</div><div class="msg"></div></div>' +
    '<div class="foot"><button class="btn p" id="st-save">' + ic("check") + (isNew ? "Add the store" : "Save changes") + '</button>' + (isNew ? '' : '<button class="btn s" id="st-del">Remove this store</button>') + '</div>';
  return { html: h, wire: function(root){
    var val = function(i){ return root.querySelector("#st" + i).value.trim(); };
    root.querySelector("#st-save").onclick = function(){ var b = this, v = [val(0), val(1), val(2), val(3)];
      if(!v[0]){ msg(root, "Type the store name.", false); return; }
      if(v[1] && !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(v[1])){ msg(root, "That email doesn’t look right.", false); return; }
      var row = isNew ? storeFreeRow() : r.row; busy(b, true, "Saving...");
      invSave("Stores!A" + row + ":D" + row, [v]).then(function(d){ if(!d || d.ok === false) throw 0;
        if(isNew){ v.row = row; M.stores.push(v); M.storeRows = Math.max(M.storeRows, row - 1); } else { r[0] = v[0]; r[1] = v[1]; r[2] = v[2]; r[3] = v[3]; }
        done(isNew ? v[0] + " is added. Your crew can pick it now." : "Saved."); })
        .catch(function(){ busy(b, false); msg(root, "Didn’t save. Check your signal and try again.", false); }); };
    var del = root.querySelector("#st-del"); if(del) del.onclick = function(){ var b = this;
      if(b.dataset.sure !== "1"){ b.dataset.sure = "1"; b.textContent = "Tap again to remove " + r[0]; return; }
      busy(b, true, "Removing...");
      invSave("Stores!A" + r.row + ":D" + r.row, [["", "", "", ""]]).then(function(d){ if(!d || d.ok === false) throw 0; M.stores = M.stores.filter(function(x){ return x !== r; }); done(r[0] + " is removed. Old orders keep its name."); })
        .catch(function(){ busy(b, false); msg(root, "Didn’t save. Check your signal and try again.", false); }); };
  } };
}
function storeFreeRow(){ var used = {}; M.stores.forEach(function(x){ used[x.row] = 1; }); for(var i = 2; i < 2 + (M.storeRows || 0); i++){ if(!used[i]) return i; } return 2 + (M.storeRows || 0); }

/* ---------- Missed calls (scenario 23 fills the Calls tab) ---------- */
function telOf(n){ return String(n || "").replace(/[^\d+]/g, ""); }
function niceTel(n){ var d = String(n || "").replace(/\D/g, "").slice(-10); return d.length === 10 ? "(" + d.slice(0, 3) + ") " + d.slice(3, 6) + "-" + d.slice(6) : n; }
function callItem(o){ var back = /called back|done/i.test(o.r[4]), msg = /^no message/i.test(o.r[2]) ? "Hung up, no message" : o.r[2];
  return item({ go: "call", a: o.row, icon: "phone", c: back ? "n" : "b", t: niceTel(o.r[1]), s: msg, chip: back ? "Called back" : nice(String(o.r[0]).slice(0, 10)), cc: back ? "g" : "n" }); }
function callsPage(){
  var open = M.calls.filter(function(o){ return !/called back|done/i.test(o.r[4]); }), old = M.calls.filter(function(o){ return /called back|done/i.test(o.r[4]); });
  return { html: head("Missed calls") + '<div class="big" style="padding-top:0"><h1>Missed calls</h1><p>When you can’t answer, callers hear your message and can leave a voicemail. You get a text right away.</p></div>' +
    lbl("To call back") + card(open.map(callItem), "No one waiting for a call back.") + (old.length ? lbl("Done") + card(old.slice(0, 20).map(callItem), "") : "") +
    (M.calls.length ? "" : '<div class="note">Nothing yet. Once your phone sends missed calls to your Nexora number, they show up here.</div>') };
}
function callView(row){
  var o = M.calls.filter(function(x){ return x.row === +row; })[0], r = o.r, back = /called back|done/i.test(r[4]);
  var msg = /^no message/i.test(r[2]) ? "They hung up before leaving a message." : r[2];
  return { html: head("Missed call") + '<div class="big" style="padding-top:0"><p>' + esc(r[0]) + '</p><h1>' + esc(niceTel(r[1])) + '</h1></div>' +
    '<div class="wrap"><div class="block" style="font-size:16px;line-height:1.55;font-weight:600">' + esc(msg) + '</div>' +
    (r[3] && /^https?:/.test(r[3]) ? '<div class="block" style="margin-top:10px"><div class="hint" style="margin:0 0 6px">Listen to the voicemail</div><audio controls preload="none" src="' + esc(r[3]) + '" style="width:100%"></audio></div>' : '') +
    (r[5] ? '<div class="note">Called back ' + esc(nice(r[5])) + '</div>' : '') + '</div>' +
    '<div class="foot"><a class="btn p" href="tel:' + esc(telOf(r[1])) + '">' + ic("phone") + 'Call back now</a>' + (back ? '' : '<button class="btn s" id="c-done" style="margin-top:10px">' + ic("check") + 'I called them back</button>') + '</div>',
    wire: function(root){ var b = root.querySelector("#c-done"); if(!b) return; b.onclick = function(){
      if(DEMO){ r[4] = "Called back"; r[5] = today(); done("Marked as called back. (Demo: nothing was saved.)"); return; }
      busy(b, true, "Saving...");
      post(H.calls, { step: "mark", row: o.row }).then(function(x){ if(x && x.ok){ r[4] = "Called back"; r[5] = today(); done("Marked as called back."); } else { busy(b, false); toast("Could not save. Check your signal and try again."); } })
        .catch(function(){ busy(b, false); toast("Could not save. Check your signal and try again."); }); }; } };
}
function page(n){ return n === "calls" ? callsPage() : n === "paper" ? paperPage() : n === "hire" ? hirePage() : settingsPage(); }

/* ============================================================
   FORMS (owner, Solo, foreman)
   ============================================================ */
function optWire(root){ root.querySelectorAll(".opts").forEach(function(g){ g.querySelectorAll("button").forEach(function(b){ b.onclick = function(e){ e.preventDefault(); if(g.hasAttribute("data-one")) g.querySelectorAll("button").forEach(function(x){ x.classList.remove("on"); }); b.classList.toggle("on"); if(g.onpick) g.onpick(b); }; }); }); }
function pick(root, id){ var b = root.querySelector("#" + id + " .on"); return b ? (b.getAttribute("data-v") || b.textContent) : ""; }
function nameField(){ var n = store("nxf_name"); return '<label for="f-name">Your name</label><input id="f-name" value="' + esc(n || (ROLE === "owner" ? M.approver : "")) + '" autocomplete="name">'; }
function jobPickHtml(fj){
  if(fj) return '<div class="pill" style="margin-top:12px">' + ic("jobs") + 'For ' + esc(fj.r[1]) + '</div>';
  var list = activeJobs(), last = store("nxf_job");
  if(!list.length) return '<label for="f-jobt">Job</label><input id="f-jobt" value="' + esc(last) + '" placeholder="Job name">';
  return '<label>Job</label><div class="opts" data-one id="f-job">' + list.map(function(o, i){ var on = last ? o.r[1] === last : i === 0; return '<button data-v="' + esc(o.r[1]) + '" class="' + (on ? "on" : "") + '">' + esc(o.r[1]) + '</button>'; }).join("") + '</div>';
}
function jobOf(root, fj){ if(fj) return fj.r[1]; var t = root.querySelector("#f-jobt"); return t ? t.value.trim() : pick(root, "f-job"); }
function pmOf(name){ var j = jobByName(name); return j && /@/.test(j.r[5] || "") ? j.r[5] : ""; }
var extraKind = "Extra work";
function form(arg){
  var p = String(arg).split("|"), k = p[0], fj = p[1] ? M.jobs.filter(function(o){ return o.row === +p[1]; })[0] : null;
  if(k === "extra") return extraForm(fj, arg);
  if(k === "parts") return partsForm(fj);
  if(k === "photos") return photosForm(fj);
  if(k === "walk") return walkForm();
  if(k === "invoice") return invoiceForm(fj);
}
/* GC's OK on an extra: signed on the foreman's phone, or by a link he texts or emails (page: /ok/). r[20] = the answer, r[21] = the link code. */
function gcCode(){ var a = "ABCDEFGHJKLMNPQRSTUVWXYZabcdefghjkmnpqrstuvwxyz23456789", b = new Uint8Array(20), o = ""; crypto.getRandomValues(b); for(var i = 0; i < 20; i++) o += a[b[i] % a.length]; return o; }
function gcFrom(a){ var p = String(a).split("|"), o = p[0] === "row" ? M.extras.filter(function(x){ return x.row === +p[1]; })[0] : null; return o ? { t: o.r[21], job: o.r[2] } : GCLAST; }
function gcTo(job){ var j = jobByName(job); return store("nx_gcto_" + job) || (ROLE === "owner" ? store("nx_gc_" + job) || (j && j.r[3]) || "" : ""); }
var GCPICK = !!(navigator.contacts && navigator.contacts.select && window.ContactsManager);   /* Android only: iPhone doesn't let web apps open the contact list */
function gcBtns(a){ return '<div class="gcb"><label for="gc-to">GC\u2019s cell number or email</label><input id="gc-to" autocomplete="off" autocapitalize="off" placeholder="780 555 0123 or dave@gc.com" value="' + esc(gcTo(gcFrom(a).job)) + '">' +
  (GCPICK ? '<button class="btn s" data-keep data-go="gcpick">' + ic("hire") + 'Pick from contacts</button>' : '') +
  '<div class="gcb2"><button class="btn s" data-keep data-go="gcask" data-a="text|' + a + '">' + ic("phone") + 'Text</button><button class="btn s" data-keep data-go="gcask" data-a="email|' + a + '">' + ic("mail") + 'Email</button></div><div class="hint">' + GCHINT + '</div></div>'; }
var GCHINT = "Your text or email opens with the message ready. Box empty? Pick the GC there from your contacts, then tap Send.";
function gcPick(btn){ var box = btn.closest(".gcb"), h = box.querySelector(".hint");
  navigator.contacts.select(["name", "tel", "email"], { multiple: false }).then(function(l){ var c = l && l[0]; if(!c) return;
    var v = (c.tel && c.tel[0]) || (c.email && c.email[0]) || ""; h.classList.toggle("bad", !v);
    if(v) box.querySelector("input").value = v; h.textContent = v ? ((c.name && c.name[0]) || "Contact") + " picked. Now tap Text or Email." : "That contact has no number or email.";
  }).catch(function(){ h.textContent = "Couldn\u2019t open your contacts. Type the number, or tap Text and pick him there."; h.classList.add("bad"); }); }
var GCLAST = null;
function gcAsk(how, x, btn){
  var box = btn.closest(".gcb"), to = box.querySelector("input").value.trim(), hint = box.querySelector(".hint"), mail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(to), tel = to.replace(/(?!^\+)\D/g, ""), isTel = !/[a-z@]/i.test(to) && tel.replace(/\D/g, "").length >= 10;
  if(to && !mail && !isTel){ hint.textContent = "Check the number (10 digits) or the email, or clear the box."; hint.classList.add("bad"); return; }
  hint.textContent = GCHINT; hint.classList.remove("bad"); if(to) store("nx_gcto_" + x.job, to);
  var url = location.origin + "/ok/?c=" + encodeURIComponent(C.slug) + "&t=" + x.t + (DEMO ? "&demo=1" : ""), me = store("nxf_name");
  var txt = "Hi, " + (me ? "it\u2019s " + me + " from " + M.company : "it\u2019s " + M.company) + ". Please check this extra at " + x.job + " and tap Approve or Decline: " + url;
  location.href = how === "email" ? "mailto:" + (mail ? encodeURIComponent(to).replace("%40", "@") : "") + "?subject=" + encodeURIComponent("Extra work to OK - " + x.job) + "&body=" + encodeURIComponent(txt) : "sms:" + (isTel ? tel : "") + "?&body=" + encodeURIComponent(txt);
}
function extraForm(fj, arg){
  var delay = extraKind === "Delay";
  var h = head("Extra work or delay") + '<div class="f"><div class="seg" style="margin:6px 0 0">' + ["Extra work", "Delay"].map(function(s){ return '<button data-go="ekind" data-a="' + s + '|' + esc(arg) + '" class="' + (s === extraKind ? "on" : "") + '">' + s + '</button>'; }).join("") + '</div>' + jobPickHtml(fj) +
    (delay ? '<label>Why were you held up?</label><div class="opts" data-one id="f-cause">' + [["Inspection", "Waiting for inspection"], ["Utility hookup", "Waiting for utility hookup"], ["Other trade", "Other trade in the way"], ["Material late", "Material late"], ["Waiting on GC or info", "Waiting on GC or info"], ["Area not ready", "Area not ready"], ["Design change", "Drawings changed"], ["Weather", "Weather"], ["Other", "Other"]].map(function(c, i){ return '<button data-v="' + c[0] + '" class="' + (i === 0 ? "on" : "") + '">' + c[1] + '</button>'; }).join("") + '</div>' +
        '<div class="seg" style="margin:14px 0 0" id="f-type"><button class="on" data-v="Delay">Time lost</button><button data-v="Rework">Had to redo work</button></div>' +
        '<label for="f-note">What happened?</label><textarea id="f-note" placeholder="Example: Inspector didn’t show. 3 of us waited 2 hours, then moved to level 2."></textarea>' +
        '<label for="f-instead">What did the crew do instead?</label><input id="f-instead" placeholder="Example: pulled wire in corridor 2">'
      : '<label for="f-note">What extra work did you do?</label><textarea id="f-note" placeholder="Example: Moved 6 pot lights at the food court. The super asked, not on the drawings. 2 of us, 5 hours. Used 40 ft of 14/2."></textarea><div class="hint">' + ic("mic").replace("<svg", '<svg style="width:15px;height:15px;vertical-align:-3px"') + ' Tap the microphone on your keyboard and just talk: what, where, how many guys and hours, material, who asked.</div>' +
        '<label for="f-gcn">Is the GC there? He can OK it now (optional)</label><input id="f-gcn" maxlength="60" autocomplete="off" autocapitalize="words" placeholder="Print name"><div class="gcc" id="f-gca"><button type="button" data-v="approve" aria-pressed="false"><i></i>Approve</button><button type="button" data-v="decline" aria-pressed="false"><i></i>Decline</button></div><div class="hint">Not there? Tap Send, then text or email it to him on the next screen.</div>') +
    nameField() + '</div><div class="msg"></div><div class="foot"><button class="btn p" id="f-go">' + ic("send") + 'Send</button></div>';
  return { html: h, wire: function(root){ optWire(root); var fixing = !delay && REFIX ? REFIX : null; REFIX = null; var gca = root.querySelector("#f-gca"); if(gca) gca.querySelectorAll("button").forEach(function(b){ b.onclick = function(){ var was = b.classList.contains("on"); gca.querySelectorAll("button").forEach(function(x){ x.classList.remove("on"); x.setAttribute("aria-pressed", "false"); }); if(!was){ b.classList.add("on"); b.setAttribute("aria-pressed", "true"); } }; }); if(PREFILL && !delay){ root.querySelector("#f-note").value = PREFILL + "\n"; } PREFILL = null; var tp = root.querySelector("#f-type"); if(tp) tp.querySelectorAll("button").forEach(function(b){ b.onclick = function(){ tp.querySelectorAll("button").forEach(function(x){ x.classList.remove("on"); }); b.classList.add("on"); }; });
    root.querySelector("#f-go").onclick = function(){
      var btn = this, job = jobOf(root, fj), name = root.querySelector("#f-name").value.trim(), note = root.querySelector("#f-note").value.trim();
      if(!note) return msg(root, delay ? "Say what happened." : "Say what extra work you did.", false);
      if(!job) return msg(root, "Pick the job.", false);
      if(!name) return msg(root, "Add your name.", false);
      var gcn = delay ? "" : root.querySelector("#f-gcn").value.trim(), gon = delay ? null : root.querySelector("#f-gca .on"), gans = gon ? gon.getAttribute("data-v") : "", gct = delay ? "" : gcCode();
      if(gans && gcn.length < 2) return msg(root, "The GC needs to print his name.", false);
      if(gcn && !gans) return msg(root, "Tap Approve or Decline under the GC\u2019s name, or clear his name.", false);
      store("nxf_name", name); store("nxf_job", job); busy(btn, true, "Sending…");
      var req = delay ? post(H.delay, { action: "submit", type: tp.querySelector(".on").getAttribute("data-v"), cause: pick(root, "f-cause"), trade: "", note: note, instead: (root.querySelector("#f-instead").value || "").trim(), job: job, foreman: name })
                      : post(H.co, { job: job, foreman: name, note: note, photo_url: "", pm: pmOf(job), gct: gct, gc_name: gcn, gc_ans: gans });
      (DEMO ? Promise.resolve({ ok: true }) : req).then(function(d){ busy(btn, false); if(d && d.ok === false) throw 0;
        if(fixing && !DEMO) post(H.approve, { action: "resent", co: fixing.r[1], row: fixing.row }).catch(function(){});
        if(fixing){ fixing.r[13] = "Resent as a new extra"; }
        if(!SOLO) textOwner(delay ? "delay" : "extra", name, job);
        done(delay ? "The delay is on the job record with the date and the reason." + (SOLO ? "" : " The owner has it.") : SOLO ? "Your extra is logged. Approve it in Today to put it on the billing list." : "Sent. The owner or PM gets it now to approve. You’ll see it under Sent.", null, delay ? "" : gans ? '<div class="flag ' + (gans === "approve" ? "g" : "r") + '" style="margin:0 0 12px">' + (gans === "approve" ? "Approved" : "Declined") + ' by ' + esc(gcn) + '</div>' : (GCLAST = { t: gct, job: job }, gcBtns("last") + '<div style="height:12px"></div>')); })
        .catch(function(){ busy(btn, false); msg(root, "Didn’t send. Check your signal and tap Send again. Your note is still here.", false); });
    }; } };
}
/* Short order number: R + seconds since 2026 in base 36 + 2 random characters (8 characters, e.g. R1B4KQ7X) */
function oid(){ var t = Math.floor((Date.now() - Date.UTC(2026, 0, 1)) / 1000).toString(36).toUpperCase(); while(t.length < 5) t = "0" + t; return "R" + t + Math.random().toString(36).slice(2, 4).toUpperCase(); }
function partsForm(fj){
  var stores = M.stores, last = store("nxo_store");
  var h = head("Order parts") + '<div class="f">' + jobPickHtml(fj) +
    '<label for="f-need">What do you need?</label><textarea id="f-need" placeholder="Example: 12 four inch octagon boxes, 2 rolls 14/2 NMD90, 1 box red marettes"></textarea><div class="hint">Say it or type it. The app matches it to the store’s part numbers.</div>' +
    '<label>Store</label><div class="opts" data-one id="f-store">' + (stores.length ? stores.map(function(r, i){ var on = last ? r[0] === last : i === 0; return '<button class="' + (on ? "on" : "") + '" data-v="' + esc(r[0]) + '">' + esc(r[0]) + '</button>'; }).join("") : '<button class="on" data-v="">Usual store</button>') + '</div>' +
    '<label>Where should it go?</label><div class="opts" data-one id="f-del"><button class="on" data-v="Pick up">Pick up at the store</button><button data-v="Deliver to site">Deliver to the site</button><button data-v="Deliver to shop">Deliver to the shop</button></div>' +
    '<label>When?</label><div class="opts" data-one id="f-when"><button class="on" data-v="Today">Today</button><button data-v="Tomorrow">Tomorrow</button><button data-v="date">Pick a date</button></div><input id="f-date" type="date" style="display:none;margin-top:10px" min="' + today() + '">' +
    '<div class="hint" id="f-whint">You get a text as soon as the order is approved: PO and WO numbers, store and job.</div>' + nameField() +
    '<label for="f-cell">Your cell, for that text</label><input id="f-cell" type="tel" inputmode="tel" placeholder="780 555 0123" value="' + esc(store("nxf_cell")) + '"><div class="hint">Saved on this phone, so you type it once.</div></div><div class="msg"></div>' +
    '<div class="foot"><button class="btn p" id="f-go">' + ic("send") + (SOLO ? "Send to the store" : "Send for approval") + '</button></div>';
  return { html: h, wire: function(root){ optWire(root); var w = root.querySelector("#f-when"); w.onpick = function(b){ root.querySelector("#f-date").style.display = b.getAttribute("data-v") === "date" ? "block" : "none"; };
    root.querySelector("#f-go").onclick = function(){
      var btn = this, job = jobOf(root, fj), name = root.querySelector("#f-name").value.trim(), need = root.querySelector("#f-need").value.trim(), when = pick(root, "f-when"), st = pick(root, "f-store");
      if(when === "date"){ when = root.querySelector("#f-date").value; if(!when) return msg(root, "Pick the date.", false); }
      if(!need) return msg(root, "Say what parts you need.", false); if(!job) return msg(root, "Pick the job.", false); if(!name) return msg(root, "Add your name.", false);
      var cell = root.querySelector("#f-cell").value.trim(), id = oid(); store("nxf_cell", cell);
      store("nxf_name", name); store("nxf_job", job); store("nxo_store", st); busy(btn, true, "Matching your parts…");
      (DEMO ? Promise.resolve({ ok: true }) : post(H.parts, { action: "submit", oid: id, job: job, foreman: name, store: st, needed: when, delivery: pick(root, "f-del"), request: need, wo: "", pm: pmOf(job) })).then(function(d){ busy(btn, false); if(!d || d.ok === false) throw 0;
        if(when === "Today" && !SOLO) textOwner("parts", name, job);
        if(!DEMO && cell.replace(/\D/g, "").length >= 10) post(H.ocell, { name: name, cell: cell }).catch(function(){});
        done(SOLO ? "Your order is ready to check. Open it in Today and send it to the store." : (d.approver || "The office") + " has it. You’ll get the PO and WO numbers when it’s approved."); })
        .catch(function(){ busy(btn, false); msg(root, "Didn’t send. Check your signal and try again. Your list is still here.", false); });
    }; } };
}
/* photos: shrink to 1280 px JPEG */
function readPhotos(files, list, max, cb){ files.slice(0, max - list.length).forEach(function(f){ var img = new Image(), url = URL.createObjectURL(f);
  img.onload = function(){ if(list.length >= max){ URL.revokeObjectURL(url); return; } var s = Math.min(1, 1280 / Math.max(img.width, img.height)), c = document.createElement("canvas"); c.width = Math.round(img.width * s); c.height = Math.round(img.height * s);
    c.getContext("2d").drawImage(img, 0, 0, c.width, c.height); list.push({ data: c.toDataURL("image/jpeg", 0.6), note: "" }); URL.revokeObjectURL(url); cb(); };
  img.onerror = function(){ toast("A photo couldn’t be read. Try another."); }; img.src = url; }); }
function photoBlock(list){ return list.map(function(p, i){ return '<div class="ph"><img src="' + p.data + '" alt="Photo ' + (i + 1) + '"><div class="tx"><b>Photo ' + (i + 1) + '</b><textarea data-i="' + i + '" placeholder="What does this photo show? Parts, hours, how to do it, tricky spots, tools.">' + esc(p.note) + '</textarea><button class="rm" data-rm="' + i + '">Remove</button></div></div>'; }).join(""); }
function photoWire(root, list, max){
  var box = root.querySelector("#f-photos"), file = root.querySelector("#f-file");
  var redraw = function(){ box.innerHTML = photoBlock(list); box.querySelectorAll("textarea").forEach(function(t){ t.oninput = function(){ list[+t.getAttribute("data-i")].note = t.value; }; });
    box.querySelectorAll("[data-rm]").forEach(function(b){ b.onclick = function(e){ e.preventDefault(); list.splice(+b.getAttribute("data-rm"), 1); redraw(); }; });
    root.querySelector("#f-cam").innerHTML = ic("cam") + (list.length ? "Take another (" + list.length + " of " + max + ")" : "Take a photo");
    root.querySelector("#f-add").innerHTML = ic("file") + "From my photos"; };
  var cam = root.querySelector("#f-camf"), full = function(){ if(list.length >= max){ toast("That’s the most for one send."); return true; } };
  root.querySelector("#f-cam").onclick = function(e){ e.preventDefault(); if(!full()) cam.click(); };
  root.querySelector("#f-add").onclick = function(e){ e.preventDefault(); if(!full()) file.click(); };
  cam.onchange = function(){ readPhotos(Array.prototype.slice.call(cam.files || []), list, max, redraw); cam.value = ""; };
  file.onchange = function(){ readPhotos(Array.prototype.slice.call(file.files || []), list, max, redraw); file.value = ""; };
  redraw();
}
var PH = [];
function photosForm(fj){
  PH = [];
  var h = head("Job photos") + '<div class="f">' + jobPickHtml(fj) + '<label>Photos</label><div class="photos" id="f-photos"></div><div class="row2" style="margin-top:12px"><button class="addph" id="f-cam"></button><button class="addph" id="f-add"></button></div><input type="file" id="f-camf" accept="image/*" capture="environment" hidden><input type="file" id="f-file" accept="image/*" multiple hidden>' +
    '<div class="hint">Say what each photo shows. They go to the office by email with the job name: proof for extras, delays and close-out.</div>' + nameField() + '</div><div class="msg"></div>' +
    '<div class="foot"><button class="btn p" id="f-go">' + ic("send") + 'Send to the office</button></div>';
  return { html: h, wire: function(root){ photoWire(root, PH, 20);
    root.querySelector("#f-go").onclick = function(){ var btn = this, job = jobOf(root, fj), name = root.querySelector("#f-name").value.trim();
      if(!PH.length) return msg(root, "Add at least one photo.", false); if(!name) return msg(root, "Add your name.", false);
      store("nxf_name", name); busy(btn, true, "Sending…");
      (DEMO ? Promise.resolve({ ok: true }) : post(H.photos, { job: job, by: name, pm: pmOf(job), n: String(PH.length), photos: PH.map(function(p, i){ return (i + 1) + "~" + p.data.split(",")[1]; }).join(","), captions: PH.map(function(p){ return (p.note || "").replace(/\|/g, "/"); }).join("|") }))
        .then(function(d){ busy(btn, false); if(!d || d.ok === false) throw 0; done("Sent. The office has the photos for " + job + "."); })
        .catch(function(){ busy(btn, false); msg(root, "Didn’t send. Check your signal and try again.", false); });
    }; } };
}
function walkForm(){
  PH = [];
  var h = head("Start a quote") + '<div class="f"><label for="q-cust">Customer</label><input id="q-cust" placeholder="Name or company"><label for="q-addr">Site address</label><input id="q-addr" placeholder="Street, town"><label for="q-email">Customer email (for the quote)</label><input id="q-email" type="email" placeholder="optional">' +
    '<label for="q-kind">What kind of job?</label><input id="q-kind" placeholder="Example: panel upgrade, hot tub, basement reno">' +
    '<label>Photos</label><div class="photos" id="f-photos"></div><div class="row2" style="margin-top:12px"><button class="addph" id="f-cam"></button><button class="addph" id="f-add"></button></div><input type="file" id="f-camf" accept="image/*" capture="environment" hidden><input type="file" id="f-file" accept="image/*" multiple hidden>' +
    '<div class="hint">Under each photo, say what it shows: parts, hours, how to do it, tricky spots, tools.</div>' +
    '<label for="q-need">Anything else? (optional)</label><textarea id="q-need" style="min-height:80px" placeholder="Example: customer wants it done before Christmas"></textarea>' + nameField() + '</div><div class="msg"></div>' +
    '<div class="foot"><button class="btn p" id="f-go">' + ic("send") + (ROLE === "owner" ? "Make my quote draft" : "Send for a quote") + '</button></div>';
  return { html: h, wire: function(root){ photoWire(root, PH, 20);
    root.querySelector("#f-go").onclick = function(){ var btn = this, cust = root.querySelector("#q-cust").value.trim(), name = root.querySelector("#f-name").value.trim();
      var caps = PH.map(function(p, i){ return p.note ? "Photo " + (i + 1) + ": " + p.note : ""; }).filter(Boolean).join(" | ");
      var need = [root.querySelector("#q-kind").value.trim(), caps, root.querySelector("#q-need").value.trim()].filter(Boolean).join(" | ");
      if(!cust) return msg(root, "Add the customer.", false); if(!need) return msg(root, "Add a photo with a note, or say what the job is.", false); if(!name) return msg(root, "Add your name.", false);
      store("nxf_name", name); busy(btn, true, "Sending…");
      (DEMO ? Promise.resolve({ ok: true }) : post(H.quote, { action: "submit", customer: cust, address: root.querySelector("#q-addr").value.trim(), kind: root.querySelector("#q-kind").value.trim(), need: need, measure: "", email: root.querySelector("#q-email").value.trim(), by: name, n: String(PH.length),
        photos: PH.map(function(p, i){ return (i + 1) + "~" + p.data.split(",")[1]; }).join(","), captions: PH.map(function(p){ return (p.note || "").replace(/\|/g, "/"); }).join("|") }))
        .then(function(d){ busy(btn, false); if(!d || d.ok === false) throw 0; if(ROLE === "field") textOwner("quote", name, cust);
          done(ROLE === "owner" ? "Your quote draft is being written. It shows under Money › Quotes in about a minute." : "Sent to the office. They’ll price it and send the quote."); })
        .catch(function(){ busy(btn, false); msg(root, "Didn’t send. Check your signal and try again. Your photos are still here.", false); });
    }; } };
}
function nextInv(){ var y = new Date().getFullYear(), n = 0; M.inv.forEach(function(o){ var m = String(o.r[0]).match(/^INV-(\d{4})-(\d+)$/); if(m && +m[1] === y) n = Math.max(n, +m[2]); }); return "INV-" + y + "-" + ("00" + (n + 1)).slice(-3); }
function invoiceForm(fj){
  var h = head("Track an invoice") + '<div class="f"><div class="hint" style="margin-top:8px">After you send an invoice from QuickBooks, Excel or paper, add it here. The app starts the payment clock and reminds you.</div>' +
    '<button class="addph" id="i-scan" style="width:100%;margin-top:12px">' + ic("cam") + 'Take a photo or attach the PDF</button><input type="file" id="i-f" accept="image/*,application/pdf" hidden><div class="hint">The app reads the invoice #, date, amount and PO for you. Check them before you save.</div><div class="flag g" id="i-read" style="display:none">Read from your invoice. Check the numbers before you save.</div>' + jobPickHtml(fj) +
    '<div class="row2"><div><label for="i-cu">Customer or GC</label><input id="i-cu"></div><div><label for="i-ce">Their accounts email</label><input id="i-ce" type="email"></div></div>' +
    '<label for="i-in">Invoice #</label><input id="i-in" value="' + esc(nextInv()) + '"><label for="i-ds">Date sent</label><input id="i-ds" type="date" value="' + today() + '">' +
    '<div class="row2"><div><label for="i-am">Amount before GST</label><input id="i-am" inputmode="decimal" placeholder="0.00"></div><div><label for="i-hb">Holdback %</label><input id="i-hb" inputmode="decimal" value="' + esc(gp(1, 10)) + '"></div></div>' +
    '<label for="i-du">Payment due</label><input id="i-du" type="date"><div class="hint">Set to ' + esc(gp(0, 35)) + ' days after the date sent (your setting). Change it if your contract says otherwise.</div>' +
    '<div class="block" style="margin-top:14px;padding:6px 16px"><div class="kv"><span>GST ' + GST + '%</span><b id="t-g">$0.00</b></div><div class="kv"><span>Holdback kept back</span><b id="t-h">$0.00</b></div><div class="kv"><span style="color:var(--ink);font-weight:800">Invoice total</span><b id="t-t" style="font-size:18px">$0.00</b></div></div>' +
    '<label>Is it a proper invoice?</label><div class="block" style="padding:4px 14px" id="i-chk">' + ["The date it was sent", "Your company name and address", "The project, PO or contract #", "The period the work covers", "What was done and the amount, with GST"].map(function(t, i){ return '<label class="cond" style="margin:0;font-weight:700"><input type="checkbox" id="c' + i + '" style="width:22px;height:22px;accent-color:var(--accent)"><span>' + t + '</span></label>'; }).join("") + '</div><div class="hint">The prompt payment clock only starts on a proper invoice.</div>' +
    '<label for="i-no">Notes (only you see these)</label><input id="i-no"></div><div class="msg"></div><div class="foot"><button class="btn p" id="f-go">Save invoice</button></div>';
  return { html: h, wire: function(root){ optWire(root);
    var $ = function(id){ return root.querySelector("#" + id); };
    var calc = function(){ var a = num($("i-am").value), g = a * GST / 100, hb = a * num($("i-hb").value) / 100; $("t-g").textContent = money2(g); $("t-h").textContent = money2(hb); $("t-t").textContent = money2(a + g);
      return { a: Math.round(a * 100) / 100, g: Math.round(g * 100) / 100, h: Math.round(hb * 100) / 100, t: Math.round((a + g) * 100) / 100 }; };
    var due = function(){ $("i-du").value = addDays($("i-ds").value, gp(0, 35)); };
    var fillJob = function(name){ var j = jobByName(name); if(j){ if(!$("i-cu").value) $("i-cu").value = j.r[2] || ""; if(!$("i-ce").value) $("i-ce").value = j.r[3] || ""; } };
    var jp = root.querySelector("#f-job"); if(jp) jp.onpick = function(b){ $("i-cu").value = ""; $("i-ce").value = ""; fillJob(b.getAttribute("data-v")); };
    fillJob(jobOf(root, fj)); $("i-ds").onchange = due; root.oninput = calc; due(); calc();
    $("i-scan").onclick = function(e){ e.preventDefault(); $("i-f").click(); };
    $("i-f").onchange = function(){ var f = this.files[0], btn = $("i-scan"); if(!f) return; btn.textContent = /pdf/i.test(f.type) ? "Reading the PDF…" : "Reading the photo… (about 10 seconds)";
      (DEMO ? Promise.resolve({ ok: true, read: { invoice: "INV-2026-048", po: "PO-55102", date: today(), amount: "6450.00", holdback_pct: "10", customer: "" } }) : docPayload(f).then(function(pl){ pl.kind = "invoice"; return post(H.read, pl); }))
        .then(function(d){ if(!d || !d.ok || !d.read) throw 0; var x = d.read;
          if(x.invoice) $("i-in").value = x.invoice; if(/^\d{4}-\d{2}-\d{2}$/.test(x.date || "")){ $("i-ds").value = x.date; due(); }
          if(x.customer) $("i-cu").value = x.customer; if(/@/.test(x.email || "")) $("i-ce").value = x.email;
          if(num(x.amount)) $("i-am").value = num(x.amount).toFixed(2); if(x.holdback_pct !== "" && x.holdback_pct != null) $("i-hb").value = num(x.holdback_pct);
          if(x.po) $("i-no").value = "PO " + x.po; calc(); $("i-read").style.display = "block"; btn.innerHTML = ic("cam") + "Read another invoice"; })
        .catch(function(){ btn.innerHTML = ic("cam") + "Take a photo or attach the PDF"; msg(root, "Couldn\u2019t read that invoice. Type the numbers instead.", false); }); };
    $("f-go").onclick = function(){ var btn = this, c = calc(), jn = jobOf(root, fj), j = jobByName(jn);
      if(!c.a) return msg(root, "Add the amount.", false); if(!$("i-cu").value.trim()) return msg(root, "Add the customer.", false);
      var miss = [0,1,2,3,4].filter(function(i){ return !$("c" + i).checked; }).length;
      var v = [$("i-in").value.trim(), $("i-ds").value, j ? (j.r[0] || j.r[1]) : jn, $("i-cu").value.trim(), $("i-ce").value.trim(), c.a, c.g, c.t, num($("i-hb").value), c.h, $("i-du").value, "Sent", "", "", "", "", "", (miss ? "[not a proper invoice: " + miss + " missing] " : "") + $("i-no").value.trim(), c.h > 0 ? "Held" : "", ""];
      busy(btn, true, "Saving…");
      invSave("Invoices!A1:T1", [v], true).then(function(d){ busy(btn, false); if(!d || d.ok === false) throw 0; done("Saved " + v[0] + "." + (miss ? " Fix the missing items on the invoice so the payment clock counts." : " The payment clock has started.")); })
        .catch(function(){ busy(btn, false); msg(root, "Didn’t save. Check your signal and try again.", false); });
    }; } };
}

/* ============================================================
   FOREMAN SCREENS
   ============================================================ */
TABS.fjobs = function(){
  var list = activeJobs(), last = store("nxf_job");
  var h = bigTitle("My jobs", { pre: M.company }) + '<div style="height:12px"></div>' + card(list.map(function(o){ return item({ go: "job", a: o.row, av: initials(o.r[2] || o.r[1]), c: "g", t: o.r[1], s: o.r[2] || o.r[0], chip: o.r[1] === last ? "Last used" : "", cc: "g" }); }), "No jobs yet. The office adds them.") +
    '<div class="note">Tap a job, then pick what you need. Or tap the green + from anywhere.</div>';
  return { html: h };
};
TABS.sent = function(){
  var me = store("nxf_name").toLowerCase(), mine = function(n){ return !me || String(n || "").toLowerCase().indexOf(me) >= 0; }, out = [];
  M.extras.forEach(function(o){ if(mine(o.r[3])) out.push([o.r[0], "extra", o.r[4] || "Extra work", o.r[2], o.r[13], o.r[20], o.r[21] && !o.r[20] && !/declin|resent|sent back/i.test(o.r[13]) ? o.row : 0]); });
  M.delays.forEach(function(o){ if(mine(o.r[2])) out.push([o.r[0], "delay", (o.r[3] || "Delay") + (o.r[4] ? " · " + o.r[4] : ""), o.r[1], "Logged"]); });
  M.orders.forEach(function(o){ if(mine(o.r[4])) out.push([String(o.r[1]).slice(0, 10), "parts", "Parts · " + (o.r[6] || ""), o.r[3], o.r[2] + (o.r[10] ? " · " + poWo(o.r) : ""), "", 0, poWo(o.r)]); });
  out.sort(function(a, b){ return String(b[0]).localeCompare(String(a[0])); });
  var st = function(s){ return /approved|sent to|ordered|^po|billed/i.test(s) ? ["g", "Approved"] : /declin/i.test(s) ? ["r", "Declined"] : /resent/i.test(s) ? ["n", "Fixed and resent"] : /sent back/i.test(s) ? ["a", "Sent back: fix it"] : /pending/i.test(s) ? ["a", "Waiting for OK"] : ["n", s || "Logged"]; };
  var h = bigTitle("Sent", { p: me ? "What you sent and where it’s at" : "Everything the crew sent" }) + '<div style="height:12px"></div>' + (out.length ? '<div class="wrap"><div class="card">' + out.slice(0, 60).map(function(x){ var k = KIND[x[1]] || KIND.extra, s = st(x[4]);
    var w = /sent back/i.test(x[4]) && !/resent/i.test(x[4]) ? whyOf(x[4]) : "";
    return '<div class="item tall"><span class="av ' + k[1] + '">' + ic(k[0]) + '</span><span class="it"><b>' + esc(x[2]) + '</b><span class="sl"><span class="chip ' + s[0] + '">' + esc(s[1]) + '</span>' + esc([x[3], x[7], nice(x[0])].filter(Boolean).join(" · ")) + '</span>' + (w ? '<span class="why">' + esc(w) + '</span>' : '') + (x[5] ? '<span class="gcl ' + (/^declin/i.test(x[5]) ? "r" : "g") + '">GC: ' + esc(x[5]) + '</span>' : x[6] ? '<button class="linkb gcl" data-go="gcsheet" data-a="' + x[6] + '">Get the GC\u2019s OK</button>' : '') + '</span></div>'; }).join("") + '</div></div>' : '<div class="wrap"><div class="empty">Nothing sent yet.</div></div>');
  return { html: h };
};

/* ============================================================
   ACTIONS
   ============================================================ */
var ACT = {
  tab: function(t){ goTab(t); }, more: moreSheet, page: function(n){ push(page, n); },
  job: function(r){ push(jobHub, r); }, extra: function(r){ push(extraView, r); }, order: function(r){ push(orderView, r); }, delay: function(r){ push(delayView, r); },
  call: function(r){ push(callView, r); }, psub: function(r){ push(subPaperView, r); }, store: function(r){ push(storeView, r); }, rates: function(){ push(ratesView); }, jrep: function(r){ push(jobReport, r); }, mrep: function(r){ if(S.stack.length && S.stack[S.stack.length - 1].fn === moneyReport){ replaceTop(moneyReport, r); } else push(moneyReport, r); }, ptix: function(r){ push(ticketView, r); }, pown: function(r){ push(ownPaperView, r); }, bid: function(r){ push(bidView, r); }, inv: function(r){ push(invView, r); }, quote: function(r){ push(quoteView, r); },
  dnotice: function(row){ var o = M.delays.filter(function(x){ return x.row === +row; })[0], r = o.r, j = jobByName(r[1]);
    var txt = "Hello,\n\nThis is a delay notice from " + M.company + " for " + r[1] + ".\n\nDate: " + r[0] + "\n" + (r[7] ? "Area: " + r[7] + "\n" : "") + "Type: " + r[3] + " - " + r[4] + (r[5] && r[5] !== "Not stated" ? " (" + r[5] + ")" : "") + "\nWhat happened: " + r[6] + "\nImpact: " + r[8] + " worker(s), " + r[9] + " person-hours.\n" + (r[10] && r[10] !== "Not stated" ? "What our crew did instead: " + r[10] + "\n" : "") + "\nWe are logging this so the cause can be addressed at the next meeting and to keep our schedule and costs on record. Please let us know if you need anything else.\n\nThank you,\n" + M.company;
    openSheet('<h3>Delay notice to the GC</h3><div class="f" style="padding:0"><label for="n-to" style="margin-top:4px">GC email</label><input id="n-to" type="email" value="' + esc(store("nx_gc_" + r[1]) || (j && j.r[3]) || "") + '"><label for="n-sub">Subject</label><input id="n-sub" value="' + esc("Delay notice - " + r[1] + " - " + r[0]) + '"><label for="n-msg">Message (change anything)</label><textarea id="n-msg" style="min-height:220px">' + esc(txt) + '</textarea></div><div class="hint" style="margin:8px 4px 0">Your own email opens with this message ready. Tap Send there.</div><div style="margin-top:14px"><button class="btn p" id="n-go">' + ic("mail") + 'Open in my email</button></div><div class="msg" style="margin:12px 0 0"></div>', function(sh){
      sh.querySelector("#n-go").onclick = function(){ var to = sh.querySelector("#n-to").value.trim(); if(!/@/.test(to)) return msg(sh, "Add the GC\u2019s email first.", false); store("nx_gc_" + r[1], to); this.disabled = true;
        var href = mailHref(to, sh.querySelector("#n-sub").value.trim(), sh.querySelector("#n-msg").value), again = '<a class="btn s" href="' + esc(href) + '">' + ic("mail") + 'Open the email again</a><div style="height:10px"></div>';
        var go = DEMO ? Promise.resolve({ ok: true }) : post(H.delay, { action: "notice", own: "1", row: o.row, to: to });
        location.href = href; closeSheet();
        go.then(function(d){ if(!d || !d.ok) throw 0; done("Your email opened with the notice for " + to + ". Tap Send there if you haven\u2019t yet.", null, again); })
          .catch(function(){ done("Your email opened with the notice, but the app couldn\u2019t mark this delay as sent. Check your signal.", null, again); }); }; }); },
  custs: function(){ push(custsView); }, qstore: function(r){ storeSheet(r); }, closed: function(){ push(closedView); },
  jseg: function(s){ jobSeg = s; draw(); },
  jfilter: function(a){ var p = a.split("|"); JF[p[0]] = JF[p[0]] === p[1] ? "" : p[1]; JMORE[p[0]] = false; draw(); }, jmore: function(id){ JMORE[id] = true; draw(); }, xfilter: function(k){ XF = XF === k ? "" : k; draw(); },
  gcask: function(a, btn){ var i = a.indexOf("|"); gcAsk(a.slice(0, i), gcFrom(a.slice(i + 1)), btn); }, gcpick: function(a, btn){ gcPick(btn); }, qpaper: function(q){ push(quotePaper, q); }, ocopy: function(){ try { navigator.clipboard.writeText(ORDERTXT).then(function(){ toast("Copied. Paste it in your email."); }, function(){ toast("Couldn\u2019t copy on this phone."); }); } catch(e){ toast("Couldn\u2019t copy on this phone."); } },
  gcsheet: function(row){ var o = M.extras.filter(function(x){ return x.row === +row; })[0]; openSheet('<h3>Get the GC\u2019s OK</h3><div class="hint" style="margin:0 0 12px">' + esc(o.r[4] || "Extra work") + '</div>' + gcBtns("row|" + row)); },
  refix: function(a){ var p = a.split("|"), o = M.extras.filter(function(x){ return x.row === +p[1]; })[0]; PREFILL = o ? (o.r[4] || "") : null; REFIX = o || null; extraKind = "Extra work"; push(form, "extra|" + p[0]); }, mseg: function(s){ monSeg = s; draw(); }, bseg: function(s){ bidSeg = s; draw(); },
  cday: function(d){ calD = +d; draw(); }, cmon: function(n){ calM += +n; if(calM < 0){ calM = 11; calY--; } if(calM > 11){ calM = 0; calY++; } var now = new Date(); calD = (calY === now.getFullYear() && calM === now.getMonth()) ? now.getDate() : 1; draw(); },
  form: function(a){ extraKind = "Extra work"; push(form, a); },
  ekind: function(a){ var p = a.split("|"); extraKind = p[0]; replaceTop(form, p.slice(1).join("|")); },
  xapprove: function(r){ xDecide(r, "approve"); }, xback: function(r){ xDecide(r, "sendback"); }, xdecline: function(r){ xDecide(r, "decline"); },
  xgo: function(a, btn){ var p = a.split("|"), action = p[0], row = +p[1], o = M.extras.filter(function(x){ return x.row === row; })[0], why = sheet.querySelector("#s-why"), mat = sheet.querySelector("#s-mat");
    if(why && !why.value.trim()) return msg(sheet, "Add a short note first.", false);
    btn.disabled = true;
    (DEMO ? Promise.resolve({ ok: true }) : post(H.approve, { co: o.r[1], row: row, action: action, material: action === "approve" ? num(mat && mat.value).toFixed(2) : "0", by: M.approver, reason: why ? why.value.trim() : "" })).then(function(d){
      btn.disabled = false; closeSheet();
      if(d && d.already){ done("Already handled: " + d.status); return; }
      if(!d || !d.ok) throw 0;
      done(action === "approve" ? "Approved. It’s on the billing list and the office was told." : action === "sendback" ? "Sent back to " + (o.r[3] || "the foreman") + " with your note." : "Declined.");
    }).catch(function(){ btn.disabled = false; msg(sheet, "Didn’t go through. Try again.", false); }); },
  bdec: function(a){ var p = a.split("|"), dec = p[0], row = +p[1], o = M.bids.filter(function(x){ return x.row === row; })[0];
    (DEMO ? Promise.resolve({ ok: true }) : post(H.bids, { action: "decide", row: row, title: o.r[3] || "", decision: dec, by: M.approver })).then(function(d){ if(!d || !d.ok) throw 0; o.r[10] = dec + " - " + M.approver;
      done(dec === "Bid" ? "Saved under Find work › Bidding. Bid on the posting site; the link is on the job." : "Deleted. It won’t show again."); }).catch(function(){ toast("Didn’t go through. Try again."); }); },
  ipaid: function(row){ var o = M.inv.filter(function(x){ return x.row === +row; })[0], r = o.r;
    openSheet('<h3>I got paid</h3><div class="f" style="padding:0"><div class="row2"><div><label for="s-am" style="margin-top:4px">Amount received</label><input id="s-am" inputmode="decimal" value="' + owing(r).toFixed(2) + '"></div><div><label for="s-dt" style="margin-top:4px">Date</label><input id="s-dt" type="date" value="' + today() + '"></div></div></div><div style="margin-top:16px"><button class="btn p" id="s-go">Save payment</button></div><div class="msg" style="margin:12px 0 0"></div>', function(sh){
      sh.querySelector("#s-go").onclick = function(){ var amt = num(sh.querySelector("#s-am").value), all = num(r[13]) + amt, st = all >= num(r[7]) - 0.01 ? "Paid" : "Part paid", dt = sh.querySelector("#s-dt").value;
        if(!amt) return msg(sh, "Add the amount you received.", false); this.disabled = true;
        invSave("Invoices!L" + row + ":N" + row, [[st, dt, Math.round(all * 100) / 100]]).then(function(d){ if(!d || d.ok === false) throw 0; closeSheet(); r[11] = st; r[12] = dt; r[13] = all;
          done(st === "Paid" ? "Marked paid." + (hbHeld(r) ? " The holdback stays on the list until it comes in." : "") : "Saved. " + money2(num(r[7]) - all) + " still owing."); }).catch(function(){ msg(sh, "Didn’t go through. Try again.", false); }); }; }); },
  iremind: function(row){ var o = M.inv.filter(function(x){ return x.row === +row; })[0], r = o.r;
    var t = String(gp(6, "Hi [name], just a friendly reminder that invoice [invoice] for [project] ([amount]) was due on [due]. Could you let me know when we can expect payment? Thank you."))
      .replace(/\[name\]/g, r[3]).replace(/\[invoice\]/g, r[0]).replace(/\[project\]/g, r[2]).replace(/\[amount\]/g, money2(owing(r))).replace(/\[due\]/g, nice(r[10])) + "\n\n" + M.company;
    var href = "mailto:" + encodeURIComponent(r[4] || "") + "?subject=" + encodeURIComponent("Invoice " + r[0] + " - payment reminder") + "&body=" + encodeURIComponent(t);
    openSheet('<h3>Send a reminder</h3><div class="flag b" style="margin-top:0">This opens the reminder in <b>your own email app</b>, from your address. Read it, change anything, then press Send there.</div><div class="block" style="margin-top:12px;white-space:pre-wrap;font-size:14.5px;line-height:1.5;box-shadow:inset 0 0 0 1.5px var(--line)">' + esc(t) + '</div><a class="btn p" style="margin-top:14px" id="s-op" href="' + esc(href) + '">' + ic("mail") + 'Open in my email</a>', function(sh){
      sh.querySelector("#s-op").onclick = function(){ invSave("Invoices!O" + row, [[today()]]); r[14] = today(); setTimeout(closeSheet, 400); }; }); },
  ifinish: function(row){ var o = M.inv.filter(function(x){ return x.row === +row; })[0], r = o.r;
    openSheet('<h3>When did your work finish?</h3><div class="f" style="padding:0"><label for="s-dt" style="margin-top:4px">Last day of work on this project</label><input id="s-dt" type="date" value="' + esc(r[15] || today()) + '"><div class="hint">Sets your lien deadline (' + esc(gp(2, 60)) + ' days later) and when to ask for the holdback (' + esc(gp(4, 60)) + ' days later).</div></div><div style="margin-top:16px"><button class="btn p" id="s-go">Save</button></div><div class="msg" style="margin:12px 0 0"></div>', function(sh){
      sh.querySelector("#s-go").onclick = function(){ var f = sh.querySelector("#s-dt").value, ld = addDays(f, gp(2, 60)), hd = num(r[9]) > 0 ? addDays(f, gp(4, 60)) : "";
        invSave("Invoices!P" + row + ":Q" + row, [[f, ld]]).then(function(d){ if(!d || d.ok === false) throw 0; return hd ? invSave("Invoices!T" + row, [[hd]]) : null; }).then(function(){ closeSheet(); r[15] = f; r[16] = ld; if(hd) r[19] = hd;
          done("Saved. Lien deadline " + nice(ld) + (hd ? ", ask for the holdback on " + nice(hd) : "") + "."); }).catch(function(){ msg(sh, "Didn’t go through. Try again.", false); }); }; }); },
  ihb: function(row){ var o = M.inv.filter(function(x){ return x.row === +row; })[0];
    openSheet('<h3>Holdback came in</h3><p class="hint" style="margin:0 4px">Marks the ' + money2(o.r[9]) + ' holdback as paid. The invoice moves to Paid and closed.</p><div style="margin-top:16px"><button class="btn p" id="s-go">Yes, it came in</button></div>', function(sh){
      sh.querySelector("#s-go").onclick = function(){ invSave("Invoices!S" + row, [["Paid"]]).then(function(d){ if(!d || d.ok === false) throw 0; closeSheet(); o.r[18] = "Paid"; done("Holdback marked paid."); }).catch(function(){ toast("Didn’t go through. Try again."); }); }; }); }
};

/* ============================================================
   START
   ============================================================ */
function reload(){ if(DEMO) return; load(true); }
/* No signal: show the last data with a banner; sending still says "check your signal" and keeps what was typed */
function offline(on, at){ var b = document.getElementById("offbar");
  if(!on){ if(b) b.remove(); document.body.classList.remove("off"); return; }
  if(!b){ b = document.createElement("div"); b.id = "offbar"; b.className = "offbar"; document.body.appendChild(b); }
  var t = new Date(at || Date.now()); b.textContent = "No signal: showing what was loaded " + (t.toDateString() === new Date().toDateString() ? "at " : MON[t.getMonth()] + " " + t.getDate() + ", ") + t.toLocaleTimeString([], { hour: "numeric", minute: "2-digit" }) + ". Sending works when you’re back online.";
  document.body.classList.add("off"); }
function load(quiet){
  if(ROLE === "owner" && !KEY && !DEMO){ app.innerHTML = '<div class="loading">This link is missing its key. Open the app from your Nexora link once, then add it to your home screen.</div>'; return; }
  if(!quiet && !M) app.innerHTML = '<div class="loading">Loading…</div>';
  var go = DEMO ? Promise.resolve(window.NX_DEMO_DATA(ROLE)) : post(H.load, { action: ROLE === "owner" ? "load" : "field" });
  var LK = "nx_last_" + C.slug + "_" + ROLE;
  go = go.then(function(d){ if(d && d.ok && !DEMO){ try { localStorage.setItem(LK, JSON.stringify({ at: Date.now(), d: d })); } catch(e){} } offline(false); return d; })
    .catch(function(err){ var c = null; try { c = JSON.parse(localStorage.getItem(LK) || "null"); } catch(e){} if(c && c.d){ offline(true, c.at); return c.d; } throw err; });
  go.then(function(d){
    if(!d || !d.ok){ app.innerHTML = '<div class="loading">This link is not valid any more. Ask Nexora for a new one.</div>'; return; }
    M = ROLE === "owner" ? buildOwner(d.ranges || []) : buildField(d.ranges || []);
    if(ROLE === "field"){ M.inv = []; M.bids = []; M.subs = []; M.paper = []; M.tickets = []; M.quotes = []; }
    window.NX_BIDS = { rows: [], hook1: H.bids, hook2: H.jd, client: C.slug, key: KEY, demo: DEMO };
    if(ROLE === "owner"){ var rows = []; M.bids.forEach(function(o){ rows[o.row - 2] = o.r; }); window.NX_BIDS.rows = rows; }
    draw();
  }).catch(function(){ if(!M) app.innerHTML = '<div class="loading">No signal, and nothing saved on this phone yet. Open the app once with signal; after that it also opens without it.</div>'; });
}
window.NXAPP = { start: function(role){
  ROLE = role; SOLO = role === "owner" && C.size === "solo"; S.tab = role === "owner" ? "today" : "fjobs";
  app = document.getElementById("app"); tabsEl = document.getElementById("tabs"); shade = document.getElementById("shade"); sheet = document.getElementById("sheet");
  shade.onclick = closeSheet;
  if("serviceWorker" in navigator && !DEMO){ try { navigator.serviceWorker.register("/sw.js", { scope: "/" }).then(function(){ return navigator.serviceWorker.ready; }).then(function(){ setTimeout(function(){ var u = [location.href].concat([].map.call(document.querySelectorAll("script[src],link[rel=stylesheet],link[rel=manifest]"), function(e){ return e.src || e.href; })); u.forEach(function(x){ fetch(x, { credentials: "same-origin" }).catch(function(){}); }); }, 1500); }).catch(function(){}); } catch(e){} }
  window.addEventListener("online", function(){ if(document.body.classList.contains("off")) load(true); });
  window.addEventListener("popstate", function(){ if(S.stack.length){ S.stack.pop(); draw(); } });
  try { localStorage.setItem("nx_hub", (location.pathname.split("/").pop() || location.pathname) + (KEY && role === "owner" ? "?k=" + encodeURIComponent(KEY) : "")); } catch(e){}
  load();
  document.addEventListener("visibilitychange", function(){ if(!document.hidden && M && !S.stack.length) reload(); });
} };
})();
