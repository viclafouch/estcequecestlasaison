# AGENTS.md — Web

## Stack

TanStack Start + Tailwind + Radix UI

Versions exactes → voir `package.json` ou `.claude/plan-web.md`

---

## Plan

Voir `.claude/plan-web.md` pour les specs et milestones.

---

## Commandes

```bash
# NE PAS lancer pnpm dev — déjà lancé par l'utilisateur
pnpm build   # Build prod
pnpm start   # Start prod
```

---

## Data Flow

**Server Function → Query Options → Loader → useQuery**

`src/server/produce.functions.ts` importe `@estcequecestlasaison/shared/services` avec un `import` normal : le compilateur de Start retire du bundle client ce que seuls les handlers utilisent. Une page ou un composant ne l'importe jamais : `importProtection` (`vite.config.ts`) fait échouer le build.

---

## Cache des pages

`__root.tsx` laisse Vercel garder chaque page une heure (`s-maxage`). Ce que la page affiche du mois vient donc du loader, jamais de `getCurrentMonth()` dans un composant : le navigateur afficherait un autre mois que le HTML en cache. Les données ne changent qu'avec un déploiement : `staleTime` est infini, sinon une page en cache les redemanderait dès l'affichage. L'année du pied de page porte `suppressHydrationWarning` pour la même raison.

---

## MCP

| MCP      | Usage                                    |
| -------- | ---------------------------------------- |
| Context7 | TanStack Router, TanStack Query, Fuse.js |
| shadcn   | Composants + icons                       |

---

## Skills

| Skill              | Usage                    |
| ------------------ | ------------------------ |
| `/frontend-design` | Interfaces haute qualité |
