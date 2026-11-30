# Dinis Cruz's four states for a film, with a colour, a text label and an icon each, so colour is never the only cue
# (his word, 30 Nov 2026: a colour or background for what he needs to review, what he must record at a particular version,
# what is all done, and what is skipped or retired). Drawn on the pipeline page (board and cards) and the Published page.
# Data: a "dinis_state" field per film in pipeline.json: "review" | "record" | "done" | "retired", plus "record_version" for "record".
import html

def e(x): return html.escape(str(x), quote=True)

STATES = {
    "review":  {"label": "Review",  "icon": "◎", "means": "you need to watch it or decide"},
    "record":  {"label": "Record",  "icon": "●", "means": "the words are approved; you need to record that exact version"},
    "done":    {"label": "Done",    "icon": "✓", "means": "every cut is recorded and posted or booked"},
    "retired": {"label": "Retired", "icon": "⊘", "means": "skipped, dormant or superseded"},
}

def badge(state, version=None):
    if state not in STATES: return ""
    s = STATES[state]; label = s["label"] + (f" {version}" if state == "record" and version else "")
    return f'<span class="st st-{state}"><span aria-hidden="true">{s["icon"]}</span> {e(label)}</span>'

def legend():
    items = "".join(f'<li class="st-{k}-row">{badge(k, "vX.Y" if k == "record" else None)} <span>{e(v["means"])}</span></li>' for k, v in STATES.items())
    return f'<ul class="legend" aria-label="What the colours mean">{items}</ul>'
