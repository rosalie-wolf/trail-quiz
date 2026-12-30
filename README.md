# Trail Quiz

A short quiz about staying safe on a hike. It runs entirely in the browser.

## What it does

- **Quiz:** answer five questions. Each correct answer earns one point, and the last screen shows your score, such as "You scored 5 out of 5".
- **Wrong answers:** you see why the answer was wrong, and you earn no point.
- **Past scores:** each finished quiz is saved in your browser. Select **Clear past scores** to remove them all.

The footer shows the commit and branch of the build you're looking at. On your own computer, it says `Build local · local`.

## Run it

You need Node 22.12 or newer.

```bash
npm install
npm run dev
```

To check the types and make a production build, run `npm run build`.
