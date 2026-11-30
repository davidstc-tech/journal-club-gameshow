# Journal Club Jeopardy

A team-based Jeopardy board on **Son et al., "Commensal papillomavirus immunity preserves the
homeostasis of highly mutated normal skin." *Cancer Cell* 43, 36–48 (2025).**

One screen on the projector. Teams confer out loud and take turns. No phones, no network,
no accounts — it runs entirely in the browser.

**→ https://davidstc-tech.github.io/journal-club-gameshow/**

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

**Taking turns.** The team in control picks a clue and answers first. Get it right, keep
control. Get it wrong, lose the value and the clue opens to the other teams in turn order —
whoever takes it wins control of the board. "No answer" passes with no penalty.

**Scoring.** Right adds the value, wrong subtracts it. Scores can go negative, as they should.

**Daily Double.** Hidden in one tile somewhere in the $400–$1000 band, placed at random each
new game. The controlling team wagers up to the greater of its score or $1000 *before* seeing
the clue, and nobody can steal it.

**Final Jeopardy.** Each team wagers up to its own score; a team on zero or less sits out.
Then the clue appears with a 30-second countdown, teams write their answer down, and you mark
each team right or wrong.

---

## Running it

1. Open the link on the projector.
2. Type the team names (two to six teams). **Start game.**
3. Click a tile. Read it out. Click whichever option the team said — the game scores it,
   plays the sound, and moves control to the right team.

**Keyboard:** `1`–`4` pick an option, `space` reveals / returns to the board, `m` mutes.

**Buttons, top right:** *Final Jeopardy* jumps straight there from any point — handy if you're
running out of time and want to finish on the wager. *New game* resets everything.

The board clears tiles as you use them and goes to Final Jeopardy automatically once all
25 are gone. A full board runs roughly 45–60 minutes with real discussion; half a board plus
Final fits a 30-minute slot comfortably.

---

## About the music

All sound is **synthesized live in the browser** with Web Audio — there are no audio files to
load, so nothing breaks on a bad connection.

The 30-second Final Jeopardy countdown is an **original composition written for this game**.
It is deliberately *not* the Jeopardy! theme ("Think!" by Merv Griffin), which is copyrighted.
Same job — ticking clock, rising tension, bell at zero — different tune.

Sound effects: tile select, correct, wrong, Daily Double sting, reveal, and a winner's fanfare.
Press `m` or the button to mute. Audio starts on the first click, as browsers require.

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
| `index.html` | The whole game |
| `questions.js` | Categories, clues, Final Jeopardy |
| `audio.js` | Web Audio sound engine and the countdown cue |
| `style.css` | Board styling |

Hosted on GitHub Pages from `main` (`davidstc-tech/journal-club-gameshow`). It is a plain
static page — you can also just open `index.html` from your own machine and it works offline.
