# Bibillion + Gemini AI

## Files
- `index.html`, `style.css`, `game.js`, `questions.js`: GitHub Pages game.
- `worker.js`: Cloudflare Worker that calls Gemini without exposing your API key.
- The game reveals the highest-rarity answer after each question.

## 1. Set up the Cloudflare Worker
1. Sign in at https://dash.cloudflare.com/ and open **Workers & Pages**.
2. Create a Worker (for example, `bibillion-ai`).
3. Open **Edit code**, replace the starter code with all of `worker.js`, and Deploy.
4. Open the Worker **Settings → Variables and Secrets**.
5. Add a variable of type **Secret** named `GEMINI_API_KEY`; paste your Gemini key there. Do not add it as a normal variable and never commit it to GitHub.
6. Add a plain-text variable named `ALLOWED_ORIGIN` with your exact GitHub Pages origin, such as `https://YOUR-USERNAME.github.io`. If your site is at a project URL, the origin is still just `https://YOUR-USERNAME.github.io` (no repository path). Deploy again.
7. Copy the Worker URL, such as `https://bibillion-ai.YOUR-SUBDOMAIN.workers.dev`.

## 2. Connect the game
Open `game.js` and replace:
`PASTE_CLOUDFLARE_WORKER_URL_HERE`
with the Worker URL. Commit all four site files to your GitHub Pages repository.

## 3. How answer checking works
1. The curated answer bank checks exact names, aliases, and spelling variations first.
2. Only if that fails, the browser asks your Worker to check the answer with Gemini.
3. If Gemini maps the answer to a known bank answer, the game's curated rarity score is used.
4. If Gemini verifies a correct answer that is not in the current bank, it gets a provisional 35 points. This avoids pretending the game knows its true rarity.
5. If Gemini is unavailable, the game shows an error and you can try another answer. The local matching system still works.

## Security notes
- Never paste the Gemini key into `game.js`, `index.html`, GitHub, or a public chat.
- CORS is not authentication. A public Worker URL can still be called outside your website. Add a Cloudflare rate-limiting rule for the Worker and monitor your Gemini usage/quota in Google AI Studio to reduce abuse.
- Gemini free-tier quotas and model availability can change.

## Expanded prompt bank and scoring
- `questions.js` contains 700 distinct prompt entries and approximately 10,700 curated answer entries. Some prompts deliberately use alternate phrasings of a topic, so the pool is larger while answer validation remains consistent.
- Every accepted answer in the curated bank is scored from 10 to 100 points. Common answers start at 10; no accepted answer is worth less than 10. Blank or incorrect answers earn 0.
- Each question is worth up to 100 points. A seven-question round is scored out of 700.
- The answer bank covers biblical people, places, events, books, feasts, objects, animals, plants, languages, Hebrew and Greek terms, theology, doctrine, church life, biblical studies, creeds, and related historical concepts.
- This is a large curated bank, not a claim to contain every term ever used in every Bible translation or theological tradition. Gemini acts as a fallback for valid answers that are missing from the bank; answers missing from the curated bank receive a provisional 35 points rather than an invented rarity score.
