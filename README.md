# Circuit Lab · Midterm Prep

An interactive study site for Circuit Analysis, Chapters 8–11: network methods, network theorems, capacitors and inductors.

- Each chapter covers the background, the methods with diagrams, worked examples you answer as quiz questions, and video links.
- Each chapter ends with a final test built from the course sheet problems. Score more than 90% to unlock the next chapter.
- A final exam explains every mistake: what went wrong, what to look for, and how to improve.
- Progress is saved in your browser (localStorage).

## Run locally

Open `index.html` through any static server, for example:

```
python3 -m http.server 8000
```

Then visit http://localhost:8000.

## Files

- `index.html` – the page and app logic
- `content.js` – chapter lessons, examples, chapter quizzes, final exam, video links
- `sheet.js` – sheet problems used as the chapter final tests
- `img/` – circuit diagrams and graphs as themeable SVG (all drawn for this project); they draw themselves in on scroll and power up on hover or tap
