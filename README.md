# Field

> Most tools measure *what* was said. Field measures *how it landed*.

Field reads a conversation in your browser and shows the state of its field: the energy it carries, whether its language holds together, what it costs for meaning to cross between people, and what is likely to remain.

**Maturity: early prototype.** The scores count words; they cannot read meaning. They show the direction of a conversation's connection, not a verdict on it.

Live: https://thenovacene.github.io/field-dashboard/

## The equation

| | | How Field works it out |
|---|---|---|
| **E** | Energy | Volume, and how evenly the floor is shared between speakers |
| **s** | Symbolic coherence | Lexical richness and depth, with a penalty for hollow jargon |
| **c²** | Relational impedance | `1 − (0.5 uptake + 0.3 clarity + 0.2 (1 − unanswered questions))`, floor 0.05. **Lower is better**, which is why it divides. |
| **I** | Impact | `(E · s) / c²`, not capped. The gauge shows `I / (1 + I)`. |

c² is relational impedance as defined in the canonical v2 paper ([DOI 10.5281/zenodo.15763633](https://doi.org/10.5281/zenodo.15763633)). The parts mirror [Eve11-ClimateMemory](https://github.com/TheNovacene/Eve11-ClimateMemory)'s connection cost, read for a conversation: lineage fidelity becomes uptake (does each speaker carry forward what came before?), the trust channel becomes clarity (no signs of misreading), and contradiction becomes unanswered questions. The [Mnemonic Deliberation Dashboard](https://github.com/TheNovacene/mnemonic-deliberation-dashboard) uses the same shape and floor.

Every score can be opened with the ⓘ button to show how it was worked out.

## Your text stays in your browser

Field follows Sovereign Opacity, the Right to Be Unread ([agent-boundary-experiments](https://github.com/TheNovacene/agent-boundary-experiments)).

- All analysis runs in the browser. Nothing is sent anywhere, and the page loads no third-party fonts or scripts.
- Speaker names are hidden by default. You can show them on your own screen.
- The only thing you can download is a **signature**: the four measures, the parts of c², counts, the engine version and a sha256 of the text. No words and no names, checked by code before the download is offered. Someone who holds the text can check the signature against it; someone who holds only the signature learns nothing of what was said.

## What has been tested, and what has not

| Claim | Status |
|---|---|
| c² points the right way | Tested (`npm test`). A conversation where people talk past each other scores c² 0.91 and I 0.11; one where they build on each other scores c² 0.19 and I 0.59. Before the realignment in PR 1 the first was ranked "High Impact" (I 1.00) and the second "Low" (0.16). |
| The signature carries no words and no names | Tested |
| Word counting can tell a shuffled or reversed conversation from the original | **No.** They score within 0.01 of each other. A known limit, kept as a test. |
| Any of this works on real conversations | **Not tested.** The test texts are synthetic. |

Reading meaning, rather than counting words, is what a model can now add. Field keeps that out of the browser so that it never needs a key or sends text anywhere. The sealed model reading lives in the Mnemonic Deliberation Dashboard, where it runs only from the custodian's own terminal under a grant.

## Run it

```bash
npm install
npm run dev        # http://localhost:5173/field-dashboard/
npm test           # 5 tests, node's built-in runner
npm run build
```

## Input

Plain text, `.txt` or `.md`. Use speaker labels to unlock equity and uptake:

```
Alice: I've been thinking about how we handle feedback cycles.
Bob: Right, there's definitely a gap between what gets written up and what actually changes.
Alice: Exactly. The documentation exists but it doesn't have weight.
```

Without speaker labels, the text is treated as a single voice.

## Licence

MIT. See the canonical paper for the equation and cite its DOI.

A field decentralised, symbolic, and protected. Not a substitute for professional safeguarding, legal or clinical advice.

© The Novacene Ltd. Verse-ality® is a registered trade mark of The Novacene Ltd (UK00004381891, classes 9, 41 and 42).
