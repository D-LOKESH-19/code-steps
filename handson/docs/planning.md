# planning.md: adding the Hands-on section

## Goal
The site already teaches HackerRank and LeetCode questions. Add a third section, **Hands-on**, with 51 lessons from the college skill sheet. Same lesson page, same animation, same custom input.

## Do not break
Name greeting, visitor / active counter, revision page, HackerRank and LeetCode pages, their links and saved data, theme.

## Steps
1. Read the existing `site/` code. Note the router, data loading, lesson page, player, input panel and styles. Run the build once before changing anything.
2. Copy `handson/data/q/*.json` into `site/public/data/q/` (ids start with `handson-`, so nothing is overwritten).
3. Copy `handson/data/index.json` to `site/public/data/handson.json`. Keep the old `index.json` as it is.
4. Replace `site/public/runner/tracer.py` with `handson/runner/tracer.py`. Keep the site's `worker.js`; it works unchanged.
5. Add a **Hands-on** button in the top bar (next to HackerRank and LeetCode) and a card on the home page. Route: `#/handson`.
6. List page: the 7 groups in `groups` order, each with its lessons. Show "S.No" and time. Reuse the existing list card and search.
7. Open a lesson with the existing lesson page. Back and Next stay inside Hands-on.
8. Test (see agents.md), then build.
