# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

Personal website of Patrick Swanson (patrickswanson.com): one front page plus short notes. Vanilla HTML, CSS and JavaScript, assembled by the Jekyll that GitHub Pages runs on every push. No framework, no bundler, no third-party requests.

## Development

`main` deploys automatically through GitHub Pages (custom domain in `CNAME`). Pages builds with Jekyll by itself; never add a `.nojekyll` file.

Preview locally (Ruby needed, only for previewing):

```bash
bundle install
bundle exec jekyll serve
```

Cloudflare can also build a test copy of a branch (`wrangler.jsonc`, `.ruby-version`; build command `bundle install && bundle exec jekyll build`). The live site does not use it.

Opening `index.html` directly does not work: it contains Liquid tags.

## Architecture

- `index.html`: the front page
- `page.js`: the pen on the front page. No dependencies
- `note.js`: marks the current section in the list beside a long note
- `style.css`: all styling
- `_layouts/default.html`: head, SEO tags, JSON-LD. `_layouts/note.html`: one note
- `_includes/`: header, footer, one row in the list of notes (`note-row.html`, with `note-from.html` for its logo and date), and `drawings/` (inline SVG)
- `_posts/`: the notes, one Markdown file each. `docs/writing-notes.md` explains how to add one
- `notes/index.html`, `feed.xml`, `sitemap.xml`: generated from `_posts`
- `fonts/`: self-hosted Newsreader and Instrument Sans

### The front page stage

`.track` is 330svh tall and holds a sticky, full-screen `.stage` with three `.scene`s. Scroll position picks the scene. For each one, the pen strikes out the old ending, writes the new one, draws the picture, and only then does the text appear (`.told`), so there is one thing to look at at a time.

- `html.live`: the animated version. `html.calm`: three plain scenes stacked, used without JavaScript, with `prefers-reduced-motion`, or in very low windows. Both must always contain all the text.
- Every animation step checks a run id and throws `Stop` when a newer scene has started. Keep that when adding steps, or fast scrolling breaks.
- `pace` is how fast the pen works. A tap, a new scroll or a key while it is drawing makes it hurry (`hurry()`), and screens already seen in this visit go faster. There is deliberately no skip button. Use `tween` and `nap` for all timing, never `setTimeout`, or the pen cannot hurry.
- The headlines exist twice: `LINES` in `page.js` and the `h1`/`.tit` headings in `index.html`. Change both.
- Each drawing comes as `.wide` (computers) and `.slim` (phones). The path with class `desk` is the ground line, which `ground()` stretches to the full width.
- `REST` in `page.js` is where the pen waits, in each drawing's own coordinates. It must not cover a face or a word.

### Notes

Front matter: `title`, optional `link` (the piece the note is about; the layout puts it at the end as "Listen to the podcast", "Read the interview" and so on, depending on `kind`). Every card opens the note's own page, never another site, so a note with a `link` needs a few short paragraphs of its own, with only facts from the piece, optional `summary` (shown on the front page instead of the first paragraph), optional `original` (where it was published first; becomes the canonical address and keeps the note out of the sitemap) and optional `image` for sharing. For the list: optional `outlet` (a key in `_data/outlets.yml`, or any name), `kind` (Podcast, Interview, Video, Essay ...) and `language` (only when not English). Without a `summary`, the front page shows the first paragraph. The front page picks the `home_notes` newest notes without a `language` and the same number with one.

### Design

Outlet logos are one-colour SVGs in the ink colour, never in brand colours. White page, ink `#141414`, one blue `#1238E0`. Newsreader for everything people read, Instrument Sans for small labels. No other colours. `images/share.png` (1200x630) is the picture shown when a link is shared.

### Copy

The words are Patrick's own and were settled line by line. Do not rewrite them unasked. Keep it simple, clear and witty, never marketing. No prices.

Notes sound like Patrick explaining something to a friend: first what the thing is, then what he thinks and why, in plain full sentences with one real example. The title says what the note is about. The joke comes from what really happened, never from a skipped step or a snappy last line. Only facts and opinions he has actually said.

### Accessibility

Keep the skip links, landmarks, focus styles, `aria-label`s on the drawings, 44px tap targets and the calm version.
