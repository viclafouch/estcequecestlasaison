# The app

What it wants to be: [the app](../../knowledge/app.md). Before HeroUI Native code, read https://heroui.com/native/llms.txt.

- **Style with Tailwind classes, through Uniwind**, as on the site. `style` is for what a class cannot reach: a prop of a library, an animated style, an image that fills a `Link asChild`.
- **A component that is not from React Native ignores `className` in silence**, `Image` of Expo and the icons included: wrap it with `withUniwind` in `constants/styled.ts`.
- **A variable that follows the theme, such as `--accent`, is lost in silence outside `:root`**: it goes under both variants. A fixed colour goes in `@theme`.
- **A Tailwind `@source` that points nowhere says nothing.** HeroUI declares its own sources.
- **The Metro config stays an ES module in TypeScript**: written as CommonJS, it is ignored in silence and every style disappears.
- **Text in a box of fixed size takes a cap** from `constants/font-scale.ts`. Long text grows with no cap.
- **Hermes lacks `toSorted` until React Native 0.89.** The polyfill loads first, and a route can still evaluate before it: call `toSorted` inside a component, never at module level.
- **A list inside the native tabs takes `contentInsetAdjustmentBehavior="automatic"`**, or the tab bar hides its end.
- **A header button on iOS 26 takes no padding**: the glass wraps it, and padding pushes the icon out.
- **The tab bar keeps the system tint**: a saturated colour clashes with the glass.
- **An Android tab icon shows nothing without `expo-symbols` installed.**
- **FlashList calls its own `onScroll`**: follow the scroll with `useScrollOffset`, since a Reanimated handler crashes there.
- **The splash screen is hidden by hand**: left to Expo Router, the white between the logo and the home lasts longer.
