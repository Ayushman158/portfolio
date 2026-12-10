# Ayushman Bharadwaj — portfolio

Read this before any design or code change. It records decisions Ayushman has
already made, so they are not re-litigated or rebuilt from scratch.

## What the site is for

- Goal: make a recruiter or hiring manager curious enough to talk to him, in
  about 40 seconds. It does not need to explain everything; the interview deck
  does that.
- Target: a remote UX/UI or design-engineering role. What sets him apart is
  that he actually ships code (and came from security engineering); his own
  point is that what he cares about is the unique part, the background only
  supports it.
- Four selected case studies, in this order (Dec 2026): Trellis, the Client Commitment Tool (renamed 9 Dec 2026),
  (work in progress, newest), Signal (Delhi Metro wayfinding), Kizuku (iOS app),
  Hoychoy Cafe (shipped client service, real orders).
  Everything else lives in Craft, the drifting band on the homepage (`/#craft`).
- Before changing any design decision, show him 2–3 options with the trade-off
  and a recommendation. Do not overwrite work with your own pick.

## Stack and workflow

- Next.js 14 App Router (server-rendered), React 18, Tailwind 3, `motion`
  (Framer Motion) for entrances, `matter-js` only where physics is needed.
  Global styles and tokens live in `app/globals.css`.
- Hosted on Vercel. `craft-layer` is the working branch; `main` is production
  (ayushman-bharadwaj.vercel.app). Push to `main` only when he asks to go live.
- Dev server: the `portfolio-dev` entry in `.claude/launch.json`, port 3111.
  Never start a second dev server or run `next build` in this folder while one
  is running: they share `.next` and the other breaks (500s, missing chunks).
- Video tools: there is no system ffmpeg. Use Remotion's bundled binary in
  `~/signal-video/film/node_modules/@remotion/compositor-darwin-arm64/` with
  `DYLD_LIBRARY_PATH` set to that folder.
- Comment every non-obvious block in plain words (what it does and why), so he
  can make small edits himself.

## Storyboard: what a visitor meets, in order

1. **First screen.** Fills the screen, after dnbls.com: the full name on one
   line, centred and sized to the column, "Ayushman [photo] Bharadwaj": a small window between first and last name crossfades through
   his photos (public/hero/frame; hover shows colour and pauses). In the
   bottom-left corner, the intro: key points marked in colour, the rest plain and fully readable
   (edited-intro.jsx, mode "mark"; the blurred filler was removed at his request
   in Nov 2026, and a pointer-lens mode was set aside as harder to read). Above,
   the lamp's light as a pale checkerboard (kilim two-tone in light mode) that
   answers the mouse, hides Assamese motifs when the mouse rests, and gathers
   into the photo window on scroll (pixel-glow.jsx). The lamp cord at the top
   right. No loader.
2. **Selected work.** (Dec 2026, his call) Client Commitment Tool leads at full
   width (work in progress; the card is a live cloud-shader sky behind its
   screens, `app/client-commitment/case-tile.jsx`), then Signal at full width,
   then Kizuku and Hoychoy side by side on desktop, stacked on mobile. Each has a large image, title, short
   description, and outcome. A card grows into its case study and shrinks back.
3. **Craft** (was "Exploration", renamed Nov 2026). The checkered strip, then
   the display line "I explore a lot." with a typed note on the right
   ("experiments · sketches · small tools"); the nav calls it "craft". Hazel peeks over the strip above the title's end.
   Then every experiment in one band of rounded photos that drifts left on its
   own, seen through a curved "VR screen" lens after hanif.rest: flat and sharp
   in the middle, flaring taller with a sideways smear and a faint pink/cyan
   fringe at the edges (WebGL, `app/components/band-lens.js`; the band is
   `exploration-band.jsx`, tuned values in its BAND). Hover shows the piece's
   name beside the cursor while the band keeps drifting. Drag with a finger or
   mouse, or swipe sideways on a trackpad. The band glides after a flick and
   resumes drifting. Tap or click to open. On phones, the middle piece is named
   under the band. Live dials are at `/lab/band` (DialKit, noindex).
4. **Ending: the listening corner.** "Email me ↗", socials and nav on the left;
   on the right, his room: a record console with plants, a moka pot, a mushroom
   lamp, a guitar, two posters (Koi Wishing Pond, Aipan art) and a rug. Every
   object responds to a tap. The bottom line: copyright, "thanks for rolling
   by", back to top.

- There is no separate Exploration page any more: `/archive` redirects to
  `/#craft`, and every "back to" link and the nav point there.
- Case studies: Signal, Kizuku, Hoychoy, Banyan, Koi. A ticked status bar on
  the left edge marks the section you are in.

## Art direction

**Feel.** Editorial and quiet at rest, like a printed book of work, crafty in
the details; the warm room lives in the footer. Bohemian, but minimal: one touch at a time, never layered pattern.
His moodboard (Pinterest "Interior design") is 1970s rooms: cream walls,
walnut, orange mushroom and arc lamps, framed graphic posters, records, plants.

**Colour.** (11 Dec 2026, his call, from the taste canvas in `taste/skshi`)
Light theme: near-white paper `--ground #FAFAF8`, `--raised #F0F0ED`,
`--rule #E2E2DE`, and every word black `#0A0A0A` (`--muted` and `--faint` are
black too; hierarchy comes from size and weight, never colour). Dark theme:
warm near-black, every word `#F2EFE9`. No colour emphasis in text. Never use
terracotta `#B4664F` anywhere: he finds it reads as AI-made. Other colours
(the lamp's orange `--lamp #E8731A` for glows, project and brand colours,
pictures) are fine. Choose Assam's standalone page keeps its own identity.

**Type.** Figtree for portfolio headings, body copy, and labels, with shared
size tokens in globals.css. Reenie Beanie is for handwritten details, and
Geist Mono is for technical data. Embedded products use their own type.
17px root. Five sizes only (Dec 2026, his pick "A"): `--type-meta` 15,
`--type-body` 19, `--type-title` 44, `--type-display` 144, `--type-poster`
400px on desktop, each with its own `--track-*` letter spacing.
One weight rule (11 Dec 2026): everything at the title size and up is Light
(300); meta and body are Regular (400); the only exception is a subheading set
at the body size, which is Medium (500). Product screens, sign artwork and
diagrams keep their own type. Homepage: hero version 3 ("split") is the
default, Selected work is the card grid on the hero's track (one left edge).

**Layout.** One left edge for the whole page; text narrows to a reading
measure (`.measure`), figures and work use the wide track (`.track-wide`).

**Objects, not widgets.** Replace default UI with something from a real
object: framed prints, taped polaroids on a dotted board, a paper tag, a pull
cord, a pinned note. No stock sliders, carousels, gradient washes or generic
cards.

**Motion.**
- One scroll motion site-wide (`app/components/page-reveal.jsx`): figures and
  headings below the fold rise 28px once, 0.8s. Inertia scrolling (Lenis,
  gentle, wheel only) is on site-wide since Nov 2026, at his request.
- Hover never moves a copy of an illustration off itself. On the footer art,
  hover brightens the object in place; anything that moves (a door, the rug's
  dust, a poster) is its own layer.
- Ease out on arrival, quicker on the way out; springs only for small playful
  moments (Hazel's rise).
- Every animation has a Reduced Motion state: finished, static, or absent.

**The motif: Hazel.** His golden retriever, as a small textured illustration
(`public/exploration/hazel-peek.png`), 42–54px. She peeks over the Exploration
strip next to the title, nods with a tiny brick heart, and goes back down.
Tapping her spot brings her up again. She is a small delight for a reviewer:
keep her small, rare and contained. Never page-wide.

**Footer interactions** (`app/components/listening-corner.jsx`): turntable
plays (record spins, notes rise), lamp switches the room's light, plant gets
watered (its tag says "water me", then "thank you!"), guitar and moka pot
respond, doors slide ajar, a light runs over the records, the rug puffs dust,
the posters straighten as the footer scrolls in. No captions for these; the
plant tag and the sign-off are the only words in the room.

## Writing

- His voice: plain first person, short complete sentences, specific. No
  aphorisms, no "passionate about", no clipped poetic lines.
- Interface labels are lowercase ("selected work", "read the story →").
- Case studies follow the senior reviewers' rules: plain section titles ("The
  problem", "What I found"), situation and problem in the first screen,
  outcomes high up, before and after near the top, constraints and trade-offs,
  visuals before text.
- Never invent metrics. Unshipped work says "not yet tested with users".
  Signal is labelled "a concept for DMRC, not affiliated".

## Tried and rejected: do not rebuild unless he asks

- Cream on the homepage only (one paper for every page).
- The home gradient strip, extra footer lines, field notes on About.
- Layered bohemian treatments (arches plus woven bands plus patterned frames).
- An orange mushroom-lamp shade on the top lamp cord.
- Per-object captions in the footer, and the rug lifting to show sketches with
  an "under the rug" line.
- The strip placed under the Exploration title (unbalanced).

## References he likes

devyanism.framer.website/works and melissachanyc.framer.website ("clean and
minimal yet crafty"); manyaa.me/works/scam-prevention and jeevanshunarang.com
(from a Blinkit lead's review: one specific problem and outcome per project);
his Pinterest board in.pinterest.com/ayushman15899/interior-design/.

## Checklist status (November 2026)

- Done: Signal cut to its story (about 13 screens) at `/signal`; the full
  system stays at `/signal/detail` (noindex) for interviews. Both render from
  `app/signal/content.jsx`, where `detail &&` marks full-version-only parts.
- Done: `/resume` opens `public/Ayushman_Bharadwaj_Resume.pdf`, a copy without
  the phone number (built from `~/Downloads/resume-v2/variants/resume-public.html`;
  referral, hiring-manager and cold-application versions sit beside it).
- Done: Hoychoy has a before/after under its overview: one plain sentence
  and an animated order relay (`OrderRelay` in `app/case-study/diagrams.jsx`)
  built from the page's own CHAIN steps and the owner's pilot times.
- Started: short clips instead of stills. Signal's "One visual system" opens
  with `public/signal/clips/sign-in-place.mp4`, drawn frame by frame in Python
  (the bundled ffmpeg has no overlay or fade filters) and encoded with ffmpeg.
- Open: clips for Kizuku and Hoychoy; a slide deck built from
  `/signal/detail`.
