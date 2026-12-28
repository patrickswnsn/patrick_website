# Writing a note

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

## A note about something on another site

Add a `link`. The note still gets its own page, with the link at the end. For an interview or a podcast, use the date it came out. The last three lines are optional.

```
---
title: Is the AI race over? No.
link: https://example.com/the-interview
outlet: zdfheute
kind: Interview
language: German
---
```

- `outlet` puts a logo above the note. The logos are in `images/outlets` and listed in `_data/outlets.yml`. Without a logo there, the note shows the name as you wrote it.
- `kind` and `language` become the little tags. Leave out `language` if it is English.

## A longer piece

Add a `summary`. The front page shows it instead of the first paragraph. If the piece was published somewhere else first, add `original` with the address, so search engines know.

```
---
title: Failing is fun
summary: At Stanford I took a class in improv theater.
original: https://jsk.stanford.edu/news/failing-fun
image: /images/improv-class.jpg
---
```

`image` is the picture people see when they share the link. With two or more `##` headings, wide screens show a list of them beside the text.

## Good to know

- If a title has a colon in it, put the whole title in "quotes".
- For a picture, upload it to `images` and write `![What it shows](/images/name.jpg)`.
- The front page shows the three newest notes in English and the three newest in other languages (two of each on phones). All of them are at `/notes/`, and people can follow along at `/feed.xml`.

- To change the three “New here?” picks on both pages, edit `_includes/start-here.html`. Use the post filename without `.md` inside each `post_url` tag.
