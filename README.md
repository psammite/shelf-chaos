# Cat Shelf Chaos

Laurel has 75 seconds and one goal: make the living room considerably less tidy.

The game is a single-page React and Matter.js app. Everything runs in the browser, including physics, sound, settings, and the high score. There is no API or account setup.

## Run it locally

You’ll need a recent version of Node.js.

```sh
npm install
npm run dev
```

Vite will print the local address. To check the same files used in production:

```sh
npm run build
npm run preview
```

The finished site is written to `dist`.

## Controls

- A/D or the arrow keys: move
- Space: jump
- E or X: swat (hold, then release for a stronger hit)
- P or Escape: pause
- R: restart the round

Touch controls appear automatically on phones and tablets.

## Deploy to Vercel

### From GitHub

1. Push this repository to GitHub.
2. In the Vercel dashboard, choose **Add New → Project** and import the repository.
3. Check the build settings below, then select **Deploy**.

### From the Vercel CLI

Install the CLI and sign in if you have not used it before:

```sh
npm install --global vercel
vercel login
```

From the repository folder, create a preview deployment with `vercel`. Use `vercel --prod` when the production version is ready.

### Build settings

| Setting | Value |
| --- | --- |
| Framework preset | Vite |
| Build command | `npm run build` |
| Output directory | `dist` |
| Install command | `npm install` |

The game stays at the root URL and does not use client-side routes, so it does not need a `vercel.json` rewrite. Refreshing the page serves the root document normally. Assets use Vite’s generated production paths and work over Vercel HTTPS without environment variables.

## Checks

```sh
npm run typecheck
npm run lint
npm test
npm run build
```

High scores and preferences live in browser local storage. Clearing site data resets them; the Settings panel also has a best-score reset.
