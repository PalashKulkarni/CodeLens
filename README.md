# CodeLens

**Understand your game.**

CodeLens is a competitive programming analytics dashboard built using Vanilla JavaScript and the Codeforces API. It helps users analyse their programming performance, identify under-practised topics and discover personalized practice problems.

## Features

- Profile analytics, including current rating, maximum rating and rank.
- Unique solved problems and submission acceptance rate.
- Topic-wise and difficulty-wise distribution.
- Recent submissions with live search and verdict filtering.
- Contest history, best contest rank and biggest rating gain.
- Personalized problem recommendations with explainable scoring.

## Tech Stack

- HTML5
- CSS3
- Vanilla JavaScript
- Codeforces REST API

No external libraries, frameworks or backend dependencies.

## API Endpoints

**Base URL:** `https://codeforces.com/api/`

| Endpoint | Purpose |
|---|---|
| `user.info?handles={handle}` | Fetch user profile and rating information |
| `user.status?handle={handle}` | Retrieve submission history |
| `user.rating?handle={handle}` | Retrieve rated contest history |
| `problemset.problems` | Fetch problems for the recommendation engine |

## Distribution System

### Difficulty Distribution

Accepted problems are grouped according to their difficulty ratings. Duplicate accepted submissions and unrated problems are excluded.

### Topic Distribution

Each unique solved problem contributes to the frequency of its associated tags. Topics are displayed in descending order of frequency.

Both distributions use normalized horizontal bars:

`Bar Width (%) = (Frequency / Maximum Frequency) × 100`

A problem is uniquely identified using its `contestId-index` combination.

## Recommendation Engine

CodeLens uses a rule-based recommendation algorithm rather than an external AI service.

The algorithm:

1. Rounds the user's current rating down to the nearest hundred, with a minimum base rating of 800.
2. Identifies the three least-practised topics from a predefined set of core topics.
3. Identifies previously attempted but unsolved problems.
4. Excludes solved problems, unrated problems and problems outside the target range of `base` to `base + 200`.
5. Assigns scores to eligible problems and recommends the five highest-scoring problems.

### Scoring System

| Condition | Points |
|---|---:|
| Previously attempted but unsolved | +40 |
| Each matching under-practised topic | +30 |
| Difficulty equals `base` | +10 |
| Difficulty equals `base + 100` | +20 |
| Difficulty equals `base + 200` | +15 |

Each recommendation displays its difficulty, tags, score, recommendation reasons and a direct Codeforces problem link.

## Important JavaScript Variables

| Variable | Type | Description |
|---|---|---|
| `allsubmissions` | Array | Complete fetched submission history |
| `acsubmissions` | Array | Accepted submissions |
| `uniqueproblems` | Set | Unique solved problem identifiers |
| `ratingmp` | Map | Difficulty-to-frequency mapping |
| `topicmp` | Map | Topic-to-frequency mapping |
| `up`, `up2` | Set | Prevent duplicate counting in distributions |
| `mx`, `mxt` | Number | Maximum frequencies for bar normalization |
| `base` | Number | Starting difficulty for recommendations |
| `coretopics` | Array | Predefined topics considered for practice |
| `topicarr` | Array | Topic-frequency pairs sorted by practice count |
| `weaktopic` | Array | Three least-practised core topics |
| `unsolved` | Set | Previously attempted but unsolved problems |
| `parr` | Array | Problems fetched from the problemset API |
| `recarr` | Array | Eligible problems stored as `[score, problem]` pairs |
| `f_recc` | Array | Final five highest-scoring recommendations |

## Getting Started

1. Clone or download the repository.
2. Open `index.html` in a browser.
3. Enter a valid Codeforces handle.
4. Click **Analyse profile**.

An active internet connection is required to fetch data from the Codeforces API.

## Concepts Applied

Asynchronous JavaScript, Fetch API, Promises, DOM manipulation, event handling, Sets, Maps, array methods, sorting, filtering, error handling and heuristic-based recommendations.

---

Built as a hands-on JavaScript project to combine competitive programming, data analysis and web development.