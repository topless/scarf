# scarf · brand spec

Direction: **fan culture**. The scarf is the one fan object shared by football and basketball,
national teams and clubs. The brand stays neutral: wool, ink, one terrace red. Every team
brings its own colours as a knitted stripe. That stripe becomes the team's calendar colour, the
card header and the share image.

- Name: **scarf**, lowercase wordmark, always. "Scarf" only at the start of a sentence.
- Line: **Your colours, in your calendar.**
- Motto: **Wrapped in the game.**
- Trademark: a company named Scarf exists (scarf.sh, open-source analytics), a different product.
  Search EUIPO and the Swiss IGE before spending on anything printed. Not legal advice.

The brand came with the design handover of 16 October 2026. Its canvas, the Claude Design artifact
"Event schedule · brand directions", holds the same material visually: brand sheet, team page,
calendar-event spec, share card, product map. The HTML it handed over is in `reference/`: the team
page and the share card the pages and share images were ported from, and the picker page of the
#17 spike, which was not built.

## Colour tokens

| Token | Hex | Use |
|---|---|---|
| Wool | `#FBF8F2` | page ground |
| Ink | `#17171C` | text, outlines, dark bands |
| Terrace red | `#D7263D` | primary actions, links, the mark's band |
| Stand | `#6B675F` | captions, secondary text (4.5:1 on wool and white) |
| Chalk | `#E6E1D8` | rules, light borders |
| White | `#FFFFFF` | cards |
| Ink-muted | `#B8B4AC` | secondary text on ink |

Contrast notes: white text on Terrace red passes AA (4.9:1); Terrace red text on wool passes at
normal size (4.7:1). Never put Stand on red or red on ink.

## Team stripes

Each team has an ordered colour list taken from its flag or kit. Render as hard-stop stripes:

```css
/* two colours */   background: repeating-linear-gradient(90deg, C1 0 18px, C2 18px 36px);
/* three colours */ background: repeating-linear-gradient(90deg, C1 0 12px, C2 12px 24px, C3 24px 36px);
```

| Team | Colours | Calendar colour (C1) |
|---|---|---|
| Greece | `#0D5EAF`, `#FFFFFF` | `#0D5EAF` |
| Spain | `#AA151B`, `#F1BF00` | `#AA151B` |
| Denmark | `#C60C30`, `#FFFFFF` | `#C60C30` |
| Serbia | `#C6363C`, `#0C4076`, `#FFFFFF` | `#C6363C` |
| A club | from its kit and crest, each line of `src/clubs.ts` naming its source | the first colour, never white |

From a flag: its own colours as flag-icons draws it, in the flag's order (hoist to fly, top to
bottom), turned so the first, the calendar colour, is never white (Bulgaria's white, green, red
becomes `#00966E`, `#D62612`, `#FFFFFF`). Small emblems are left out: Liechtenstein is blue and red,
without its crown.

Stripe sizes: 12–14 px band as a card header (with a 1.5 px ink border below), 24–28 px band at the
top of a page or share card.

## Countries, clubs and sports

**Colour says who, lines say what.** Stripes alone collide (England and Switzerland are both red and
white), so a mark and a name always go with them (#130):

| Entity | Mark | Stripes |
|---|---|---|
| Country | its flag (from flag-icons) and its name | the flag's |
| Club | its crest and its name; the country's flag only as a small mark beside its home city and ground | the kit's |
| Competition | a ball icon and its name | none: nothing on it is a team |

A sport never takes a team colour: it is a ball icon, a line drawing of the pitch or court, and its
own words (kickoff and stadium, tip-off and arena). The icons and drawings live with each sport's
words in `src/page.ts`. The sport switch always toggles one entity's sports: a country's national
teams, or a club's own teams (Real Madrid, Barcelona, Bayern and Fenerbahçe have both on scarf). The tag names the federation for a national team
("Men's football · UEFA") and the competition for a club ("Men's basketball · EuroLeague").
The identity kit at `/kit/` (unlisted, `noindex`) shows every country, club, sport and team card side
by side: check it after adding a team, a club or a sport.

- Ball icons: stroke SVG like the other icons. The football is in ink, its pentagons filled (the
  centre one and the five cut by the rim) so dark and light patches alternate, with its seams at
  1.4 so the hexagons stay open at 18 px.
- Drawings: ink lines at 28 % opacity, stroke 1.6, on wool, between a card's stripe and its body.
  Decoration only: hidden from screen readers, the words do the telling.

**The one exception: the basketball is orange `#D9600F`**, the ball's own colour, used only for the
basketball icon. It passes the 3:1 that a meaningful graphic needs (3.5:1 on wool, 3.7:1 on white,
4.8:1 on ink) and sits at hue 24°, well clear of terrace red's 352°, so it never reads as an action.
The football icon stays ink. Where a sport has no team yet, its icon greys out to Stand like the text.

## Typography

Served from scarf.fan, not Google Fonts: variable WOFF2 files in `assets/fonts/` (latin and latin-ext,
with their SIL Open Font License), declared in `assets/site.css`. They are the files Google Fonts sends a
current browser for `family=Albert+Sans:wght@400;500;600;700&family=Bricolage+Grotesque:opsz,wght@12..96,300..800`;
a new weight or script is taken from that stylesheet the same way. The share images use static TTFs in `fonts/`.

| Role | Face | Size / weight / tracking |
|---|---|---|
| Wordmark | Bricolage Grotesque | 800, letter-spacing −0.045em, lowercase |
| H1 (page) | Bricolage Grotesque | clamp(44px, 6vw, 76px), 800, −0.04em, line-height 0.95 |
| H2 | Bricolage Grotesque | 34px, 700, −0.03em |
| Card title | Bricolage Grotesque | 40–44px, 700, −0.035em |
| Body | Albert Sans | 16–19px, 400, line-height 1.5 |
| Meta / labels | Albert Sans | 13–14px, 600 |
| Times | Albert Sans | `font-variant-numeric: tabular-nums` |

Fallback stacks: `'Bricolage Grotesque', system-ui, sans-serif` and `'Albert Sans', system-ui, sans-serif`.

## Logo

Mark: a tilted (−14°) striped band with fringe, `assets/scarf-mark.svg` (red band, wool stripes, ink
outline), drawn from that one file on every page. In the lockup it stays in brand colours on team
surfaces too: there the stripe carries the team colour. The one place the mark wears a team's colours is
the large scarf on the right of its share image, band in the first colour and knitted stripes in the rest
(`teamMark` in `src/share.ts`): each team in its own colours, as the line says.

- On ink backgrounds, outline and fringe become wool `#FBF8F2`.
- App icon / favicon: red `#D7263D` rounded square (radius ≈ 23 %), mark in wool with ink stripes.

Lockup: mark at 1.25× the wordmark's cap height, 10–12 px gap, baseline-aligned. Minimum mark size 24 px.
Never rotate the mark further, never stretch, never add a drop shadow.

## Components

- **Primary button**: Terrace red fill, white text, 700, height 52–56 px, radius 12 px.
- **Secondary button**: transparent, 1.5 px ink border, ink text 600, height 44–48 px, radius 12 px.
- **Scan tile**: beside the subscribe buttons on a screen with a mouse, never on a phone: white,
  1.5 px chalk border, radius 10 px, as tall as the two rows of buttons; the team page's QR code in
  ink (76 px) over "Scan on your phone" (12 px, 600, stand).
- **Nav pill / chip**: height 44 px, radius 999 px; a chip has a 1.5 px border, the top bar's nav pill
  none. A country chip carries its flag
  (20 × 15 px) at the left, a club chip a 20 × 15 px swatch of its kit stripes. "Add" chips use a
  dashed red border.
- **Sport switch**: a white pill holding one 40 px segment per sport (ball icon and name), the
  current one filled ink. Only on a page whose country or club has more than one sport.
- **Sport tag**: 34 px white pill, 1.5 px ink border, ball icon and "Men's football · UEFA".
- **Card**: white, 1.5 px ink border, radius 16 px, `overflow: hidden`; team cards open with a 14 px
  stripe header and a 1.5 px ink rule under it. Padding 24–28 px.
- **Club card**: a card that opens with the sport line (ball icon, Football or Basketball, the
  competition at the right), then the kit-stripe header, the crest slot (44 px), the club's name, the
  flag (16 × 12 px) with the home city and ground, the next game and "Games and subscribe". The
  whole card is one link to the club's page, named by the club: its name's link stretches over the
  card, and the focus ring goes round the card.
- **Club bar**: the top of a club's page: the crest (48 px), the club's name, under it the country line
  (flag, "Piraeus, Greece") linking to the country page, the club's own sport switch, and Share.
- **Competition rows**: the landing's competitions in one plain card, no stripes, a row each (side by
  side where three fit, divided by 1.5 px chalk): ball icon (28 px), name (22 px, 700), "36 clubs ·
  Tuesday and Wednesday nights", an arrow, and under the text the first six crests A to Z (28 px) with
  "+30" for the rest. The whole row opens the competition's page. Every club's chip sits under its
  row, hidden until the Find field asks for it.
- **Crest**: small, unmodified, beside the club's name, or in a competition row's line of six; until a club's file exists, a round swatch of
  its kit stripes stands in. Never in scarf's mark, a share image or the favicon, and never a
  competition's logo. With the crests comes a line in the small print of a club's page, and under
  the landing's competition rows and a competition's or a country's club cards: they are the clubs'
  trademarks, shown to say whose games these are, and scarf is not affiliated with any club or
  competition. A crest comes down on request, within days: the policy, not the page. The files and the
  go: #132.
- **Input**: height 44–46 px, 1.5 px stand border (chalk is under 3:1 on wool and white, too faint for a
  field's edge), radius 10 px, white.
- **Fixture row**: date block (Bricolage 800 28 px + Stand meta), title 22 px 600, meta 14 px Stand,
  tickets as a secondary button; rows divided by 1.5 px chalk.
- Icons: inline stroke SVG, 18 px, stroke 1.8, round caps. Never emoji.

## Voice

- Warm, communal, a little cheeky: the friend who always knows when we play. Cheerful about the
  team, the players and the game; never preachy.
- "We" is the team, "you" is the fan. Sentence case. No exclamation marks, no emoji, no em dashes.
- Times name their city ("21:45 in Volos"). Unknowns are said plainly: "time not announced",
  "venue not announced". Never TBA, TBC, "don't miss out", "notification".
- Colour comes from the teams, never from us: no gradients, no decorative red fills, one red element
  per screen is plenty. The orange basketball is the one sport colour (see Countries, clubs and sports).

## Design system

The brand as a browsable design system, built from this file, `assets/brand-tokens.css`, `assets/site.css`
and the marks, icons and drawings in `assets/` and `src/page.ts`:
[scarf design system on claude.ai](https://claude.ai/artifact/AcsMKUmVFMtBqYnPmt8D3N) (issue #117). It holds the tokens with a usage note each, this spec as a brand book,
the fonts, the marks, and a live preview per component, rendered with the site's own stylesheet. Its
`tokens.json` records the commit it was taken from.

The repository is the source. When a token, a face, a mark or a component changes here, refresh the design
system from the code rather than editing it on the page: its files mirror the paths above, so a change to
one of them is a change to the matching file there. The clubs (#130) changed the grammar and added the
club card, the club bar, the competition card and the crest; the system was refreshed from that code on
2 November 2026 (version 8, from commit 4f1a301). A later change here goes the same way, never the other
way round.
