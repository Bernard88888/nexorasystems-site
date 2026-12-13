/* extracted from bids.html for the new app */
(function(){ var s=document.createElement('style'); s.textContent=`#jd{position:fixed;inset:0;z-index:60;background:#EEF3EF;overflow:auto;display:none;font-family:'Manrope',system-ui,-apple-system,'Segoe UI',Roboto,sans-serif;color:#14231B;-webkit-font-smoothing:antialiased}
#jd.on{display:block}
#jd *{box-sizing:border-box}
#jd .in{max-width:820px;margin:0 auto;padding:16px 16px 70px}
#jd .bar{position:sticky;top:0;z-index:2;background:#EEF3EF;display:flex;gap:8px;align-items:center;padding:10px 0 12px}
#jd .bar h2{flex:1;margin:0;font-size:19px;line-height:1.25;font-weight:800}
#jd .sb{height:40px;padding:0 14px;border-radius:11px;border:1px solid #D3DDD6;background:#FFFFFF;font:inherit;font-size:14px;font-weight:800;color:#14231B;cursor:pointer}
#jd .box{background:#FFFFFF;border:1px solid #D3DDD6;border-radius:18px;padding:16px;margin-bottom:12px}
#jd .box h3{margin:0 0 10px;font-size:16px;font-weight:800}
#jd .sum{font-size:15px;line-height:1.55;margin:0}
#jd .msg{font-size:15px;line-height:1.5;color:#56655C}
#jd .msg b{color:#14231B}
#jd .row{display:grid;grid-template-columns:190px 1fr;gap:4px 14px;padding:9px 0;border-top:1px solid #EEF3EF}
#jd .row:first-of-type{border-top:0}
#jd .lab{font-size:13.5px;font-weight:800;color:#56655C}
#jd .val{font-size:14.5px;line-height:1.5;white-space:pre-wrap}
#jd .src{display:block;font-size:12px;color:#8A968F;margin-top:2px}
#jd .chip{display:inline-block;font-size:11.5px;font-weight:800;padding:2px 8px;border-radius:999px;margin-right:6px;vertical-align:1px}
#jd .chip.F{background:#E1F0E7;color:#16754A}
#jd .chip.E{background:#FFF4DB;color:#7A5B00}
#jd .chip.N{background:#FDECEA;color:#B3261E}
#jd .key{font-size:13px;color:#56655C;margin:0 0 12px}
#jd ol{margin:0;padding-left:20px;font-size:14.5px;line-height:1.55}
#jd .drop{display:block;border:2px dashed #D3DDD6;border-radius:14px;padding:16px;text-align:center;font-size:14.5px;color:#56655C;cursor:pointer;background:#F6F9F7}
#jd .drop.over{border-color:#16754A;background:#E1F0E7}
#jd .files{margin:10px 0 0;padding:0;list-style:none;font-size:13.5px}
#jd .files li{padding:5px 0;border-top:1px solid #EEF3EF}
#jd .go{width:100%;height:50px;margin-top:12px;border:0;border-radius:13px;background:#16754A;color:#FFFFFF;font:inherit;font-size:16px;font-weight:800;cursor:pointer}
#jd .go:disabled{opacity:.55}
#jd .warn{color:#7A5B00;font-weight:700}
`; document.head.appendChild(s); })();
/* ===== Job details (scenario 15): full sheet from the posting + the bid documents the contractor adds ===== */
(function(){
  var MAX = 240000;            /* characters of document text sent to the AI */
  var box = document.createElement("div"); box.id = "jd"; box.setAttribute("role", "dialog"); box.setAttribute("aria-modal", "true");
  document.body.appendChild(box);
  var cur = null, timer = null, files = [];
  function esc(s){ return String(s == null ? "" : s).replace(/[&<>"']/g, function(c){ return {"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]; }); }
  function B(){ return window.NX_BIDS || {}; }
  function post(data){
    var b = new URLSearchParams(data); b.set("client", B().client); b.set("k", B().key); b.set("row", cur.row); b.set("id", cur.r[4] || "");
    return fetch(B().hook2, { method: "POST", body: b }).then(function(r){ return r.json().catch(function(){ return { ok: false }; }); });
  }
  function $(id){ return document.getElementById(id); }

  function open(row){
    var r = (B().rows || [])[row - 2]; if(!r) return;
    cur = { row: row, r: r }; files = [];
    box.innerHTML = '<div class="in"><div class="bar"><h2 data-nx-raw>' + esc(r[3] || r[4]) + '</h2><button type="button" class="sb" id="jd-print">Print</button><button type="button" class="sb" id="jd-close">Close</button></div>' +
      '<div id="jd-body"><div class="box msg">Loading the details…</div></div></div>';
    box.classList.add("on"); document.body.style.overflow = "hidden"; box.scrollTop = 0;
    $("jd-close").onclick = close; $("jd-print").onclick = function(){ window.print(); };
    if(B().demo){ show(DEMO_D); return; }
    post({ action: "get" }).then(function(d){
      if(!d || !d.ok){ fail(d && d.error === "moved" ? "The list changed. Close this, refresh the page and try again." : "Could not load the details. Check your connection and try again."); return; }
      if(!d.d){ build(false); return; }
      if(d.d.status === "working"){ wait(); return; }
      if(d.d.status === "error"){ show(null, d.d.why); return; }
      show(d.d);
    }).catch(function(){ fail("Could not load the details. Check your connection and try again."); });
  }
  function close(){ clearTimeout(timer); box.classList.remove("on"); document.body.style.overflow = ""; cur = null; }
  document.addEventListener("keydown", function(e){ if(e.key === "Escape" && cur) close(); });
  function fail(m){ $("jd-body").innerHTML = '<div class="box msg warn">' + esc(m) + '</div>'; }

  function build(withDocs, text, names){
    clearTimeout(timer);
    $("jd-body").innerHTML = '<div class="box msg"><b>Reading ' + (withDocs ? 'the posting and your documents' : 'the full posting') + '…</b><br>This takes about 20 seconds to 2 minutes. You can leave this open.</div>';
    post({ action: "build", docs: text || "", docnames: names || "" }).then(function(d){
      if(d && d.ok) wait(); else fail(d && d.error === "moved" ? "The list changed. Close this, refresh the page and try again." : "Could not start. Try again.");
    }).catch(function(){ fail("Could not start. Check your connection and try again."); });
  }
  function wait(n){
    n = n || 0;
    if(!$("jd-body").querySelector(".msg b")) $("jd-body").innerHTML = '<div class="box msg"><b>Reading…</b><br>This takes about 20 seconds to 2 minutes.</div>';
    timer = setTimeout(function(){
      if(!cur) return;
      post({ action: "get" }).then(function(d){
        if(!cur) return;
        if(d && d.ok && d.d && d.d.status === "done"){ show(d.d); return; }
        if(d && d.ok && d.d && d.d.status === "error"){ show(null, d.d.why); return; }
        if(n > 50){ fail("This is taking too long. Close it and press Job details again in a few minutes."); return; }
        wait(n + 1);
      }).catch(function(){ wait(n + 1); });
    }, 6000);
  }

  function show(d, why){
    var h = "";
    if(!d){
      h += '<div class="box msg warn">' + (why === "long" ? "The documents had too much to fit on one sheet. Add fewer files at a time (start with the specifications and addenda)." : "The reading didn't work this time.") + '<br><button type="button" class="sb" id="jd-retry" style="margin-top:10px">Try again with the posting only</button></div>';
    } else {
      var rd = d.read || {};
      h += '<div class="box"><h3>In short</h3><p class="sum" data-nx-raw>' + esc(d.summary) + '</p></div>';
      h += '<div class="box"><h3>What was read</h3><div class="msg">' +
        (rd.posting ? 'The online posting. ' : '') +
        ((rd.docs || []).length ? 'Documents: <b data-nx-raw>' + esc(rd.docs.join(", ")) + '</b>. ' : '<b>No bid documents yet.</b> ') +
        ((rd.listed || []).length ? '<br><span class="warn">Not read yet (on the bid site):</span> <span data-nx-raw>' + esc(rd.listed.join(", ")) + '</span>' : '') +
        (rd.note ? '<br><span data-nx-raw>' + esc(rd.note) + '</span>' : '') +
        (d.made ? '<br><span style="font-size:12.5px">Made ' + esc(d.made) + '</span>' : '') + '</div></div>';
    }
    var hasDocs = d && d.read && (d.read.docs || []).length;
    if(!hasDocs) h += docsBox(d);
    if(d){
      h += '<p class="key"><span class="chip F">Found</span>written in the posting or documents &nbsp; <span class="chip E">Estimate</span>worked out from the scope &nbsp; <span class="chip N">Not in the documents</span>ask the buyer</p>';
      (d.sections || []).forEach(function(sec){
        var items = (sec.items || []).filter(function(it){ return it && it.l; });
        if(!items.length) return;
        h += '<div class="box"><h3 data-nx-raw>' + esc(sec.t) + '</h3>' + items.map(function(it){
          var s = /^[FEN]$/.test(it.s) ? it.s : "F", word = { F: "Found", E: "Estimate", N: "Not in the documents" }[s];
          return '<div class="row"><div class="lab" data-nx-raw>' + esc(it.l) + '</div><div class="val" data-nx-raw><span class="chip ' + s + '">' + word + '</span>' + esc(it.v || (s === "N" ? "" : "")) +
            (it.src ? '<span class="src">From: ' + esc(it.src) + '</span>' : '') + '</div></div>';
        }).join("") + '</div>';
      });
      var qs = (d.questions || []).filter(Boolean);
      if(qs.length) h += '<div class="box"><h3>Questions to ask the buyer</h3><ol data-nx-raw>' + qs.map(function(q){ return '<li>' + esc(q) + '</li>'; }).join("") + '</ol>' +
        '<button type="button" class="sb noprint" id="jd-copy" style="margin-top:12px">Copy the questions</button></div>';
    }
    if(hasDocs) h += docsBox(d);
    $("jd-body").innerHTML = h;
    wireDocs();
    var rt = $("jd-retry"); if(rt) rt.onclick = function(){ build(false); };
    var c = $("jd-copy"); if(c) c.onclick = function(){
      var t = (d.questions || []).filter(Boolean).map(function(q, i){ return (i + 1) + ". " + q; }).join("\n");
      (navigator.clipboard ? navigator.clipboard.writeText(t) : Promise.reject()).then(function(){ c.textContent = "Copied"; }, function(){ c.textContent = "Select and copy them above"; });
    };
  }

  function docsBox(d){
    var has = d && d.read && (d.read.docs || []).length;
    return '<div class="box noprint"><h3>' + (has ? 'Add or change the bid documents' : 'Get every detail: add the bid documents') + '</h3>' +
      '<div class="msg" style="margin-bottom:10px">1. Open the posting and download the documents (specs, drawings, RFP or tender, addenda, contract) with your own account on the bid site.<br>2. Drop all of them here together, then press <b>Read the documents</b>.' +
      (has ? '<br>Reading again replaces the sheet, so add <b>all</b> the files each time.' : '') + '</div>' +
      '<label class="drop" id="jd-drop">Tap to choose files, or drop them here<br><span style="font-size:12.5px">PDF, Word (.docx) or text files</span>' +
      '<input type="file" id="jd-file" multiple accept=".pdf,.docx,.txt,application/pdf" style="display:none"></label>' +
      '<ul class="files" id="jd-files"></ul><button type="button" class="go" id="jd-go" disabled>Read the documents</button></div>';
  }
  function wireDocs(){
    var inp = $("jd-file"), drop = $("jd-drop");
    inp.onchange = function(){ add(inp.files); inp.value = ""; };
    drop.ondragover = function(e){ e.preventDefault(); drop.classList.add("over"); };
    drop.ondragleave = function(){ drop.classList.remove("over"); };
    drop.ondrop = function(e){ e.preventDefault(); drop.classList.remove("over"); add(e.dataTransfer.files); };
    $("jd-go").onclick = readAll;
    list();
  }
  function add(fl){ Array.prototype.forEach.call(fl || [], function(f){ if(!files.some(function(x){ return x.name === f.name && x.size === f.size; })) files.push(f); }); list(); }
  function list(){
    var u = $("jd-files"); if(!u) return;
    u.innerHTML = files.map(function(f, i){ return '<li>' + esc(f.name) + ' <span style="color:#8A968F">(' + Math.max(1, Math.round(f.size / 1024)) + ' KB)</span> <a href="#" data-i="' + i + '" style="color:#B3261E;font-weight:800;margin-left:6px">remove</a></li>'; }).join("");
    Array.prototype.forEach.call(u.querySelectorAll("a"), function(a){ a.onclick = function(e){ e.preventDefault(); files.splice(+a.getAttribute("data-i"), 1); list(); }; });
    $("jd-go").disabled = !files.length;
  }

  var libs = {};
  function lib(url, name){
    if(window[name]) return Promise.resolve(window[name]);
    if(!libs[url]) libs[url] = new Promise(function(ok, no){ var s = document.createElement("script"); s.src = url; s.onload = function(){ ok(window[name]); }; s.onerror = no; document.head.appendChild(s); });
    return libs[url];
  }
  var PDFJS = "https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.min.js";
  function pdfText(f){
    return lib(PDFJS, "pdfjsLib").then(function(pdfjs){
      pdfjs.GlobalWorkerOptions.workerSrc = "https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.worker.min.js";
      return f.arrayBuffer().then(function(buf){ return pdfjs.getDocument({ data: buf }).promise; }).then(function(doc){
        var out = [], blank = 0, i = 0;
        function next(){
          i++; if(i > doc.numPages) return Promise.resolve({ text: out.join("\n"), pages: doc.numPages, blank: blank });
          return doc.getPage(i).then(function(p){ return p.getTextContent(); }).then(function(tc){
            var t = tc.items.map(function(it){ return it.str + (it.hasEOL ? "\n" : " "); }).join("").replace(/[ \t]+/g, " ").trim();
            if(t.length < 40) blank++;
            out.push("[page " + i + "]\n" + t); return next();
          });
        }
        return next();
      });
    });
  }
  function docxText(f){
    return lib("https://cdnjs.cloudflare.com/ajax/libs/mammoth/1.6.0/mammoth.browser.min.js", "mammoth").then(function(m){
      return f.arrayBuffer().then(function(buf){ return m.extractRawText({ arrayBuffer: buf }); }).then(function(r){ return { text: r.value, pages: 0, blank: 0 }; });
    });
  }
  function readAll(){
    var go = $("jd-go"), u = $("jd-files"); go.disabled = true; go.textContent = "Reading the files on this device…";
    var parts = [], notes = [], k = 0;
    function one(){
      if(k >= files.length) return Promise.resolve();
      var f = files[k++], n = f.name.toLowerCase();
      var p = /\.pdf$/.test(n) || f.type === "application/pdf" ? pdfText(f) : /\.docx$/.test(n) ? docxText(f) : f.text().then(function(t){ return { text: t, pages: 0, blank: 0 }; });
      return p.then(function(r){
        parts.push("===== FILE: " + f.name + " =====\n" + r.text);
        if(r.pages && r.blank) notes.push(f.name + ": " + r.blank + " of " + r.pages + " pages have no readable text (scanned or drawings)");
        go.textContent = "Read " + k + " of " + files.length + " files…";
      }, function(){ notes.push(f.name + ": could not be opened"); }).then(one);
    }
    one().then(function(){
      var all = parts.join("\n\n"), cut = all.length > MAX;
      if(!all.trim()){ go.disabled = false; go.textContent = "Read the documents"; u.insertAdjacentHTML("beforeend", '<li class="warn">No readable text in these files. If they are scans, ask the buyer for the text version.</li>'); return; }
      if(cut) all = all.slice(0, MAX);
      var names = files.map(function(f){ return f.name; }).join(" | ") + (notes.length ? " || Notes: " + notes.join("; ") : "") + (cut ? " || Only the first part of the files fit; the rest was not read." : "");
      if(B().demo){ show(DEMO_D); return; }
      build(true, all, names);
    });
  }

  document.addEventListener("click", function(e){
    var b = e.target.closest && e.target.closest(".det[data-row]"); if(!b) return;
    open(+b.getAttribute("data-row"));
  });

  var DEMO_D = { v: 1, status: "done", made: "2026-12-11 10:00", summary: "Elk Island Public Schools wants LED lighting retrofits with new controls in 3 occupied schools in Sherwood Park. Work runs from March 2 to June 26, 2027, after school hours. Bids close December 9 at 2 pm. A 10% bid bond and a mandatory site visit on December 4 are required.",
    read: { posting: true, docs: ["Specs Div 26.pdf", "Addendum 1.pdf"], listed: ["Drawings E1-E9.pdf"], note: "The drawings were not added, so fixture counts per room are from the specs only." },
    sections: [
      { t: "The job", items: [{ l: "What the work is", v: "Replace existing fluorescent fixtures with LED fixtures and add occupancy and daylight controls in 3 schools.", s: "F", src: "Specs 26 51 00" }, { l: "Quantities and major equipment", v: "About 1,140 fixtures: 980 type A (2x4 troffer), 120 type B (strip), 40 type EX (exit).", s: "F", src: "Specs 26 51 00, 2.1" }, { l: "Work by others / not included", v: "", s: "N", src: "" }] },
      { t: "Schedule", items: [{ l: "Work start", v: "March 2, 2027", s: "F", src: "posting" }, { l: "Length of the physical work", v: "About 17 weeks with 4 electricians, based on 1,140 fixtures at about 2.2 hours each plus controls.", s: "E", src: "worked out from the specs" }] },
      { t: "Work hours and site rules", items: [{ l: "Working hours", v: "3:30 pm to 11 pm on school days; full days on weekends and spring break.", s: "F", src: "Specs 01 14 00" }] },
      { t: "Crew", items: [{ l: "Number of workers", v: "4 electricians (2 journeymen, 2 apprentices) plus a foreman part time.", s: "E", src: "worked out from the scope and schedule" }] }
    ],
    questions: ["Which work is by others (ceiling repair, patching)?", "Are the drawings E1-E9 the latest after Addendum 1?"] };
})();
