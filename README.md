# patrickswanson.com

The personal website of Patrick Swanson, a journalist who teaches people to build things, makes news anchors dance and makes things.

[![The front page: a blue pencil has just drawn a row of dancing news anchors](docs/screenshot.png)](https://patrickswanson.com)

A pencil writes the headline, crosses out the ending, writes a new one and draws the picture to go with it. Below that are a short bio and [notes](https://patrickswanson.com/notes/).

## How it works

Plain HTML, CSS and JavaScript. There is no framework, no tracking and nothing loaded from other sites. GitHub Pages puts it together with Jekyll on every push to `main`.

- **The pencil** is under 500 lines of JavaScript, without any libraries, in [`page.js`](page.js). It draws inline SVG paths one stroke at a time. If you scroll or tap while it is busy, it hurries up.
- **The calm version** shows the same words and drawings without any movement. You get it if your device asks for reduced motion, or if JavaScript is off.
- **The notes** are Markdown files in [`_posts`](_posts).

## Run it on your computer

You need Ruby.

```bash
bundle install
bundle exec jekyll serve
```

Then open <http://localhost:4000>.

## Change something

| What | Where |
| --- | --- |
| Add a note | [`docs/writing-notes.md`](docs/writing-notes.md) |
| The words on the front page | `index.html` (the three headlines are also at the top of `page.js`, so change both) |
| The footer | `_includes/footer.html` |
| The drawings | `_includes/drawings/` |
| How it looks | `style.css` |

Everything on `main` is live.

## Credits

Set in [Newsreader](https://github.com/productiontype/Newsreader) and [Instrument Sans](https://github.com/Instrument/instrument-sans), both under the SIL Open Font License (see [`fonts`](fonts)). The logos belong to their outlets. Words, drawings and photos © Patrick Swanson.
