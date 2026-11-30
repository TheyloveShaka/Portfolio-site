# Projects redesign: reference hunt

Captured 2026-11-29. Working material only, never shipped. Point at moves, not whole sites.

Composite on the table:
- **Grid:** Robin's card and caption (1), Cuberto's stagger and mixed devices (4), Collider's scene bleed (6).
- **Project window:** Robin's sticky rail with name, Repo and Live (1), Brittany's overlap zigzag (2), Tubik's cut-at-sections rule (7), CSS scroll reveal (9). Codrops reassembly (8) optional as a finale.

---

## Direct sector

### 1. Robin Ahmed: https://robinsweb.net

![Robin grid](refs/projects/01-robin-grid.jpg)

**Steal (grid):**
- The right column starts one heading lower, with the "✦ Some Recent Projects" eyebrow and the condensed headline at its top.
- The ghost word is set in each project's own typeface, clipped by the card's top edge, with the device covering its lower half.
- Caption: condensed title, one sentence, pill.

![Robin project page](refs/projects/01-robin-project.jpg)

**Steal (project page):**
- A sticky left rail holds the name, industry, platform, services and a Live Preview button.
- Tall presentation images scroll on the right.
- The rail is where our name, Repo and Live links go.

**Watch out:** every image is a hand-made composite. Seven projects with several images each is real asset work.

### 2. Brittany Chiang v4: https://v4.brittanychiang.com

![Brittany zigzag](refs/projects/02-brittany-zigzag.jpg)

**Steal:** the image spans about 7 of 12 columns and the text card about 6 from the opposite side, so they overlap by one column. The copy sits on the image edge, and the sides swap every row. This is the left/right slice rhythm with words in the gaps.

**Watch out:** her images are tinted until hover. Ours are the content, so no tint.

### 3. Dennis Snellenberg: https://dennissnellenberg.com/work

![Dennis grid view](refs/projects/03-dennis-grid.jpg)
![Dennis list view](refs/projects/03-dennis-list.jpg)

**Steal:**
- Filter pills with superscript counts.
- Round list and grid toggle.
- List rows with Client / Location / Services / Year columns.

For us this maps to XP Explorer's View menu: Thumbnails vs Details.

**Watch out:** list view hides the mockups, so grid must be the default.

---

## Aspirational cross-sector

### 4. Cuberto: https://cuberto.com/projects/

![Cuberto top](refs/projects/04-cuberto-top.jpg)
![Cuberto grid](refs/projects/04-cuberto-grid.jpg)

**Steal:**
- Two columns, with the right column dropped about a third of a tile.
- Near-square rounded tiles, each showing a device staged on one flat tint per project.
- One-line caption: bold name, then the sentence.
- Phone, laptop and tablet alternate so the same silhouette never repeats back to back.

**Watch out:** their scenes are 3D renders. We would fake them with flat colour, shadow and photo backdrops.

### 5. Clay, Slack case study: https://clay.global/work/slack

![Clay intro](refs/projects/05-clay-intro.jpg)
![Clay blocks](refs/projects/05-clay-blocks.jpg)

**Steal:**
- A coloured title band holding the name and one line.
- An intro paragraph with a meta list (services, live link) on the right.
- Repeating blocks of a small heading and a two-line paragraph beside the screen.
- Thick plain black rounded bezels instead of realistic hardware.
- One row showing every breakpoint side by side.
- A "Next Case Study →" footer.

**Watch out:** too much prose for a window. Cap paragraphs at two lines.

### 6. Collider: https://www.drinkcollider.com

![Collider](refs/projects/06-collider.jpg)

**Steal:**
- The word spans about 90% of the width, and the product overlaps its bottom third.
- One full-bleed scene sits behind everything.
- For our cards, the scene is the project's own hero image carried past the device (the Antarctica card move): word in front of the scene, behind the device.

**Watch out:** one big image per card adds up. Ship AVIF or WebP at card size, with nothing animated.

### 7. Tubik, Credentially case study: https://tubikstudio.com/blog/credentially-webdesign-webflow-development/

![Tubik plates](refs/projects/07-tubik-plates.jpg)
![Tubik plates 2](refs/projects/07-tubik-plates-2.jpg)

**Steal:**
- Each section is cropped out of the full-page screenshot onto its own pale plate with generous padding.
- Each plate is followed by a heading named after that section.
- The cutting rule: cut at section boundaries, never mid-section.

**Watch out:** a single centred column of long prose reads like a blog. Take only the cutting rule and the plates.

---

## Motion and interaction studies

### 8. Codrops, On-Scroll Layout Formations: https://tympanus.net/Development/OnScrollLayoutFormations/

![Codrops formation](refs/projects/08-codrops-formation.jpg)

*Demo preview image from its GitHub README. The live demo sits behind a Cloudflare bot check, so scroll frames were not captured.*

**Steal:** the section pins while pieces fly in from offsets and lock into the final grid, using GSAP ScrollTrigger pin and scrub. For us this becomes a finale: at the end of a project window, the slices reassemble into the complete page.

**Watch out:**
- Pinning inside the window's own scroll container needs the `scroller` option.
- It adds GSAP.
- It needs a reduced-motion fallback.

### 9. Scroll-driven Animations, image reveal: https://scroll-driven-animations.style/demos/image-reveal/css/

![CSS reveal mid-scroll](refs/projects/09-css-reveal.jpg)

*Two frames mid-scroll: the image opens from a small faded crop to full.*

**Steal:**
- CSS only: keyframes go from `clip-path: inset(45% 20%); opacity: 0` to `clip-path: inset(0); opacity: 1`.
- Timing comes from `animation-timeline: view()` and `animation-range: entry 25% cover 50%`.
- It runs off the main thread and tracks the nearest scroll container, so it works inside an XP window.

**Watch out:** check Firefox support, and wrap it in `@supports` so unsupported browsers just show the slices.

---

## Deliberate outlier

### 10. Work & Co, Grid: https://work.co/grid/

![Work & Co grid](refs/projects/10-workco-grid.jpg)

**Steal:**
- The whole site is shown as a grid of framed mini pages on flat grey, each with a label above.
- No devices at all.
- For us, the XP window is already the device. A grid of mini XP windows, each with the project name in its title bar and the real top of the site inside, could replace mockups entirely.

**Watch out:** it fights the Behance look you asked for and loses the scene-and-word drama.

---

## Verdict

Shaka, 2026-11-29: "go with your composite", fitted to the XP window.

**Taking**
- From Robin (1):
  - the right column starting one heading lower;
  - the "Some recent projects / Selected work that delivers results" heading;
  - a ghost word in each project's own typeface behind the device;
  - a caption of title, one sentence and a label.
  - His sticky rail becomes the viewer's fixed top bar: name, badge, Live site, Repo.
- From Brittany (2): the zigzag rows, with the shot on 7 of 12 columns and the note on 6, overlapping by one column.
- From Cuberto (4): a different device silhouette on every neighbouring card (laptop, laptop and phone, phone, laptop, display, phone, laptop).
- From Collider (6): the site's own hero carried past the device as the backdrop on Kaga Systems, My Land Vault, Irongrid, Cheers and UWA.
  - The Venue Menu and eTaxi use a flat brand tint instead.
- From Tubik (7): full pages cut at section boundaries only.
- From the CSS reveal (9): `animation-timeline: view()`, using transform and opacity only.
  - Wrapped in `@supports` and no-preference reduced motion, and switched off in low-power mode.
- XP fit:
  - the explorer chrome rows;
  - a filename strip under every shot;
  - an address row with the live URL;
  - one green button per window;
  - the project name in the window title bar.

**Rejecting**
- Robin's pills: replaced by the existing concept badge.
- Codrops reassembly finale (8): it would add weight for little gain.
- Dennis list view (3).
- Work & Co grid (10).
- Walkthrough videos: removed.
