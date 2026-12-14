#!/usr/bin/env python3
"""Make a new client's phone pages from the ABC Electric set.

Usage (Claude runs this, then pushes a branch for Bernard to merge):
    python3 tools/new_client.py <client-key> "<Company name>" [--short "Short"]

- <client-key> must match the key used in "N. New client setup" (Make), e.g. smith-electric.
- Copies abc-electric/ to <client-key>/ and swaps the client key, company name,
  short name and badge letters. The Make hooks stay the same: they find the
  client's workbook by the client key.
"""
import os, re, shutil, sys

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SRC = os.path.join(ROOT, "abc-electric")
TEXT = (".html", ".js", ".json")


def initials(name):
    words = [w for w in re.split(r"\s+", re.sub(r"[^A-Za-z0-9 ]", " ", name)) if w]
    return ("".join(w[0] for w in words[:2]) or "NX").upper()


def main():
    args = sys.argv[1:]
    if len(args) < 2:
        sys.exit(__doc__)
    slug, company = args[0].strip().lower(), args[1].strip()
    short = args[args.index("--short") + 1] if "--short" in args else company.split()[0]
    if not re.fullmatch(r"[a-z0-9]+(-[a-z0-9]+)*", slug) or slug == "abc-electric":
        sys.exit("Client key must be lowercase letters, numbers and dashes, e.g. smith-electric")
    dst = os.path.join(ROOT, slug)
    if os.path.exists(dst):
        sys.exit(f"{slug}/ already exists. Not touching it.")
    shutil.copytree(SRC, dst)
    # Foreman app lives outside the client folder so the owner app (scope /<slug>/) doesn't swallow it
    fdst = os.path.join(ROOT, "foreman", slug)
    shutil.copytree(os.path.join(ROOT, "foreman", "abc-electric"), fdst)
    swaps = [
        ("abc-electric", slug),
        ("ABC Electric (demo)", company),
        ("ABC Electric", company),
        ("ABC Office", f"{short} Office"),
        ("ABC Crew", f"{short} Crew"),
        ("ABC Foreman", f"{short} Foreman"),
        ('class="badge">AE<', f'class="badge">{initials(company)}<'),
    ]
    changed = 0
    for base, _, files in [w for d in (dst, fdst) for w in os.walk(d)]:
        for f in files:
            if not f.endswith(TEXT):
                continue
            p = os.path.join(base, f)
            s = open(p, encoding="utf-8").read()
            t = s
            for a, b in swaps:
                t = t.replace(a, b)
            if t != s:
                open(p, "w", encoding="utf-8").write(t)
                changed += 1
    print(f"Made {slug}/ for {company} ({changed} files updated).")
    print(f"Owner (Office): https://nexorasystems.one/{slug}/office.html?k=<owner key>")
    print(f"Foremen (Crew): https://nexorasystems.one/{slug}/crew.html")
    print(f"Foreman app: https://nexorasystems.one/foreman/{slug}/")


if __name__ == "__main__":
    main()
