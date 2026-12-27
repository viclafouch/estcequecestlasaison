[![The products in season in December](.github/screenshot.webp)](https://www.estcequecestlasaison.fr)

# Est-ce que c'est la saison ?

Which fruits and vegetables are in season in France, [on the web](https://www.estcequecestlasaison.fr) and [on iPhone](https://apps.apple.com/fr/app/id6761363386).

## Run it

```bash
pnpm install
cp .env.example .env.local
pnpm dev
```

## Add a product

1. Add it to `packages/shared/src/data/produce.json`.
2. Run `pnpm generate-images` and accept its picture, then `pnpm optimize-images` and `pnpm generate-og`.
3. Add its picture to `apps/mobile/constants/produce-images.ts`.
