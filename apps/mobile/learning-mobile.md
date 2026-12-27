# Learning Mobile — Erreurs & Lessons

## Uniwind / Tailwind

| Erreur | Cause | Fix |
| --- | --- | --- |
| `className` sans effet sur `Image` d'expo-image ou sur Ionicons | Ce ne sont pas des composants React Native : Uniwind ne les connaît pas | `withUniwind(Composant)` dans `constants/styled.ts` |
| Une classe absente sans aucun message | Tailwind ne dit rien quand un `@source` pointe un dossier qui n'existe pas | HeroUI déclare ses propres sources depuis la 1.0.8 : ne pas ajouter de `@source` |

## Uniwind / CSS Variables

| Erreur | Cause | Fix |
| --- | --- | --- |
| Une variable du thème est vide, sans message | Depuis Uniwind 1.12, une variable hors de `:root` est perdue | `@layer theme { :root { @variant light { … } @variant dark { … } } }`, les mêmes variables dans les deux |

## Metro

| Erreur | Cause | Fix |
| --- | --- | --- |
| Tous les styles Uniwind/Tailwind disparaissent d'un coup | `metro.config.js` avec `"type": "module"` dans package.json → `module.exports` ignoré silencieusement → Metro reçoit `{}` | Écrire `metro.config.ts` avec `export default` |

## Hermes (moteur JS React Native)

| Erreur                                    | Cause                                                               | Fix                                                                                                |
| ----------------------------------------- | ------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------- |
| `toSorted is not a function`              | Il ne manque que `toSorted` à Hermes, `toReversed` et `toSpliced` y sont. React Native 0.89 (SDK 59) l'ajoute | Polyfill dans `polyfills.ts`, importé en premier dans root `_layout.tsx`                           |
| Polyfill pas chargé dans certaines routes | Expo Router peut évaluer les modules enfants avant le layout parent | Ne JAMAIS appeler `toSorted` au module-level (hors composant). Toujours dans le corps du composant |

## HeroUI Native

| Fait | Détail |
| --- | --- |
| Bleu de HeroUI sur le curseur et l'anneau des champs | `--accent` vaut le vert de la marque dans `global.css` |
| `Separator` | Remplacé par une `View` (`h-px bg-gray-100`) |
| Texte système très grand | `textProps.maxFontSizeMultiplier` du provider ne couvre ni `Tabs.Label` ni les textes de l'app : ils portent leur propre plafond, pris dans `constants/font-scale.ts` |

## Expo UI

| Fait | Détail |
| --- | --- |
| Panneau du mois | `BottomSheet` et `RNHostView` de `@expo/ui` : le verre d'iOS 26 est celui du système, une couleur de fond le remplacerait |

## Expo Image

| Fait | Détail |
| --- | --- |
| `className` ne marche pas sur `Image` | Utiliser `StyledImage` de `constants/styled.ts`, ou `StyleSheet.absoluteFill` pour remplir un parent |

## NativeTabs (expo-router/native-tabs)

| Fait                                                                      | Detail                                                                                                                                                                                   |
| ------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `Icon` et `Label` ne sont PAS des exports top-level                       | La doc/skill dit `import { Icon, Label }` mais le vrai API est `NativeTabs.Trigger.Icon`, `NativeTabs.Trigger.Label`, `NativeTabs.Trigger.Badge` (compound components)                   |
| NativeTabs ne gere pas les headers                                        | Il faut imbriquer un `<Stack>` dans chaque onglet qui a un header (ex: `index/_layout.tsx` avec `Stack.Screen`)                                                                          |
| `headerRightContainerStyle` n'existe pas sur NativeStackNavigationOptions | Prop specifique a `@react-navigation/bottom-tabs`. Mettre le padding directement sur le composant headerRight                                                                            |
| `react-native/no-raw-text` et `NativeTabs.Trigger.Label`                  | Ajouter `'NativeTabs.Trigger.Label'` au `skip` de la regle OxLint                                                                                                                        |
| `blurEffect` et `disableTransparentOnScrollEdge` | Ils n'agissent que sur iOS 18 et avant : sur iOS 26 le verre du système reste seul maître |
| iOS 26 header buttons : padding interdit                                  | Le header liquid glass wrap les boutons dans un pill natif. `className="pr-4"` sur le Pressable pousse l'icône hors du pill → ne PAS ajouter de padding sur les composants `headerRight` |
| iOS 26 `tintColor` sur tab bar                                            | Les couleurs saturées (emerald #10b981) clashent avec le liquid glass qui capte les tons du contenu. Mieux : ne pas set `tintColor` (bleu système adaptatif)                             |
| `contentInsetAdjustmentBehavior="automatic"` obligatoire                  | Toutes les FlashList dans NativeTabs doivent l'avoir, sinon le contenu est masqué par la tab bar flottante                                                                               |
| Icônes `md` des onglets (Android) | Rien ne s'affiche sans `expo-symbols` installé |

## FlashList v2 + Reanimated

| Erreur | Cause | Fix |
| --- | --- | --- |
| `_c.call is not a function` au scroll | FlashList v2 appelle lui-même son `onScroll`, et le worklet de `useAnimatedScrollHandler` ne s'appelle pas depuis JavaScript | `useScrollOffset(listRef)` avec un `useAnimatedRef` : il écoute la vue native, sans passer de prop |

## Écran de lancement

| Fait | Détail |
| --- | --- |
| `preventAutoHideAsync` et `hideAsync` dans `_layout.tsx` | Expo Router cache aussi l'écran tout seul, mais plus tôt : sans ces deux appels, le blanc entre le logo et l'accueil dure 0,7 s au lieu de 0,45 s (mesuré en Debug) |
| Logo | Réglé dans le plugin `expo-splash-screen` de `app.json`. La clé `splash` n'est plus lue par le SDK 58, sans message |
