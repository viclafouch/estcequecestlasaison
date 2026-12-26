# AGENTS.md — Mobile

## Stack

Expo + React Native + HeroUI Native + Uniwind

Versions exactes → voir `package.json` ou `.claude/plan-mobile.md`

---

## Styling — Tailwind (Uniwind) first

**Règle absolue** : utiliser Tailwind (className) par défaut, comme sur le web.

**Source unique pour les couleurs** : `global.css`

- Couleurs solides : `@theme { --color-xxx: #hex; }`
- Couleurs avec opacité : le modificateur Tailwind (`bg-white/85`)
- Dégradés : `bg-linear-to-t from-black/65 to-transparent` sur une `View`
- Variables du thème HeroUI (`--accent`) : dans `:root`, avec la même valeur en `light` et en `dark`
- Composants tiers : `className` ne marche qu'à travers `withUniwind`. Ajouter le composant dans `constants/styled.ts` (`StyledIonicons`, `StyledImage`)

**Texte sur une ligne ou dans une boîte de taille fixe** : `maxFontSizeMultiplier`, avec un plafond de `constants/font-scale.ts`. Les textes longs grandissent sans plafond.

`StyleSheet` et `style={}` uniquement quand Tailwind est impossible :

- Props de composants tiers (`headerTintColor`, `contentContainerStyle` de FlashList)
- `StyleSheet.absoluteFill` sur Image/Pressable dans un `<Link asChild>`
- Styles animés de Reanimated

---

## Plan

Voir `.claude/plan-mobile.md` pour les specs et milestones.

---

## Docs HeroUI Native

Toujours consulter avant d'utiliser :

- https://heroui.com/native/llms.txt
- https://heroui.com/native/llms-patterns.txt

Importer chaque composant par son chemin (`heroui-native/button`) : `heroui-native` seul charge toute la librairie. OxLint le refuse.

---

## Data Flow

**JSON (shared) → Service Layer → Composants**

Pas de server functions. Données dans le binary, 100% offline.

---

## MCP

| MCP           | Usage                         |
| ------------- | ----------------------------- |
| Context7      | Expo, React Native, FlashList |
| heroui-native | Composants + theming          |

---

## Skills

| Skill          | Usage                            |
| -------------- | -------------------------------- |
| `/app-release` | Audit avant une release en store |

---

## Learning

`learning-mobile.md` (racine mobile) — Journal des erreurs rencontrées et limitations découvertes.

**Mettre à jour ce fichier** à chaque bug, crash ou limitation Uniwind/HeroUI/RN découvert.
