# Bibillion — Daily Bible Trivia

A static-site Bible trivia game built with vanilla HTML, CSS, and JavaScript.

## Run locally
Open `index.html` in a modern browser. For best clipboard support, serve the folder over localhost or HTTPS:
- Python: `python3 -m http.server 8000`
- Then visit `http://localhost:8000`

## Deploy
Upload all four files to GitHub Pages, Netlify, Cloudflare Pages, or any static host.

## Expand the question bank
Edit `questions.js`. Add another object to the `questions` array:
```js
{
  id: "unique-question-id",
  category: "OLD TESTAMENT",
  prompt: "Name a person from the book of Ruth.",
  answers: [
    { answer: "Naomi", score: 5 },
    { answer: "Boaz", score: 8 },
    { answer: "Orpah", score: 65 }
  ]
}
```
Every accepted answer needs a fixed integer rarity score from 1 to 99. Optional `aliases` can hold alternate spellings or names:
`{ answer: "Rebekah", score: 12, aliases: ["Rebecca"] }`

The game selects seven questions deterministically from the bank for each local calendar date. All players using the same bank and date get the same daily set. The current version is client-side only: scores are not stored on a server or shared between players.

## Scoring
Each round earns the accepted answer's fixed score (1–99); invalid, skipped, and timed-out answers earn 0. The maximum is 700. Final ranks are based on total score:
- 630–700: BI-BILLION!
- 490–629: RARE
- 245–489: UNCOMMON
- 0–244: COMMON

## Files
- `index.html` — page structure
- `style.css` — visual design and responsive layout
- `questions.js` — question bank and answer dictionary
- `game.js` — timer, matching, scoring, daily selection, and sharing
