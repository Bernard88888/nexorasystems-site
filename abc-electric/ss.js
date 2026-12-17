/* extracted from bids.html for the new app */
(function(){ var s=document.createElement('style'); s.textContent=`#ss{position:fixed;inset:0;z-index:60;background:#EEF3EF;overflow:auto;display:none;font-family:'Manrope',system-ui,-apple-system,'Segoe UI',Roboto,sans-serif;color:#14231B;-webkit-font-smoothing:antialiased}
#ss.on{display:block}
#ss *{box-sizing:border-box}
#ss .in{max-width:820px;margin:0 auto;padding:16px 16px 70px}
#ss .bar{position:sticky;top:0;z-index:2;background:#EEF3EF;display:flex;gap:8px;align-items:center;padding:10px 0 12px}
#ss .bar h2{flex:1;margin:0;font-size:19px;line-height:1.25;font-weight:800}
#ss .sb{height:40px;padding:0 14px;border-radius:11px;border:1px solid #D3DDD6;background:#FFFFFF;font:inherit;font-size:14px;font-weight:800;color:#14231B;cursor:pointer}
#ss .box{background:#FFFFFF;border:1px solid #D3DDD6;border-radius:18px;padding:16px;margin-bottom:12px}
#ss .box h3{margin:0 0 10px;font-size:16px;font-weight:800}
#ss .sum{font-size:15px;line-height:1.55;margin:0}
#ss .msg{font-size:15px;line-height:1.5;color:#56655C}
#ss .msg b{color:#14231B}
#ss .row{display:grid;grid-template-columns:190px 1fr;gap:4px 14px;padding:9px 0;border-top:1px solid #EEF3EF}
#ss .row:first-of-type{border-top:0}
#ss .lab{font-size:13.5px;font-weight:800;color:#56655C}
#ss .val{font-size:14.5px;line-height:1.5;white-space:pre-wrap}
#ss .src{display:block;font-size:12px;color:#8A968F;margin-top:2px}
#ss .chip{display:inline-block;font-size:11.5px;font-weight:800;padding:2px 8px;border-radius:999px;margin-right:6px;vertical-align:1px}
#ss .chip.F{background:#E1F0E7;color:#16754A}
#ss .chip.E{background:#FFF4DB;color:#7A5B00}
#ss .chip.N{background:#FDECEA;color:#B3261E}
#ss .key{font-size:13px;color:#56655C;margin:0 0 12px}
#ss ol{margin:0;padding-left:20px;font-size:14.5px;line-height:1.55}
#ss .drop{display:block;border:2px dashed #D3DDD6;border-radius:14px;padding:16px;text-align:center;font-size:14.5px;color:#56655C;cursor:pointer;background:#F6F9F7}
#ss .drop.over{border-color:#16754A;background:#E1F0E7}
#ss .files{margin:10px 0 0;padding:0;list-style:none;font-size:13.5px}
#ss .files li{padding:5px 0;border-top:1px solid #EEF3EF}
#ss .go{width:100%;height:50px;margin-top:12px;border:0;border-radius:13px;background:#16754A;color:#FFFFFF;font:inherit;font-size:16px;font-weight:800;cursor:pointer}
#ss .go:disabled{opacity:.55}
#ss .warn{color:#7A5B00;font-weight:700}
#ss .areas{display:grid;grid-template-columns:1fr 1fr;gap:8px}
#ss .area{display:flex;gap:9px;align-items:flex-start;padding:10px 11px;border:1px solid #D3DDD6;border-radius:12px;background:#F6F9F7;cursor:pointer;font-size:14.5px;font-weight:800;line-height:1.25}
#ss .area input{width:20px;height:20px;margin:0;accent-color:#16754A;flex:none}
#ss .area small{display:block;font-weight:600;font-size:12px;color:#56655C;margin-top:2px}
#ss .area.on{border-color:#16754A;background:#E1F0E7}
#ss #ss-types{grid-template-columns:1fr}
#ss .go{text-align:center}
#ss .km{display:flex;flex-wrap:wrap;gap:8px}
#ss .km button{height:46px;min-width:76px;padding:0 14px;border-radius:12px;border:1px solid #D3DDD6;background:#F6F9F7;font:inherit;font-size:15px;font-weight:800;color:#14231B;cursor:pointer}
#ss .km button.on{border-color:#16754A;background:#E1F0E7;color:#16754A}
#ss .km button.all{flex-basis:100%}
#ss .hint{font-size:13px;color:#56655C;margin-top:8px;line-height:1.45}
#ss label.l{display:block;font-size:14px;font-weight:800;margin:12px 0 6px}
#ss textarea,#ss input.t{width:100%;font:inherit;font-size:15px;color:#14231B;background:#F6F9F7;border:1px solid #D3DDD6;border-radius:12px;padding:10px 12px;outline:none}
#ss textarea{min-height:70px;resize:vertical;line-height:1.45}
`; document.head.appendChild(s); })();
/* ===== Search settings (6c: profile / saveprofile -> 'Bid Search'!B2:B6). B2 = ticked areas with their towns, so the morning search knows them. ===== */
(function(){
  /* Where the contractor works = a home base + how far they will drive, or all of Alberta.
     Saved in 'Bid Search'!B2 as "Within 200 km of Edmonton" or "All of Alberta", plus "; also: ..." for extra places.
     The morning AI (6b) keeps every job inside that distance, small towns included. */
  var TYPES = [["Residential", "Houses, condos, apartments, basements"], ["Commercial", "Stores, offices, restaurants, schools, clinics"], ["Industrial", "Plants, shops, warehouses, oil and gas"]];
  var KMS = [50, 100, 150, 200, 300, 500];
  var EXAMPLES = { "edmonton": { 50: "St. Albert, Sherwood Park, Leduc, Spruce Grove, Fort Saskatchewan", 100: "adds Westlock, Wetaskiwin, Camrose, Tofield, Vegreville", 150: "adds Barrhead, Red Deer, Drayton Valley, Athabasca, Mayerthorpe", 200: "adds Whitecourt, Edson, Vermilion, St. Paul, Olds", 300: "adds Calgary, Lloydminster, Slave Lake, Cold Lake, Hinton", 500: "adds Fort McMurray, Grande Prairie, Lethbridge" },
    "calgary": { 50: "Airdrie, Cochrane, Okotoks, Chestermere, Strathmore", 100: "adds High River, Olds, Didsbury, Nanton, Canmore", 150: "adds Red Deer, Drumheller, Banff, Claresholm", 200: "adds Lethbridge, Brooks, Rocky Mountain House, Lacombe", 300: "adds Medicine Hat, Edmonton, Pincher Creek", 500: "adds most of Alberta" } };
  function parseArea(a){
    var r = { base: "", km: 100, all: false, other: "" };
    a = String(a || "");
    var also = a.split(/;\s*also:\s*/i); if(also.length > 1){ r.other = also.slice(1).join("; "); a = also[0]; }
    var m = a.match(/Within\s+(\d+)\s*km\s+of\s+([^;]+)/i);
    if(m){ r.km = +m[1]; r.base = m[2].trim(); return r; }
    if(/all of alberta/i.test(a)){ r.all = true; r.base = ""; return r; }
    /* older setting (ticked areas): use the first town as the base */
    var first = a.split(";")[0] || ""; var inside = first.match(/\(([^)]*)\)/);
    r.base = ((inside ? inside[1] : first).split(",")[0] || "").replace(/ area$/i, "").trim();
    return r;
  }
  var box = document.createElement("div"); box.id = "ss"; box.setAttribute("role", "dialog"); box.setAttribute("aria-modal", "true");
  document.body.appendChild(box);
  function esc(s){ return String(s == null ? "" : s).replace(/[&<>"']/g, function(c){ return {"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]; }); }
  function B(){ return window.NX_BIDS || {}; }
  function $(id){ return document.getElementById(id); }
  function post(d){ var b = new URLSearchParams(d); b.set("client", B().client); b.set("k", B().key);
    return fetch(B().hook1, { method: "POST", body: b }).then(function(r){ return r.json().catch(function(){ return { ok: false }; }); }); }

  function open(){
    if(!B().client){ return; }
    box.innerHTML = '<div class="in"><div class="bar"><h2>Search settings</h2><button type="button" class="sb" id="ss-close">Close</button></div><div id="ss-body"><div class="box msg">Loading…</div></div></div>';
    box.classList.add("on"); document.body.style.overflow = "hidden";
    $("ss-close").onclick = close;
    var go = B().demo ? Promise.resolve({ ok: true, profile: [["Within 200 km of Edmonton"], ["Commercial and institutional electrical"], ["Single-family homes"], ["$250,000 to $10,000,000"], ["Open shop. COR."]] }) : post({ action: "profile" });
    go.then(function(d){ if(!d || !d.ok){ $("ss-body").innerHTML = '<div class="box msg warn">Could not load your settings. Try again.</div>'; return; } form(d.profile || []); })
      .catch(function(){ $("ss-body").innerHTML = '<div class="box msg warn">Could not load your settings. Check your connection.</div>'; });
  }
  function close(){ box.classList.remove("on"); document.body.style.overflow = ""; }

  function form(p){
    var v = function(i){ return (p[i] && p[i][0]) || ""; }, A = parseArea(v(0));
    var want = v(1).toLowerCase(), skip = v(2).toLowerCase();
    var A_TYPES = TYPES.map(function(t){ return t[0]; }).filter(function(n){ var w = n.toLowerCase(); return want.indexOf(w) >= 0 && skip.indexOf(w) < 0; });
    if(!A_TYPES.length) A_TYPES = ["Commercial", "Industrial"];
    var h = '<div class="box"><h3>Where do you want work?</h3><div class="msg" style="margin-bottom:6px">Your home base and how far you will drive. The morning search shows every job inside that distance, small towns included.</div>' +
      '<label class="l" for="ss-base">Home base</label><input class="t" id="ss-base" value="' + esc(A.base) + '" placeholder="e.g. Edmonton, Sherwood Park, Red Deer">' +
      '<label class="l">How far will you travel?</label><div class="km" id="ss-km">' +
      KMS.map(function(k){ return '<button type="button" data-km="' + k + '"' + (!A.all && A.km === k ? ' class="on"' : '') + '>' + k + ' km</button>'; }).join("") +
      '<button type="button" data-km="all" class="all' + (A.all ? ' on' : '') + '">All of Alberta</button></div><div class="hint" id="ss-ex"></div>' +
      '<label class="l" for="ss-other">Also these places (optional)</label><input class="t" id="ss-other" value="' + esc(A.other) + '" placeholder="e.g. Fort McMurray site work, Saskatoon"></div>' +
      '<div class="box"><h3>What work do you want?</h3><div class="msg" style="margin-bottom:10px">Tick every type you do. Tick all 3 to see everything.</div><div class="areas" id="ss-types">' +
      TYPES.map(function(t){ var on = A_TYPES.indexOf(t[0]) >= 0; return '<label class="area' + (on ? ' on' : '') + '"><input type="checkbox" value="' + t[0] + '"' + (on ? ' checked' : '') + '><span>' + t[0] + '<small>' + t[1] + '</small></span></label>'; }).join("") + '</div>' +
      '<label class="l" for="ss-size">Job size</label><input class="t" id="ss-size" value="' + esc(v(3)) + '" placeholder="e.g. $50,000 to $2,000,000">' +
      '<label class="l" for="ss-notes">What you have (helps the search)</label><textarea id="ss-notes" placeholder="e.g. COR, bonding up to $1M, 8 electricians, union or open shop">' + esc(v(4)) + '</textarea></div>' +
      '<button type="button" class="go" id="ss-save">Save my search settings</button><div class="box msg" id="ss-out" style="display:none;margin-top:12px"></div>';
    $("ss-body").innerHTML = h;
    Array.prototype.forEach.call(box.querySelectorAll("#ss-types input"), function(c){ c.onchange = function(){ c.parentNode.classList.toggle("on", c.checked); }; });
    var kmBox = $("ss-km");
    function pickedKm(){ var b = kmBox.querySelector("button.on"); return b ? b.getAttribute("data-km") : ""; }
    function example(){ var k = pickedKm(), base = $("ss-base").value.trim(), ex = $("ss-ex"), key = base.toLowerCase().replace(/[^a-z]/g, "");
      if(k === "all"){ ex.textContent = "Every job in Alberta that fits your work."; return; }
      var list = EXAMPLES[key === "sherwoodpark" || key === "stalbert" || key === "strathconacounty" ? "edmonton" : key];
      ex.textContent = !k ? "" : (list && list[k] ? "Within " + k + " km: " + list[k].replace(/^adds /, "also ") + ", and every town in between." : base ? "Every town within about " + k + " km of " + base + "." : ""); }
    Array.prototype.forEach.call(kmBox.querySelectorAll("button"), function(b){ b.onclick = function(){ Array.prototype.forEach.call(kmBox.querySelectorAll("button"), function(x){ x.classList.toggle("on", x === b); }); $("ss-base").disabled = b.getAttribute("data-km") === "all"; example(); }; });
    $("ss-base").oninput = example; $("ss-base").disabled = A.all; example();
    $("ss-save").onclick = save;
  }
  function save(){
    var out = $("ss-out"), btn = $("ss-save");
    function say(m, good){ out.style.display = "block"; out.className = "box msg" + (good ? "" : " warn"); out.innerHTML = m; }
    var b = box.querySelector("#ss-km button.on"), k = b ? b.getAttribute("data-km") : "", base = $("ss-base").value.trim(), other = $("ss-other").value.trim();
    if(!k){ say("Pick how far you will travel.", false); return; }
    if(k !== "all" && base.length < 3){ say("Write your home base (a city or town).", false); return; }
    var where = (k === "all" ? "All of Alberta" : "Within " + k + " km of " + base) + (other ? "; also: " + other : "");
    var types = [], skipped = [];
    Array.prototype.forEach.call(box.querySelectorAll("#ss-types input"), function(c){ (c.checked ? types : skipped).push(c.value); });
    if(!types.length){ say("Tick at least one type of work.", false); return; }
    var want = types.join(", ") + " work", skip = skipped.length ? skipped.join(", ") + " work" : "";
    var vals = [[where], [want], [skip], [$("ss-size").value.trim()], [$("ss-notes").value.trim()]];
    btn.disabled = true; btn.textContent = "Saving…";
    (B().demo ? Promise.resolve({ ok: true }) : post({ action: "saveprofile", vals: JSON.stringify(vals) })).then(function(d){
      btn.disabled = false; btn.textContent = "Save my search settings";
      if(d && d.ok){ say("<b>Saved.</b> Tomorrow morning's search uses these settings.", true); if(window.NX_AREA_SAVED) window.NX_AREA_SAVED(where); } else say("Didn't save. Try again.", false);
    }).catch(function(){ btn.disabled = false; btn.textContent = "Save my search settings"; say("Didn't save. Check your connection.", false); });
  }
  document.addEventListener("click", function(e){ if(e.target.closest && e.target.closest("#b-ss")) open(); });
  document.addEventListener("keydown", function(e){ if(e.key === "Escape" && box.classList.contains("on")) close(); });
})();
