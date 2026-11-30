# Journal Club Jeopardy

A team-based Jeopardy board on **Son et al., "Commensal papillomavirus immunity preserves the
homeostasis of highly mutated normal skin." *Cancer Cell* 43, 36–48 (2025).**

Board on the projector, one phone per team. Teams buzz and answer on their phones; the big
screen keeps score. No accounts, no backend — phones connect straight to the host browser.

**→ https://davidstc-tech.github.io/journal-club-gameshow/**

Open that on the projector. A room code and QR code appear; teams scan it, name themselves,
and they're in. You can also add a team without a phone and answer on their behalf — the host
screen stays fully clickable throughout, so a dead phone never stops the game.

**Each phone that scans is its own device.** The first thing it asks is "name your team", so
one person per team scans and names it. Anyone else who scans gets the same prompt and should
make their own team — only tap an existing team if they are genuinely sharing with someone who
already joined. A phone can fix a wrong choice with **Change team** on its waiting screen, and
latecomers can join a team after the game has started without disturbing the board.

---

## The board

Five categories, five clues each, plus Final Jeopardy.

| | $200 → $1000 |
|---|---|
| **Setting the Scene** | the clinical puzzle, the model system, the controls |
| **Mice & Ultraviolet** | the UV protocol and what MmuPV1 did to mutant clones |
| **Enter the T Cells** | TRM, activation vs exhaustion, depletion, adoptive transfer |
| **The Mechanism** | p53 loss → viral antigen → T cell killing |
| **Back to Humans** | facial vs truncal skin, actinic keratoses, immunosuppression |

Every clue is multiple choice (A–D). On reveal the screen shows the explanation **and the
figure citation** — "Fig. 2F–2I" — so the board doubles as your presentation. Nine clues
carry a **Discussion** prompt: your cue to stop and actually talk about the paper.

---

## Rules

**Taking turns.** The team in control picks a clue and answers first — only their phone shows
the A/B/C/D pad; everyone else sees "hands off". Get it right, keep control.

**Buzzing.** Get it wrong and the clue opens to the other teams: their phones light up with a
BUZZ button, first in gets to answer, and options already burned are greyed out for them.
Whoever takes it wins control of the board. A team only gets one go per clue.
"No answer" passes with no penalty.

**Scoring.** Right adds the value, wrong subtracts it. Scores can go negative, as they should.

**Daily Double.** Hidden in one tile somewhere in the $400–$1000 band, placed at random each
new game — you won't know where it is either. The controlling team sets its wager on its own
phone (up to the greater of its score or $1000) *before* seeing the clue, and nobody can steal it.

**Final Jeopardy.** Each team wagers on its phone, up to its own score; a team on zero or less
sits out. The clue appears with a 30-second countdown and every team locks in an answer.
Phone answers are scored automatically; teams without a phone get manual right/wrong buttons.

---

## Running it

1. Open the link on the projector. Teams scan the QR code and name themselves — they appear
   on screen as they arrive. **Start game** once at least two are in.
2. Click a tile. Read the clue out. The team in control answers on their phone.
3. Watch the board. It scores, plays the sound, and hands control to the right team.

**Keyboard:** `1`–`4` pick an option, `space` reveals / returns to the board, `m` mutes.

**Buttons, top right:** *Final Jeopardy* jumps straight there from any point — handy if you're
running out of time and want to finish on the wager. *New game* resets everything.

The board clears tiles as you use them and goes to Final Jeopardy automatically once all
25 are gone. A full board runs roughly 45–60 minutes with real discussion; half a board plus
Final fits a 30-minute slot comfortably.

### If the phones won't connect

Test this on the room's actual WiFi beforehand. Phones talk directly to your laptop, and some
guest networks block device-to-device traffic. If they can't connect, have everyone switch to
cellular data — that usually fixes it.

Either way you are never stuck: the host screen stays fully clickable. Add teams by hand with
"Add a team without a phone", click whichever option each team calls out, and pick a team
manually when a clue opens to the steal. The game plays exactly the same, just show-of-hands.

---

## About the music

All sound is **synthesized live in the browser** with Web Audio — there are no audio files to
load, so nothing breaks on a bad connection.

**Background music.** A slow four-bar vamp loops under the board: soft bass, a breathing pad,
the occasional bell. It is mixed to sit *under* conversation, and it handles itself:

| | |
|---|---|
| Lobby and board | full level |
| A clue is up | ducks to about a quarter, so you can read it out |
| Final Jeopardy countdown | drops out entirely — the countdown cue owns that moment |
| After the winner's fanfare | drifts back in at half level |

**The countdown** is a 30-second **original composition written for this game**. It is
deliberately *not* the Jeopardy! theme ("Think!" by Merv Griffin), which is copyrighted.
Same job — ticking clock, rising tension, bell at zero — different tune. If you want the real
thing, play it off your phone and turn the music off here.

**Two separate controls**, top right. **Music** kills just the background bed and keeps the
sound effects — the first thing to reach for if the room finds it distracting. **Sound** (or
the `m` key) mutes everything. Audio starts on your first click, as browsers require.

Sound effects: tile select, correct, wrong, Daily Double sting, reveal, winner's fanfare.

---

## Editing the clues

Everything is in `questions.js`. Each clue:

```js
{
  q: 'The clue text',
  options: ['A', 'B', 'C', 'D'],
  answer: 0,              // index of the correct option
  why: 'Read aloud at the reveal.',
  cite: 'Fig. 2F–2I',
  talk: 'Optional discussion prompt.'
}
```

Categories, their names and the five clues in each come from `CATEGORIES`; `FINAL` is the
Final Jeopardy clue; `VALUES` sets the dollar amounts. The board follows the file — change a
category name or swap a clue and it just works.

Pushing to `main` redeploys the live site in about a minute.

---

## Files

| File | What it is |
|---|---|
| `index.html` | The host — board, scoring, projector screen |
| `play.html` | The phone — answer pad, buzzer, wager slider |
| `questions.js` | Categories, clues, Final Jeopardy |
| `audio.js` | Web Audio sound engine and the countdown cue |
| `net.js` | Peer-to-peer transport between host and phones |
| `style.css` | Board styling |

Hosted on GitHub Pages from `main` (`davidstc-tech/journal-club-gameshow`). The host page is
the hub: phones connect directly to it over WebRTC, using a free public broker purely for
introductions. Nothing is stored anywhere, and the room disappears when you close the page —
so keep the host tab open for the whole game.
