# estcequecestlasaison

Check whether a fruit or vegetable is in season in France.

- **Web**: [estcequecestlasaison.fr](https://www.estcequecestlasaison.fr)
- **iPhone**: [on the App Store](https://apps.apple.com/fr/app/id6761363386), offline, free, with no ads

What it wants to be: [`knowledge/`](knowledge/README.md).

## Installation

1. Clone the repo
2. `pnpm install`
3. `cp .env.example .env.local` and fill in the values

`GOOGLE_API_KEY` is only required for `pnpm generate-images` (not needed for dev/build).

## Adding a fruit or vegetable

1. Add the object to `packages/shared/src/data/produce.json`
2. `pnpm generate-images` — generates the image via Gemini AI with interactive validation (`o` accept, `n` regenerate, `s` skip)
3. `pnpm optimize-images` — creates WebP variants for web (256w, 512w) and mobile (1024w)
4. Add the import and its map entry in `apps/mobile/constants/produce-images.ts` (alphabetical order)
5. `pnpm generate-og` — creates the Open Graph image
6. `pnpm lint:fix && pnpm test`

## License

UNLICENSED
