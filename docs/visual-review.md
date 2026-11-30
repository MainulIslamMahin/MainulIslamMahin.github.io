# Visual, responsive and accessibility review, 2026-11-30

This replaces the 2026-11-27 review, which was inaccurate. It reported that the hero text contrast passed after sampling
only a few points at 1228 px, and it did not cover phone layouts properly. The portrait was then shrunk on phones and
tablets by a later change that was not rechecked.

## How it was tested
- Headless Microsoft Edge with device emulation (not physical devices; Safari and Firefox were not tested).
- Pages: home, `/projects/dcms/` and the 404 page (36 page and size combinations).
- Touch: 320×640, 390×844, 768×1024, 1024×768, 1228×642, 1440×800, and landscape 667×375, 844×390 and 932×430.
- Mouse: 1024×700, 1228×642 and 1440×800.
- "Before" is the live site (commit `9b08d62`), measured at 27 of the same combinations (without touch at 1228 and
  1440 px, and without 932×430). "After" is the local build.
- Contrast is measured from rendered pixels behind every line of text (1st-percentile point of each line), with the text
  hidden. The navbar is measured at repeated scroll positions down each page. Decorative text, text inside screenshots
  and the moving technology strip are not included.
- Also run: axe-core (WCAG 2.0, 2.1 and 2.2 A/AA, plus best-practice rules) on each page as loaded.

## Results
| Check | Before | After |
|---|---|---|
| Text lines below WCAG AA contrast, home page | 5 to 15 at every size | 0 (0 on all pages) |
| Lowest normal-text contrast (needs 4.5:1) | 2.2:1 (home page) | 4.96:1 (all pages) |
| Lowest large-text contrast (needs 3:1) | 1.9:1 | 3.66:1 |
| Lowest navbar contrast while scrolling (needs 4.5:1) | 1.1:1 | 5.3:1 |
| Portrait width at 320 / 390 / 768 px | 132 / 161 / 318 px | 282 / 343 / 480 px |
| Elements wider than the screen | Skill cards at 1024×700 | None |
| Portrait pixels behind hero text | None visible | None (text and portrait have separate columns at 900–1199 px) |
| Landscape menu: last item reachable | No (667×375, 844×390) | Yes, the menu scrolls |
| Tapping the current section in the menu | Menu stayed open | Closes and scrolls |
| Widening past the mobile layout with the menu open | Page stayed locked | Menu closes, page scrolls |
| Targets under 44×44 px on touch screens | 371 | 0 |
| Targets under 24×24 px, any device | 170 | 0 |
| Smallest text | 8.7 px | 12 px |
| "See it in DCMS" on the Backend skill card, 1024 px and wider | Cut off | Fully visible |
| axe-core violations reported | 17 | 0 |
| Broken images, page errors, clipped text | 0 | 0 |

Unit tests: 8 of 8 pass. No content or data file changed.

## Design comparison with the plan (doc 03)
| Item | Result |
|---|---|
| Navbar 48 px | 48 px with a mouse; 56 px on touch screens and below 900 px so that its buttons are 44 px |
| Navbar glass over the hero | Deviation: darker tint (`rgba(44,62,81,.74)`), needed for readable white links over the light shirt |
| Hero scrim | Deviation: darker and wider than the plan; a vertical scrim is used when the photo is above the text |
| Hero grey headline and paragraph | Opacity raised (.62 to .68, and .88 to .92) |
| Photo bottom-right, bottom fade, logo strip | Match at 900 px and wider; beside the text on landscape phones; above the text on portrait phones and tablets |
| Skill cards about 400 px tall | Deviation: 447 to 451 px at 1228 and 1440 px, and 486 px at 1024 px, so that the longest list fits |
| Project cards, sticky stacking | Rebuilt. Cards pin, stack, shrink slightly with depth and leave together at all sizes, phones included (the plan had no stacking below 900 px). Strips are 56 px, 52 px on phones, and 46 px in windows up to 500 px tall. With reduced motion the cards stack without shrinking |
| Project card images | Deviation from O5: placeholder tiles removed. From 640 px, words are on the left and real screenshots on the right; card 01 shows its two key numbers instead. Below 640 px the case-study button is a round arrow |
| Case study | Diagram arrows joined into one and centred; gallery rows end full at 900 px and wider and below 600 px |
| Secondary text on tinted cards | Deviation: `#4a505b` instead of `#5f6672`, for contrast on lavender |
| Journey, contact, fonts, wording | Wording and fonts unchanged; slightly larger small text, taller tap areas, tighter contact cards |

## Known limits
- With a mouse only, some buttons keep the compact 33 to 38 px design (the logo link is 28 px). All exceed 24 px.
- On phones, the architecture diagram scrolls sideways so that its text stays at 12 px or more.
- Text inside the app screenshots is small by nature; the gallery opens each one larger.
- In very short windows (320×568, landscape phones, desktop windows near 520 px tall) the later project strips overlap fully or partly, because the card itself fills the screen.
- Not tested: physical phones, Safari, Firefox, screen readers, Lighthouse.
