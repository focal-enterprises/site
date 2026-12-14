# Apple design skill, checked against Apple's own guidelines

**Skill found:** `apple-design` in [emilkowalski/skills](https://github.com/emilkowalski/skills), commit `f2a50de` (MIT), vendored at `.claude/skills/apple-design/`. It turns Apple's WWDC design talks into rules for the web.
**Checked against:** Apple Human Interface Guidelines, pages Motion, Layout, Typography and Accessibility (Markdown versions at developer.apple.com/design/human-interface-guidelines/<page>.md), read 2026-12-07.

## What the HIG says that matters for this site

| HIG page | Point (paraphrased) | What the skill says | Match |
|---|---|---|---|
| Motion | Add motion with purpose; don't let it overshadow the experience | §3, §4, §17: restraint, purpose | Yes |
| Motion | Make motion optional; never the only way to show something important | §14 | Yes |
| Motion | Feedback motion should be brief and precise | §1 (press feedback in about 100 ms) | Yes |
| Motion | Avoid motion on interactions people do often | §13 "utility": feedback only where it earns its place | Yes |
| Motion | Let people cancel motion; don't make them wait | §3 interruptibility | Yes (we have no gestures; applies to the menu) |
| Accessibility | With Reduce Motion: swap x/y/z transitions for fades, tighten springs, avoid animating into and out of blurs | §14: cross-fades, drop overshoot | **Partly.** The skill keeps blur animations. HIG says avoid animating blur under Reduce Motion, so the blur icon crossfade becomes a plain opacity crossfade then |
| Accessibility | Default control size 44 x 44 pt, minimum 28 x 28 pt (iOS); about 12 pt padding around bezelled controls, 24 pt around plain ones | §10 adds about 10 px hit padding | Yes. Our `--hit-min` is 48 px |
| Accessibility | Allow 200% text enlargement; contrast 4.5:1 up to 17 pt | §15: rem/em spacing | Yes |
| Typography | Avoid light weights; build hierarchy from weight, size and colour; use few typefaces | §15 | Yes |
| Layout | Order by importance; align to scan; group related items; progressive disclosure; controls differ from content | §12, §16 | Yes |
| Layout | Layout is about space available, not device type | not covered by the skill | Our CSS uses container and media widths already |

The HIG pages fetched do not describe concentric corners. That idea comes from Apple's WWDC 2025 design talks, which the Layout page links; we keep our own formula in `src/styles/base.css` and `src/lib/radius.ts`.

## What does not apply to a brochure website

Springs, velocity hand-off, momentum projection, rubber-banding, 1:1 drag tracking (skill §2, §4-§6, §9): the site has no drag, sheet or flick. Marked N/A in the checklist.
"Default to the system font" (§15): we keep IBM Plex and the chosen display face, by your decision.
Haptics and sound (§13): not used on a website.

## What we apply on the Home PR (rows 11.17 to 11.24 in the checklist)

Deference (content first, the phone bar and header stay light); concentricity; purposeful, brief, cancellable, optional motion; spacing around tap targets; type hierarchy; 44 pt (48 px) targets; apple.com as a reference for one message per section and photo-led storytelling.
