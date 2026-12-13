/* Nexora app helpers shared by every screen. */
(function(){
  var NX = window.NX = {};
  var q = new URLSearchParams(location.search);
  NX.q = q;
  NX.DEMO = q.get("demo") === "1";
  NX.KEY = q.get("k") || "";
  try { if(NX.KEY) localStorage.setItem("nx_k", NX.KEY); else NX.KEY = localStorage.getItem("nx_k") || ""; } catch(e){}
  NX.$ = function(id){ return document.getElementById(id); };
  NX.esc = function(s){ return String(s == null ? "" : s).replace(/[&<>"']/g, function(c){ return {"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]; }); };
  NX.num = function(v){ var n = parseFloat(String(v == null ? "" : v).replace(/[^0-9.\-]/g, "")); return isNaN(n) ? 0 : n; };
  NX.money = function(n){ return "$" + NX.num(n).toLocaleString("en-CA", { minimumFractionDigits: 2, maximumFractionDigits: 2 }); };
  NX.ymd = function(d){ return d.getFullYear() + "-" + ("0" + (d.getMonth()+1)).slice(-2) + "-" + ("0" + d.getDate()).slice(-2); };
  NX.today = function(){ return NX.ymd(new Date()); };
  NX.pd = function(s){ var m = String(s || "").match(/(\d{4})-(\d{1,2})-(\d{1,2})/); return m ? new Date(+m[1], +m[2]-1, +m[3]) : null; };
  NX.addDays = function(s, n){ var d = NX.pd(s); if(!d) return ""; d.setDate(d.getDate() + NX.num(n)); return NX.ymd(d); };
  NX.days = function(s){ var d = NX.pd(s); if(!d) return null; return Math.round((d - NX.pd(NX.today())) / 86400000); };
  var MON = ["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"];
  /* "Dec 20" (adds the year when it is not this year) */
  NX.nice = function(s){ var d = NX.pd(s); if(!d) return s || ""; return MON[d.getMonth()] + " " + d.getDate() + (d.getFullYear() !== new Date().getFullYear() ? ", " + d.getFullYear() : ""); };
  NX.round = function(n){ return "$" + Math.round(NX.num(n)).toLocaleString("en-CA"); };
  NX.pad = function(r, n){ var v = []; for(var i = 0; i < n; i++) v[i] = r && r[i] != null ? r[i] : ""; return v; };
  NX.plural = function(n, w){ return n + " " + w + (n === 1 ? "" : "s"); };
  NX.initials = function(s){ return String(s || "").split(/\s+/).filter(function(w){ return /[A-Za-z]/.test(w); }).slice(0,2).map(function(w){ return w[0]; }).join("").toUpperCase() || "··"; };
  NX.icon = function(p){ return '<svg viewBox="0 0 24 24">' + p + '</svg>'; };
  NX.CHEV = '<svg class="chev" viewBox="0 0 24 24"><path d="M9 6l6 6-6 6"/></svg>';
  NX.ICONS = {
    back: '<path d="M15 6l-6 6 6 6"/>',
    plus: '<path d="M12 5v14M5 12h14"/>',
    money: '<path d="M12 2v20M17 6H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"/>',
    check: '<path d="M5 12l5 5 9-10"/>',
    cart: '<path d="M3 7h18l-2 12H5z"/><path d="M8 7V5a4 4 0 0 1 8 0v2"/>',
    camera: '<path d="M4 8h3l2-3h6l2 3h3v11H4z"/><circle cx="12" cy="13" r="3.5"/>',
    doc: '<path d="M14 3H6a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V9z"/><path d="M14 3v6h6"/>',
    search: '<circle cx="11" cy="11" r="7"/><path d="M21 21l-4.3-4.3"/>',
    phone: '<path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2"/>',
    people: '<circle cx="9" cy="8" r="3.5"/><path d="M2.5 20a6.5 6.5 0 0 1 13 0"/><path d="M16 4.5a3.5 3.5 0 0 1 0 7M18 14a6 6 0 0 1 3.5 6"/>',
    shield: '<path d="M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z"/><path d="M8.5 12l2.5 2.5 4.5-5"/>',
    house: '<path d="M3 21h18M5 21V8l7-5 7 5v13M9 21v-6h6v6"/>',
    clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
    wrench: '<path d="M14.5 5.5a4 4 0 0 0-5 5L4 16l4 4 5.5-5.5a4 4 0 0 0 5-5l-2.5 2.5-2.5-.5-.5-2.5z"/>',
    quote: '<path d="M4 4h16v16H4z"/><path d="M8 9h8M8 13h8M8 17h5"/>',
    hire: '<circle cx="10" cy="8" r="3.5"/><path d="M3.5 20a6.5 6.5 0 0 1 13 0"/><path d="M19 8v6M16 11h6"/>'
  };

  /* send to a Make webhook; owner pages add the key */
  NX.post = function(hook, data, client){ var b = new URLSearchParams(data); if(client) b.set("client", client); if(NX.KEY && !b.has("k")) b.set("k", NX.KEY);
    return fetch(hook, { method: "POST", body: b }).then(function(r){ return r.json().catch(function(){ return { ok: false }; }); }); };
  NX.msg = function(el, text, good){ el.textContent = text; el.className = "msg on " + (good ? "good" : "bad"); };

  /* home link: the hub this person came from */
  NX.home = function(){ var h; try { h = localStorage.getItem("nx_hub"); } catch(e){} return h || "./"; };
  NX.setHub = function(withKey){ try { localStorage.setItem("nx_hub", location.pathname.split("/").pop() + (withKey && NX.KEY ? "?k=" + encodeURIComponent(NX.KEY) : "") + (NX.DEMO ? (withKey && NX.KEY ? "&" : "?") + "demo=1" : "")); } catch(e){} };
  /* link to another screen, carrying the key and demo flag */
  NX.link = function(page){ var p = [], hasQ = page.indexOf("?") >= 0; if(NX.KEY) p.push("k=" + encodeURIComponent(NX.KEY)); if(NX.DEMO) p.push("demo=1"); return page + (p.length ? (hasQ ? "&" : "?") + p.join("&") : ""); };

  /* top bar with back button. back() decides where it goes (detail -> list -> home) */
  NX.bar = function(title, sub){
    var el = document.createElement("div"); el.className = "bar";
    el.innerHTML = '<a class="back" id="nx-back" href="' + NX.esc(NX.home()) + '">' + NX.icon(NX.ICONS.back) + '<span id="nx-backt">Home</span></a>';
    var host = document.querySelector(".nx"); host.insertBefore(el, host.firstChild);
    var t = document.createElement("h1"); t.className = "title"; t.id = "nx-title"; t.textContent = title;
    var s = document.createElement("p"); s.className = "sub"; s.id = "nx-sub"; s.textContent = sub || "";
    el.parentNode.insertBefore(s, el.nextSibling); el.parentNode.insertBefore(t, el.nextSibling);
  };

  /* views: a list view and a detail view on the same page */
  var listTitle = "", listSub = "", backFn = null;
  NX.openDetail = function(title, sub, html, wire, backLabel){
    listTitle = NX.$("nx-title").textContent; listSub = NX.$("nx-sub").textContent;
    NX.$("nx-title").textContent = title; NX.$("nx-sub").textContent = sub || "";
    NX.$("v-list").classList.remove("on"); var d = NX.$("v-detail"); d.innerHTML = html; d.classList.add("on");
    var dock = NX.$("nx-dock"); if(dock) dock.style.display = "none";
    var b = NX.$("nx-back"); NX.$("nx-backt").textContent = backLabel || listTitle; b.removeAttribute("href");
    b.onclick = function(e){ e.preventDefault(); NX.closeDetail(); };
    window.scrollTo(0, 0); history.pushState({ d: 1 }, "");
    if(wire) wire(d);
  };
  NX.closeDetail = function(skipHistory){
    var d = NX.$("v-detail"); if(!d || !d.classList.contains("on")) return;
    d.classList.remove("on"); d.innerHTML = ""; NX.$("v-list").classList.add("on");
    NX.$("nx-title").textContent = listTitle; NX.$("nx-sub").textContent = listSub;
    var dock = NX.$("nx-dock"); if(dock) dock.style.display = "";
    var b = NX.$("nx-back"); NX.$("nx-backt").textContent = "Home"; b.href = NX.home(); b.onclick = null;
    if(!skipHistory) history.back();
  };
  window.addEventListener("popstate", function(){ if(NX.$("v-detail") && NX.$("v-detail").classList.contains("on")) NX.closeDetail(true); });

  /* bottom sheet for a small form */
  NX.sheet = function(title, html, wire){
    var sh = NX.$("nx-sheet"), sd = NX.$("nx-shade");
    if(!sh){ sd = document.createElement("div"); sd.className = "shade"; sd.id = "nx-shade"; sh = document.createElement("div"); sh.className = "sheet"; sh.id = "nx-sheet";
      document.body.appendChild(sd); document.body.appendChild(sh); sd.onclick = NX.closeSheet; }
    sh.innerHTML = '<div class="sheet-in"><div class="grab"></div><h3>' + NX.esc(title) + '</h3>' + html + '<button type="button" class="btn ghost" id="nx-cancel">Cancel</button></div>';
    sd.classList.add("on"); requestAnimationFrame(function(){ sh.classList.add("on"); });
    NX.$("nx-cancel").onclick = NX.closeSheet;
    if(wire) wire(sh);
  };
  NX.closeSheet = function(){ var sh = NX.$("nx-sheet"), sd = NX.$("nx-shade"); if(sh) sh.classList.remove("on"); if(sd) sd.classList.remove("on"); };

  /* a list row */
  NX.row = function(o){ return '<button type="button" class="row" data-i="' + NX.esc(o.i) + '"><div class="main"><div class="t">' + NX.esc(o.t) + '</div>' + (o.m ? '<div class="m">' + NX.esc(o.m) + '</div>' : '') + '</div><div class="r">' + (o.amt ? '<div class="amt">' + NX.esc(o.amt) + '</div>' : '') + (o.pill ? '<span class="pill ' + (o.cls || "") + '">' + NX.esc(o.pill) + '</span>' : '') + '</div>' + NX.CHEV + '</button>'; };
  NX.onRows = function(root, fn){ Array.prototype.forEach.call(root.querySelectorAll(".row[data-i]"), function(r){ r.onclick = function(){ fn(r.getAttribute("data-i")); }; }); };
})();
