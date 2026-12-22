# agents.md: rules for the agent

- **Extend, do not rewrite.** Reuse the existing components (card, code block, player, visual views, input panel) and hooks. Add only the Hands-on list page and its data loader.
- Keep the same look (blue and white glass). No new UI library.
- Lesson data is generated and tested. Do not edit code, outputs or traces by hand.
- Where the old code assumes only two sites (`hackerrank` / `leetcode`), for labels, filters, breadcrumbs or colours, add `handson`. `level` holds the group key for hands-on lessons, not easy/medium.
- `number` is 1 to 51 across the section. `sheet_no` is the sheet's S.No.
- `run.limits` (only on some lessons) is read by `tracer.py`; pass `run` to the worker unchanged.
- Class-based lessons (linked lists) show nodes as `Node(3)` chips. That is expected.

## Done means
- [ ] `#/handson` lists 51 lessons in 7 groups
- [ ] A lesson opens, steps play with next / previous, Python and Java highlight
- [ ] Custom input works on at least one lesson from each group
- [ ] Wrong input shows the rule, page does not freeze
- [ ] One HackerRank and one LeetCode lesson still work
- [ ] Phone width looks right
- [ ] `npm run build` passes
