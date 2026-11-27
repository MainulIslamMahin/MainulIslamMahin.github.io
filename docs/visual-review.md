# Visual review (E8), 2026-11-27

Captured with headless Edge at 1228×642 (the reference width), plus 375 px. Reference frames: planning doc 01.

| Checklist item | Result |
|---|---|
| Container edges about 62 px | Match (64 px at 1228) |
| Navbar 48 px, 16 px from the top, glass, tint shows through | Match. Lighter glass over the hero; card tints show through on scroll. |
| Hero: text column, 3-line balanced h1 | Match |
| Hero: photo bottom-right, head about 40% of hero height | Match (new 1106×1262 portrait) |
| Hero: bottom fade to white, logo strip in the fade | Match |
| Intro split about 22% / 58% with circular icon | Match |
| Skills cards about 400 px, 22 px radius, art in lower 60%, hover panel (divider, lime checks, dark arrow) | Match |
| Project cards: tint gradient, top row, 200 px meta column, 3 tiles at 12 px radius, 56 px sticky strips | Match. Card 03 uses phone frames (style B); empty tiles are tinted placeholders (O5). |
| Journey: centre line, numbered nodes, text left and card right with faded number | Match |
| Section spacing about 120 px, type scale, colours | Match |

**Deviation (accessibility):** the hero text scrim is darker than the doc 03 token (`rgba(34,52,70,.62 → .5 → 0)` instead of `.35 → 0`) because the measured contrast failed (sub-text 2.4:1). After the change: sub-text 4.7:1 or better, dim h1 phrase 3.4:1 or better, white h1 7:1. Doc 03 §K allows darkening the scrim; the text is unchanged.
