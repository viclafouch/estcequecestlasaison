# The app

What it wants to be: [the app](../../knowledge/app.md). Before HeroUI Native code, read https://heroui.com/native/llms.txt.

- **Style with Tailwind classes, through Uniwind**, as on the site. `style` is for what a class cannot reach: a prop of a library, an animated style, an image that fills a `Link asChild`.
- **Text in a box of fixed size takes a cap** from `constants/font-scale.ts`. Long text grows with no cap.
- **A list inside the native tabs takes `contentInsetAdjustmentBehavior="automatic"`**, or the tab bar hides its end.
- **A header button on iOS 26 takes no padding**: the glass wraps it, and padding pushes the icon out.
- **An Android tab icon shows nothing without `expo-symbols` installed.**
- **The splash screen is hidden by hand**: left to Expo Router, the white between the logo and the home lasts longer.
