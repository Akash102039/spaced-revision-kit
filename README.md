# Spaced Revision Kit

A free, open-source, dependency-free spaced repetition scheduling library for students and educational app developers.

**Status:** Early-stage project. No public downloads, external contributors, or downstream adoption are claimed.

## Features

- Create flashcards tagged by topic
- Grade recall from 0 (forgot) to 5 (easy)
- Schedule next review using an SM-2-inspired algorithm
- Retrieve cards due by a date; track new and practiced cards
- Validate imported JSON decks including a 5,000-card limit and duplicate ID detection
- No analytics, tracking, network services or runtime dependencies
- Automated unit tests with Node.js 20+ and GitHub Actions

## Getting started

### Use it in an existing Node.js project

With Node.js 20 or later, install directly from this GitHub repository:

```sh
npm install git+https://github.com/Akash102039/spaced-revision-kit.git
```

This installs from GitHub, not the npm registry. To pin the version you use, append `#<commit-sha>` to the install command and commit your lockfile.

Save this as `revision-example.mjs`, then run `node revision-example.mjs`:

```js
import { createCard, reviewCard, dueCards } from 'spaced-revision-kit';

const now = new Date();
const card = createCard({
  id: 'q1',
  front: 'What is 2 + 2?',
  back: '4',
  topic: 'Mathematics'
}, now);

console.log(dueCards([card], now).length); // 1: a new card is due now
const reviewed = reviewCard(card, 4, now); // 0 = forgot, 5 = easy
console.log(dueCards([reviewed], now).length); // 0: review was scheduled
console.log('Next review:', reviewed.dueAt);
```

### Run the tests from a checkout

```sh
git clone https://github.com/Akash102039/spaced-revision-kit.git
cd spaced-revision-kit
npm test
```

The review function does not mutate its inputs. All due dates are ISO 8601 UTC timestamps. Successful repetitions use 1 day, then 6 days, then gradually longer intervals using the card's ease factor; failed recall resets repetitions and records a lapse. This is an educational scheduling heuristic, not a prediction of exam outcomes.

## Browser demo

A browser-based flashcard demo is included in [index.html](index.html). It stores decks in your browser's local storage and supports adding cards, reviewing them, importing/exporting JSON backups and clearing local data. Run a local static server in the repository directory (for example `python3 -m http.server 8000`) and open `http://localhost:8000`. Opening the HTML file with `file://` may block ES module imports in some browsers. GitHub Pages deployment has not yet been enabled.

## Contributing

Real contributions are welcome: bug reports, test cases, accessibility improvements, translations, and focused code changes. Please open an issue describing the expected and observed behavior before large changes. For pull requests, include tests wherever possible. Do not commit secrets or student personal data.

## License

MIT © 2026 Akash102039. See [LICENSE](LICENSE).
