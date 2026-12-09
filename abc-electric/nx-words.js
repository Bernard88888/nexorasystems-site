/* Nexora words (Dec 6, 2026)
   - A won bid is a PROJECT: every page says Project / Projects instead of Job / Jobs.
   - Lead generation = the list of projects to bid on. Bids = projects we are pricing / bidding.
   - Crew clients: extras, parts, delays and fill-in work must be filed under a real project from the list. */
(function(){
  var MAP = [[/\bJOBS\b/g, "PROJECTS"], [/\bJOB\b/g, "PROJECT"], [/\bJobs\b/g, "Projects"], [/\bJob\b/g, "Project"], [/\bjobs\b/g, "projects"], [/\bjob\b/g, "project"],
             [/\bBids inbox\b/g, "Lead generation"], [/\bbids inbox\b/g, "Lead generation"], [/\bWork Finder\b/g, "Lead Generation"], [/\bJob Finder\b/g, "Lead Generation"]];
  var SKIP = { SCRIPT: 1, STYLE: 1, OPTION: 1, TEXTAREA: 1, NOSCRIPT: 1 };
  function fix(s){ for(var i = 0; i < MAP.length; i++) s = s.replace(MAP[i][0], MAP[i][1]); return s; }
  function walk(root){
    if(root.nodeType === 3){ var p = root.parentNode; if(p && !SKIP[p.nodeName] && !(p.closest && p.closest("[data-nx-raw]"))){ var v = root.nodeValue, w = fix(v); if(w !== v) root.nodeValue = w; } return; }
    if(root.nodeType !== 1 || SKIP[root.nodeName]) return;
    ["placeholder", "aria-label", "title"].forEach(function(a){ var v = root.getAttribute && root.getAttribute(a); if(v){ var w = fix(v); if(w !== v) root.setAttribute(a, w); } });
    for(var c = root.firstChild; c; c = c.nextSibling) walk(c);
  }
  function run(){ document.title = fix(document.title); walk(document.body); }
  new MutationObserver(function(ms){ ms.forEach(function(m){ if(m.type === "characterData") walk(m.target); else m.addedNodes.forEach(walk); }); })
    .observe(document.documentElement, { childList: true, subtree: true, characterData: true });
  if(document.body) run(); else document.addEventListener("DOMContentLoaded", run);

  /* Must be a real project (Crew: the pick-list is loaded from the Projects list) */
  function inp(){ return document.getElementById("o-job") || document.getElementById("nxf-job") || document.getElementById("d-job") || document.querySelector("input[list='nx-jobs']"); }
  function names(){ var dl = document.getElementById("nx-jobs"); return dl ? Array.prototype.map.call(dl.options, function(o){ return o.value; }) : []; }
  function note(el, show){ var n = el && el.parentNode && el.parentNode.parentNode && el.parentNode.parentNode.querySelector(".nx-proj");
    if(!n && el && show){ n = document.createElement("div"); n.className = "nx-proj"; n.setAttribute("data-nx-raw", "");
      n.style.cssText = "margin-top:6px;color:#B3261E;font:700 13.5px Manrope,system-ui,sans-serif";
      n.textContent = "Pick a project from the list. Extras, parts and delays must go under a real project."; (el.parentNode.parentNode || el.parentNode).appendChild(n); }
    if(n) n.style.display = show ? "block" : "none"; }
  function bad(v){ var l = names(); return l.length > 0 && v && l.indexOf(v) < 0; }
  document.addEventListener("change", function(e){ var el = inp(); if(el && e.target === el) note(el, bad(el.value.trim())); }, true);
  var f0 = window.fetch;
  window.fetch = function(url, o){
    try { var b = o && o.body, el = inp();
      if(el && b instanceof URLSearchParams && b.has("job") && bad(String(b.get("job")).trim())){ note(el, true); el.focus();
        return Promise.resolve(new Response(JSON.stringify({ ok: false, error: "project" }), { headers: { "Content-Type": "application/json" } })); } } catch(e){}
    return f0.apply(this, arguments); };
})();
