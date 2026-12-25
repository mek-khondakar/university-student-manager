# Campus Desk — University Student Manager

A responsive semester planner for tracking assignments, weekly classes, examinations and course attendance.

**[Open live demo](https://mek-khondakar.github.io/university-student-manager/)** · [GitHub profile](https://github.com/mek-khondakar)

## Desktop preview

![Desktop preview of Campus Desk — University Student Manager](docs/desktop-preview.jpg)

Captured from the live GitHub Pages deployment in a 1348 × 926 desktop browser.

A [responsive viewport preview](https://mek-khondakar.github.io/university-student-manager/docs/responsive-check.html) lets you inspect the five practice projects at 320, 390 and 768 pixel widths.

## Features

- Assignment creation, completion, priority and status filtering
- Weekly class schedule with day, course, time and room
- Exam dates and upcoming exam metric
- Course-wise attendance tracking and weighted overall attendance
- JSON export and local persistence

## Technology

HTML5, CSS3, JavaScript (ES modules), LocalStorage. No external UI frameworks or services are needed.

## Run locally

1. Clone this repository or download the source.
2. From the repository folder, run a static server:

   ```sh
   python3 -m http.server 8000
   ```

3. Open `http://localhost:8000` in a browser.

## Testing

Run:

```sh
node --test
```

Assignment, attendance and upcoming exam summary; attendance input validation.

## Structure

- `index.html` — responsive application layout.
- `style.css` — styling, responsive breakpoints and states.
- `app.js` — interaction and rendering.
- `utils.js` — shared helpers.
- `logic.js` — pure domain logic functions and calculations.
- `logic.test.js` — automated Node.js unit tests.
- `package.json` — dependency-free Node test command.

## Notes and limitations

The sample schedule and tasks are fictional. This is not linked to an official university system.

## Project context

A learning-oriented portfolio project created with AI-assisted development for the repository owner's study and practice. The source is available for review, learning and further improvement.
