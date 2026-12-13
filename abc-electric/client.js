/* One file per client. new_client.py fills these in. */
window.NXC = {
  slug: "abc-electric",
  company: "ABC Electric (demo)",
  size: "shop",          /* solo = owner + 1-5 guys, one app | shop = owner + 1 foreman | crew = many foremen and PMs */
  quoteLimit: 20000      /* "small job" quotes up to this amount */
};
/* demo only: ?size=solo|shop|crew shows that version */
(function(){ var s = new URLSearchParams(location.search).get("size"); if(/^(solo|shop|crew)$/.test(s || "") && /demo=1/.test(location.search)) window.NXC.size = s; })();
