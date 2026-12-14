#!/usr/bin/env python3
"""Replace the cloned WordPress forms that cannot work on GitHub Pages.

apollonianfp.org's forms all post back to WordPress (Divi contact form,
Forminator volunteer form, GiveWP donation form in an iframe, Divi
FeedBurner "Subscribe" box). On a static host they submit nowhere, so a
visitor's message or donation would silently vanish. The live GiveWP form is
in test mode ("Test mode is enabled. While in test mode no live donations are
processed.", checked 2026-12-14), and Google FeedBurner email subscriptions
ended in 2021, so neither ever took real input.

The live site only lists placeholder contact details (example@gmail.com,
111-222-333), so there is no real address to turn the forms into a mailto:
link yet. Each form is replaced with a short, honest note in the site's own
styling until the charity gives FFC a real email/phone (then swap the notes
for email/phone links, as done on the other Hostinger copies).

Idempotent: replaced blocks carry data-ffc-replaced.

    python3 scripts/apfp-dead-forms.py [public]
"""
import pathlib
import re
import sys

ROOT = pathlib.Path(sys.argv[1] if len(sys.argv) > 1 else "public")
STYLE = "padding:18px 20px;border:1px solid rgba(0,0,0,.15);border-radius:4px;text-align:center"
NOTES = {
    "contact": "Our online contact form is not available right now. Please check back soon.",
    "volunteer": "Online volunteer sign-up is not available right now. Please check back soon.",
    "donate": "Online donations are not open yet. Please check back soon.",
    "subscribe": "Email updates are not available right now.",
    "receipt": "There is no donation receipt to show. Online donations are not open yet.",
    "dashboard": "The donor dashboard is not available. Online donations are not open yet.",
}


def note(kind, dark=False):
    color = "color:#fff;" if dark else ""
    return (
        f'<div class="ffc-form-note" data-ffc-replaced="{kind}" '
        f'style="{STYLE};{color}"><p style="margin:0">{NOTES[kind]}</p></div>'
    )


def matching_close(html, start, tag):
    rx = re.compile(rf"<(/?){tag}(?=[\s>/])[^>]*>", re.I)
    depth = 0
    for m in rx.finditer(html, start):
        if m.group(1):
            depth -= 1
            if depth == 0:
                return m.end()
        elif not m.group(0).endswith("/>"):
            depth += 1
    return -1


def replace_elements(html, open_rx, tag, kind, dark=False):
    out, pos, n = [], 0, 0
    for m in re.finditer(open_rx, html, re.I):
        if m.start() < pos:
            continue
        end = matching_close(html, m.start(), tag)
        if end == -1:
            continue
        out.append(html[pos : m.start()])
        out.append(note(kind, dark))
        pos, n = end, n + 1
    out.append(html[pos:])
    return "".join(out), n


def fix(html):
    total = 0
    # Divi contact form: the whole module container (message box + form).
    html, n = replace_elements(
        html, r'<div[^>]*class="[^"]*\bet_pb_contact_form_container\b', "div", "contact"
    )
    total += n
    # Forminator volunteer form (its render placeholder div and the form).
    html, n = replace_elements(html, r"<form\b[^>]*forminator-custom-form", "form", "volunteer")
    total += n
    html = re.sub(
        r'<div class="forminator-ui forminator-custom-form[^"]*"[^>]*><br/></div>', "", html
    )
    # With the form gone, Forminator's scripts still POST to admin-ajax on load
    # (405 on GitHub Pages): drop them from pages whose form was replaced.
    if 'data-ffc-replaced="volunteer"' in html:
        before = html
        html = re.sub(r'<script[^>]*\bid="forminator-[^"]*"[^>]*>.*?</script>\s*', "", html, flags=re.S)
        html = re.sub(r"<script[^>]*>(?:(?!</script>).)*?(?:Forminator_Cform|forminator_get_nonce)(?:(?!</script>).)*?</script>\s*", "", html, flags=re.S)
        total += html != before
    # GiveWP donation form iframe wrapper.
    html, n = replace_elements(html, r'<div class="give-embed-form-wrapper"', "div", "donate")
    total += n
    # GiveWP receipt (loads over admin-ajax: a skeleton loader forever) and
    # donor dashboard (a WordPress login inside an iframe).
    html, n = replace_elements(html, r'<div id="give-receipt"', "div", "receipt")
    total += n
    html, n = replace_elements(
        html, r'<div style="position: relative; max-width: 100%;"><iframe\s+name="give-embed-donor-profile"', "div", "dashboard"
    )
    total += n
    # Divi FeedBurner subscribe box (footer, dark background).
    html, n = replace_elements(
        html, r'<div class="et_pb_newsletter_form et_pb_feedburner_form"', "div", "subscribe", True
    )
    total += n
    return html, total


def main():
    changed = 0
    for f in sorted(ROOT.rglob("*.html")):
        if "wp-content" in f.parts or "wp-includes" in f.parts:
            continue
        src = f.read_text(encoding="utf-8", errors="surrogateescape")
        out, n = fix(src)
        if n:
            f.write_text(out, encoding="utf-8", errors="surrogateescape")
            changed += 1
            print(f"{f}: {n} form(s) replaced")
    print(f"[apfp-dead-forms] {changed} page(s) changed")


if __name__ == "__main__":
    main()
