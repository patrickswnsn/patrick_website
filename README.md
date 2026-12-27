# patrickswanson.com

## Add a note

1. [Start a new file in `_posts`](https://github.com/patrickswnsn/patrick_website/new/main/_posts).
2. Name it with the date and a few words, like `2026-12-26-once-upon-a-potato.md`. The words become the web address: `patrickswanson.com/notes/once-upon-a-potato/`.
3. Write:

   ```
   ---
   title: Once upon a potato
   ---
   The first paragraph also shows up on the front page. [This is a link](https://verso.ink).

   Anything after that is only on the note's own page.
   ```

4. Press "Commit changes". The note is online a minute or two later.

**To point at something somewhere else**, add a `link`. The note gets its own little page, with the link at the end:

```
---
title: Failing is fun
link: https://jsk.stanford.edu/news/failing-fun
---
One or two lines that make people curious. These also show up in the list.

Then the best bits, in a few short paragraphs. People should get something out of it even if they never click.
```

**For something longer**, add a `summary`. The front page then shows that instead of the first paragraph. If it was published somewhere else first, add `original` with the address:

```
---
title: We're at the beginning of something better
summary: Small newsrooms used to die because they could only pay two people. Now two can be enough.
original: https://verso.ink/posts/beginning-of-something-better/
---
```

**For an interview or a podcast**, date the note to the day it came out and add these lines. All of them are optional:

```
outlet: falter
kind: Interview
language: German
```

`outlet` puts a logo above the note. The logos live in `images/outlets` and are listed in `_data/outlets.yml`. Without a logo there, the note shows the outlet's name as you wrote it. `kind` and `language` become the little tags.

A long note with two or more `##` headings gets a list of them beside the text on wide screens.

If a title has a colon in it, put the whole title in "quotes". For a picture, upload it to `images` and write `![What it shows](/images/name.jpg)`.

The front page shows the three newest notes in English and the three newest in other languages (two of each on phones). All of them are at `/notes/`, and people can follow along at `/feed.xml`.

## Change something else

- **The words on the front page:** `index.html`. The three big headlines are also in `page.js`, at the top. Change both.
- **The footer:** `_includes/footer.html`
- **The drawings:** `_includes/drawings/`
- **How it looks:** `style.css`

Everything on the `main` branch is live.
