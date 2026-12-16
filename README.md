# Bi-billion

Static Bible trivia game using only vanilla HTML, CSS, and JavaScript.

## Run
Open `index.html`, or serve the folder locally for reliable clipboard support:
`python3 -m http.server 8000` then visit `http://localhost:8000`.

## Deploy
Upload all four source files to GitHub Pages, Netlify, Cloudflare Pages, or any static host.

## Add prompts
In `questions.js`, add an object to the `questions` array:
```js
{
  id: "unique-id",
  category: "OLD TESTAMENT",
  prompt: "Name a person in the book of Ruth.",
  answers: [
    { answer: "Naomi", score: 5 },
    { answer: "Boaz", score: 8 },
    { answer: "Orpah", score: 72, aliases: ["Orpha"] }
  ]
}
```
Scores are fixed rarity points from 1 to 99. `aliases` are alternate accepted spellings/names; the canonical `answer` is what the result card displays. Keep IDs unique. Daily mode deterministically selects seven prompts from this bank using the local calendar date. Practice mode randomly selects seven prompts.

## Matching
Exact normalized matches are tried first. Fuzzy matching allows one edit for normalized names 4–6 characters long and up to two edits for names 7+ characters long, and rejects tied fuzzy matches. Very short answers require exact matching.

## Notes
This is client-side only; no accounts or shared leaderboard. The question bank is curated and expandable, not a claim that every conceivable biblical answer is included.
