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
#ss label.l{display:block;font-size:14px;font-weight:800;margin:12px 0 6px}
#ss textarea,#ss input.t{width:100%;font:inherit;font-size:15px;color:#14231B;background:#F6F9F7;border:1px solid #D3DDD6;border-radius:12px;padding:10px 12px;outline:none}
#ss textarea{min-height:70px;resize:vertical;line-height:1.45}
`; document.head.appendChild(s); })();
/* ===== Search settings (6c: profile / saveprofile -> 'Bid Search'!B2:B6). B2 = ticked areas with their towns, so the morning search knows them. ===== */
(function(){
  var AREAS = [
    ["Edmonton area", "Edmonton, St. Albert, Sherwood Park, Strathcona County, Leduc, Nisku, Beaumont, Spruce Grove, Stony Plain, Parkland County, Fort Saskatchewan, Morinville, Sturgeon County"],
    ["Calgary area", "Calgary, Airdrie, Cochrane, Okotoks, Chestermere, High River, Rocky View County, Foothills County"],
    ["Red Deer area", "Red Deer, Sylvan Lake, Lacombe, Blackfalds, Innisfail, Ponoka, Penhold, Red Deer County, Lacombe County"],
    ["Whitecourt area", "Whitecourt, Fox Creek, Mayerthorpe, Swan Hills, Woodlands County"],
    ["Edson / Hinton area", "Edson, Hinton, Jasper, Yellowhead County"],
    ["Drayton Valley / Rocky Mountain House area", "Drayton Valley, Rocky Mountain House, Brazeau County, Clearwater County"],
    ["Camrose / Wetaskiwin area", "Camrose, Wetaskiwin, Millet, Tofield, Camrose County"],
    ["Athabasca / Westlock / Slave Lake area", "Athabasca, Westlock, Barrhead, Slave Lake, Boyle, Lac La Biche"],
    ["Cold Lake / Bonnyville / St. Paul area", "Cold Lake, Bonnyville, St. Paul, Elk Point, Smoky Lake"],
    ["Lloydminster / Vermilion / Wainwright area", "Lloydminster, Vermilion, Wainwright, Vegreville"],
    ["Fort McMurray / Wood Buffalo", "Fort McMurray, Regional Municipality of Wood Buffalo, oil sands sites"],
    ["Grande Prairie area", "Grande Prairie, Sexsmith, Beaverlodge, Grande Cache, Valleyview, County of Grande Prairie"],
    ["Peace River area", "Peace River, Grimshaw, Manning, High Level, Fairview"],
    ["Drumheller / Hanna area", "Drumheller, Hanna, Three Hills, Olds, Didsbury"],
    ["Canmore / Banff area", "Canmore, Banff, Bow Valley"],
    ["Lethbridge area", "Lethbridge, Coaldale, Taber, Cardston, Pincher Creek, Fort Macleod, Claresholm"],
    ["Medicine Hat / Brooks area", "Medicine Hat, Redcliff, Brooks, County of Forty Mile"],
    ["All of Alberta", "anywhere in Alberta"]
  ];
  /* Major cities: Edmonton, Calgary, Red Deer, Whitecourt, Fort McMurray, Grande Prairie, Lethbridge, Medicine Hat */
  var MAJOR = [0, 1, 2, 3, 10, 11, 15, 16];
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
    var go = B().demo ? Promise.resolve({ ok: true, profile: [[MAJOR.map(function(i){ return AREAS[i][0] + " (" + AREAS[i][1] + ")"; }).join("; ")], ["Commercial and institutional electrical"], ["Single-family homes"], ["$250,000 to $10,000,000"], ["Open shop. COR."]] }) : post({ action: "profile" });
    go.then(function(d){ if(!d || !d.ok){ $("ss-body").innerHTML = '<div class="box msg warn">Could not load your settings. Try again.</div>'; return; } form(d.profile || []); })
      .catch(function(){ $("ss-body").innerHTML = '<div class="box msg warn">Could not load your settings. Check your connection.</div>'; });
  }
  function close(){ box.classList.remove("on"); document.body.style.overflow = ""; }

  function form(p){
    var v = function(i){ return (p[i] && p[i][0]) || ""; }, area = v(0), other = area;
    AREAS.forEach(function(a){ other = other.split(a[0] + " (" + a[1] + ")").join(""); });
    other = other.replace(/^[;\s]+|[;\s]+$/g, "").replace(/(;\s*){2,}/g, "; ");
    var known = AREAS.some(function(a){ return area.indexOf(a[0] + " (") >= 0; });
    var h = '<div class="box"><h3>Where do you want work?</h3><div class="msg" style="margin-bottom:10px">Tick every area you will travel to. The morning search only shows jobs in these areas.</div><div style="display:flex;gap:8px;margin-bottom:10px"><button type="button" class="sb" id="ss-major">Tick all major cities</button><button type="button" class="sb" id="ss-none">Clear</button></div><div class="areas">' +
      AREAS.map(function(a, i){ var on = area.indexOf(a[0] + " (") >= 0;
        return '<label class="area' + (on ? ' on' : '') + '"><input type="checkbox" data-i="' + i + '"' + (on ? ' checked' : '') + '><span>' + esc(a[0]) + '<small>' + esc(a[1]) + '</small></span></label>'; }).join("") + '</div>' +
      '<label class="l" for="ss-other">Other places (optional)</label><input class="t" id="ss-other" value="' + esc(known ? other : area) + '" placeholder="e.g. Saskatoon, northeast BC"></div>' +
      '<div class="box"><h3>What work do you want?</h3>' +
      '<label class="l" for="ss-want">Work you want</label><textarea id="ss-want" placeholder="e.g. Commercial electrical, schools, service upgrades, lighting retrofits">' + esc(v(1)) + '</textarea>' +
      '<label class="l" for="ss-skip">Work you skip</label><textarea id="ss-skip" placeholder="e.g. Houses, high-voltage lines, engineering-only">' + esc(v(2)) + '</textarea>' +
      '<label class="l" for="ss-size">Job size</label><input class="t" id="ss-size" value="' + esc(v(3)) + '" placeholder="e.g. $50,000 to $2,000,000">' +
      '<label class="l" for="ss-notes">What you have (helps the search)</label><textarea id="ss-notes" placeholder="e.g. COR, bonding up to $1M, 8 electricians, union or open shop">' + esc(v(4)) + '</textarea></div>' +
      '<button type="button" class="go" id="ss-save">Save my search settings</button><div class="box msg" id="ss-out" style="display:none;margin-top:12px"></div>';
    $("ss-body").innerHTML = h;
    Array.prototype.forEach.call(box.querySelectorAll(".area input"), function(c){ c.onchange = function(){ c.parentNode.classList.toggle("on", c.checked); }; });
    function tick(list){ Array.prototype.forEach.call(box.querySelectorAll(".area input"), function(c){ var i = +c.getAttribute("data-i"); c.checked = list.indexOf(i) >= 0 || (list === MAJOR && c.checked && i !== AREAS.length - 1); c.parentNode.classList.toggle("on", c.checked); }); }
    $("ss-major").onclick = function(){ tick(MAJOR); };
    $("ss-none").onclick = function(){ tick([]); };
    $("ss-save").onclick = save;
  }
  function save(){
    var picked = [];
    Array.prototype.forEach.call(box.querySelectorAll(".area input"), function(c){ if(c.checked){ var a = AREAS[+c.getAttribute("data-i")]; picked.push(a[0] + " (" + a[1] + ")"); } });
    var other = $("ss-other").value.trim(); if(other) picked.push(other);
    var out = $("ss-out"), btn = $("ss-save");
    function say(m, good){ out.style.display = "block"; out.className = "box msg" + (good ? "" : " warn"); out.innerHTML = m; }
    if(!picked.length){ say("Tick at least one area.", false); return; }
    var want = $("ss-want").value.trim();
    if(want.length < 4){ say("Write the work you want (a few words is fine).", false); return; }
    var vals = [[picked.join("; ")], [want], [$("ss-skip").value.trim()], [$("ss-size").value.trim()], [$("ss-notes").value.trim()]];
    btn.disabled = true; btn.textContent = "Saving…";
    (B().demo ? Promise.resolve({ ok: true }) : post({ action: "saveprofile", vals: JSON.stringify(vals) })).then(function(d){
      btn.disabled = false; btn.textContent = "Save my search settings";
      if(d && d.ok) say("<b>Saved.</b> Tomorrow morning's search uses these settings.", true); else say("Didn't save. Try again.", false);
    }).catch(function(){ btn.disabled = false; btn.textContent = "Save my search settings"; say("Didn't save. Check your connection.", false); });
  }
  document.addEventListener("click", function(e){ if(e.target.closest && e.target.closest("#b-ss")) open(); });
  document.addEventListener("keydown", function(e){ if(e.key === "Escape" && box.classList.contains("on")) close(); });
})();
