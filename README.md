# Journal Club Gameshow

A live, Kahoot-style quiz on **Son et al., "Commensal papillomavirus immunity preserves the
homeostasis of highly mutated normal skin." *Cancer Cell* 43, 36–48 (2025).**

Big screen asks the questions. Everyone answers on their phone. No accounts, no app, no backend.

---

## What's in the box

| File | What it is |
|---|---|
| `host.html` | The projector screen — questions, timer, live answer count, reveal, leaderboard |
| `index.html` | The phone app — name entry, answer pad, wager slider, your score |
| `questions.js` | All 28 questions, with explanations, figure citations, and discussion prompts |
| `net.js` | Peer-to-peer transport (PeerJS) |
| `style.css` | Shared styling |

**28 questions across 5 rounds:**

1. **The Setup** — model system, controls, why look at viruses (6 Q, 20s each)
2. **Figure Forensics** — what the mouse data showed (8 Q, 25s)
3. **Mechanism** — how a T cell spots a mutant keratinocyte (7 Q, 25s)
4. **Human Translation** — facial vs truncal skin, AKs, immunosuppression (6 Q, 25s)
5. **Final Virome** — one wager question, stake anything up to your score (45s)

Scoring: correct = **1000 + up to 500 speed bonus**. The final question doubles your stake if
you're right and takes it if you're wrong. Scores never go below zero.

Eight questions carry a **Discussion** prompt that appears on the reveal screen — that's your
cue to stop and actually talk about the paper. The explanation and figure citation
(e.g. "Fig. 2F–2I") show on every reveal, so the screen doubles as your presentation.

---

## How it works

The host screen is the hub. Phones connect **directly** to it, browser-to-browser (WebRTC).
A free public broker is used only to introduce them — after that, nothing goes through a server,
and nothing is stored anywhere.

**This means the host page must stay open the whole game.** Close it and the room is gone.

---

## It's already live

**Host screen → https://davidstc-tech.github.io/journal-club-gameshow/host.html**

That's the only link you need. Players never type anything — they scan the QR code.

Deployed from GitHub Pages (repo: `davidstc-tech/journal-club-gameshow`, branch `main`).
Pushing to `main` redeploys in about a minute.

### Optional: serve it from bceagleindex.com

The domain sits on Cloudflare DNS. Two steps:

1. **Cloudflare dashboard** → `bceagleindex.com` → DNS → Add record:
   - Type **CNAME**, Name **`quiz`**, Target **`davidstc-tech.github.io`**
   - Proxy status: **DNS only** (grey cloud — the orange cloud blocks GitHub's certificate check)
2. **GitHub** → repo → Settings → Pages → Custom domain → `quiz.bceagleindex.com` → Save.
   Tick *Enforce HTTPS* once the certificate is issued (a few minutes).

The apex `bceagleindex.com` currently points at Render; using the `quiz` subdomain leaves
that untouched.

## Running it

### On the day

1. Open **`host.html`** on the projector. A room code and QR code appear.
2. Everyone scans the QR (or types the short URL + 4-letter code) and picks a name.
   Names show up on the big screen as people join.
3. Press **Start game**.

**Host controls** — `space` (or →) advances, `r` reveals early, `l` shows the leaderboard.
Or use the buttons at the bottom. The question auto-reveals when the timer runs out
or when everyone has answered.

### Rehearsing

- `host.html?q=12` — start at question 12
- `host.html?q=28&seed=5000` — start at the wager round with everyone on 5000 points

Drop the parameters for the real thing.

---

## Test it beforehand — genuinely

Do a dry run **on the actual room's WiFi**, with two phones, a week before. Two things to check:

- **Guest/conference WiFi** sometimes blocks peer-to-peer traffic between devices. If phones
  can't connect, have everyone use cellular data instead — that usually fixes it.
- Some institutional networks block the broker. If the host screen never shows a room code,
  it's that.

**Backup plan:** if the network won't cooperate, the host screen alone is still a complete
presentation — questions, answers, explanations, citations and discussion prompts all show on
the projector. Run it as a show-of-hands quiz and skip the phones.

---

## Editing the questions

Everything lives in `questions.js`. Each question:

```js
{
  q: 'The question text',
  type: 'mcq',                    // or 'tf' for true/false
  options: ['A', 'B', 'C', 'D'],  // omit entirely for 'tf'
  answer: 0,                      // index of the correct option (tf: 0 = TRUE)
  why: 'Read aloud at the reveal.',
  cite: 'Fig. 2F–2I',
  talk: 'Optional discussion prompt.'
}
```

Add or remove questions freely — rounds, counts and timers all follow the file.
`seconds` is set per round.
