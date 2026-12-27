# estcequecestlasaison

Tells whether a fruit or a vegetable is in season in France: a website, live, and an app, live on the App Store. The product speaks French only; the code and the docs are in English.

`knowledge/` holds what the product wants to be and why. Open the page your task touches, from [its index](knowledge/README.md), before you change what a person sees or pick a direction.

- **The site and the app say the same thing about a season.** The rule lives once, in `packages/shared`, and a change of it shows on both.
- **React has one version for the site and the app**, the one the Expo SDK asks for.
- **`typescript` stays in `apps/mobile`** because Expo refuses to start without it. `tsrs` checks the types.
- **The dev server is Victor's**, already running on his side.
