# Rezzekes Tegen – agent notes

Single-page static site for a futsal team's season stats. No build step, no
dependencies — just `index.html` (structure + all CSS inline), `app.js`
(render logic), and `data.js` (the data to edit).

## Editing data

`data.js` is the only file that normally needs changing week to week:

- `PLAYERS` – roster.
- `MATCHES` – our own played games, each with a full per-player line
  (present, goals, cards). Drives the match history tab and all player stats.
- `UPCOMING_GAMES` – our future fixtures. Move an entry out of here and into
  `MATCHES` once it's been played.
- `LEADERBOARD` – the league standings. An official "Klassement" image is
  the source of truth: copy it verbatim. When only results are given,
  compute the table from the previous one (sort: points, then goal
  difference), add a "Computed locally" comment, and replace it as soon as
  the official table arrives. Either way, check it against the sum of all
  played `LEAGUE_MATCHES` and that total goals for equal goals against.
- `LEAGUE_MATCHES` – every match in the competition (not just ours), grouped
  by `week`, plus a `{ week, bye: 'TEAM' }` entry for the team sitting out
  that week. Sourced from the league's own weekly results list. Entries
  with `date`/`time` and no score are future fixtures: they also feed the
  Agenda tab (`.ics` download). A catch-up round uses a fractional `week`
  (e.g. `9.5`) plus a `label` on one of its entries. Every team appears
  once per full week, and a return fixture swaps home and away. A forfeit
  keeps its score with `forfeit: true` plus a `date`; our own forfeits then
  show in the match history without counting in any stats.

For our own matches, player goals must add up to `goalsFor`; ask for
missing scorers instead of guessing. A forfeit gets no `MATCHES` entry. If
a pasted score contradicts the official table, say so.

Everything else (`app.js`, the HTML structure) rarely needs touching for a
routine data update.

Whenever `app.js` or `data.js` changes, bump the `?v=N` query on their
`<script>` tags at the bottom of `index.html` — the site is served with no
cache-busting otherwise, so returning visitors' browsers can keep serving a
stale script after a deploy. For a changed `logo.png`, bump its `?v=N` too.

If you edit data with a script, confirm the script succeeded before
committing.

## Testing changes

`file://` previews don't execute JS (static snapshot only). To verify a
change actually renders, serve the folder and load it over HTTP, e.g.:

```
python3 -m http.server 8123
```

then open `http://localhost:8123/index.html` in a real browser tab.

## Sponsors

`sponsors/` holds sponsor logos (PNG/SVG only, kept small — ~400px max
dimension is plenty for the footer). They're loaded at runtime via the
GitHub API (`app.js` → `loadSponsors()`), so a new file just needs to be
added to the folder and pushed — no index to update.

## Git

Origin is `git@github.com:Simon28101994/rezzekes-tegen.git` (SSH). Commits
go straight to `main` — no PR workflow in use here.

## Language

Site UI text is Dutch.
