# Portfolio · Accessibility report

WCAG 2.2 AA review. A Lighthouse score of 100 on entry does not cover interactions. Best-practice flags require human judgement.

| Criterion | Evidence | Action |
|---|---|---|
| 2.1.1 and 2.1.2 | scripts/smoke.mjs:42 checks audio controls, Escape and viewer actions. | Test full focus return and audio shortcuts with assistive technology. |
| 2.4.1 and 2.4.7 | Navigation.tsx:282 and styles/tokens.css:116 provide skip and focus. | Check skip order after the modal closes. |
| 1.1.1 | Work.tsx:236 uses image captions and the next preview is decorative. | Check that charts have an equivalent text interpretation. |
| 2.2.2 and 2.3.3 (AAA) | Opening.tsx:104 offers Escape. tokens.css:141 handles reduced motion. | Check pause for continuous effects. |
| 4.1.3 | Sections.tsx:397 announces copy success or failure. | Confirm screen readers finish before dismissal. |
| 1.4.10 | scripts/smoke.mjs exercises widths down to 320px. | Check zoom and actual mobile browser controls. |

## Automated checks

| State | axe rule, count and first target |
|---|---|
| / | No violations reported |
| /#projects | No violations reported |
| /#work/f1-specialist | No violations reported |
| /#work/watch-ai | UNVERIFIED |

Contrast (1.4.3), non-text contrast (1.4.11), target size (2.5.8), 200% zoom, focus obstruction (2.4.11), device VoiceOver and complete keyboard order remain UNVERIFIED beyond the tested states. Review at 320 CSS pixels with the keyboard and an actual screen reader. Check at least 24 × 24 CSS px or the applicable spacing exception for compact controls. Test failures with live regions and a throttled connection.

## Stage B verification

No axe violations in the three audited desktop states after changes. Project screenshots now declare dimensions. The mobile touch and keyboard smoke passed. Audio and dialogs still need real assistive technology testing.
