# AGENTS.md

## Produit

**estcequecestlasaison.fr** — Savoir si un fruit ou légume est de saison en France.

- **Web** : SEO + AdSense
- **Mobile** : Offline, gratuit, sans pub
- **Données** : 80 produits, JSON statique, français uniquement

---

## Monorepo

```
apps/web/      → TanStack Start
apps/mobile/   → Expo
packages/shared/ → Données + Types + Helpers
```

Chaque app a son propre `AGENTS.md`.

---

## Plans

| Plateforme | Fichier                  |
| ---------- | ------------------------ |
| Web        | `.claude/plan-web.md`    |
| Mobile     | `.claude/plan-mobile.md` |

**Avant chaque tâche** : lire le plan de la plateforme concernée.

---

## Commandes

```bash
pnpm typecheck   # tsrs (TypeScript en Rust) sur la racine et chaque package
pnpm lint        # OxLint sur tout le monorepo
pnpm lint:fix    # Lint + auto-fix + OxFormat
pnpm format      # OxFormat (formatting)
pnpm format:check # OxFormat check
pnpm fallow      # Fallow : code mort, copies, complexité
pnpm test        # Vitest
```

`typescript` reste dans `apps/mobile` seul : Expo CLI 55 lit les `paths` du tsconfig avec lui.

### Builds mobile (EAS CLI)

```bash
cd apps/mobile
npx eas-cli build --platform ios --profile production    # Build iOS (cloud)
npx eas-cli build --platform android --profile production # Build Android (cloud)
npx eas-cli submit --platform ios --latest               # Soumettre à l'App Store
```

> Ne pas utiliser Xcode Archive local (bloqué par `com.apple.provenance` sur macOS 26).

---

## MCP Servers

| MCP           | Usage                                             |
| ------------- | ------------------------------------------------- |
| Context7      | Docs libs (TanStack, Expo, React Native, Fuse.js) |
| shadcn        | Composants UI + icons (web)                       |
| heroui-native | Composants React Native (mobile)                  |

---

## Skills

| Skill              | Scope  |
| ------------------ | ------ |
| `/frontend-design` | Web    |
| `/app-release`     | Mobile |

---

## Workflow

**Avant** :

1. Identifier la plateforme (web/mobile)
2. Lire le plan correspondant

**Après chaque tâche (automatique, sans attendre qu'on demande)** :

1. `pnpm lint:fix`
2. Mettre à jour le plan : cocher `[x]` les items terminés
3. Lancer `/simplify` si code significatif
