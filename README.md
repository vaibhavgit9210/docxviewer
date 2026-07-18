# DOCX Opener

A single-page, in-browser `.docx` viewer. Drop a Word document onto the page (or pick one with the file button) and it renders as HTML instantly — nothing is uploaded anywhere, the file never leaves your browser.

Live: https://vaibhavkumar.is-a.dev/docxviewer/

## How it works

- Plain HTML/CSS/JS — no build step, no framework.
- The heavy lifting is done by [mammoth.js](https://github.com/mwilliamson/mammoth.js) (loaded from unpkg): the file is read into an `ArrayBuffer` with the File API and passed to `mammoth.convertToHtml()`, which unzips the docx and converts the document XML to clean HTML.
- Drag-and-drop and a standard file input both feed the same handler; conversion warnings are logged to the console.
- Dark/light theme toggle, persisted in `localStorage`.

## Files

- `index.html` — page layout (drop zone + preview panel)
- `app.js` — file handling, mammoth conversion, theme toggle
- `style.css` — styling for both themes

## Run locally

No tooling needed — just open the file:

```sh
open index.html
```

Or serve the folder if you prefer:

```sh
python3 -m http.server
# then visit http://localhost:8000
```

Note: mammoth.js is loaded from a CDN, so you need an internet connection on first load.

## Limitations

Only `.docx` is supported (not legacy `.doc`). Complex layouts, embedded objects, and most formatting beyond headings/lists/tables are simplified by mammoth's semantic conversion.
