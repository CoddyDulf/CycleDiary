---
description: "Use when building UI screens, layouts, styling, colours, spacing, typography, animations, or accessibility in React Native. Covers mobile-first design patterns."
applyTo: "src/screens/**,src/components/**"
---

# Front-End Design — React Native

## Layout & Spacing
- Use a consistent spacing scale: `4, 8, 12, 16, 24, 32, 48` (multiples of 4)
- Avoid magic numbers; define constants in a `theme.ts` file
- Use `flex` for layouts over fixed widths whenever possible
- `SafeAreaView` wraps every screen to avoid notch/status-bar overlap

## Colours & Theming
- Define all colours in one place (`src/theme/colors.ts`)
- Use semantic names: `primary`, `background`, `surface`, `textPrimary`, `textSecondary`, `error`
- Support dark mode via `useColorScheme()` and a `ThemeContext`

```ts
// src/theme/colors.ts
export const light = {
  primary: '#2563EB',
  background: '#F9FAFB',
  surface: '#FFFFFF',
  textPrimary: '#111827',
  textSecondary: '#6B7280',
  error: '#EF4444',
};
export const dark: typeof light = {
  primary: '#3B82F6',
  background: '#111827',
  surface: '#1F2937',
  textPrimary: '#F9FAFB',
  textSecondary: '#9CA3AF',
  error: '#F87171',
};
```

## Typography
- Use a type scale: `xs(11) sm(13) base(16) lg(18) xl(20) 2xl(24) 3xl(30)`
- Limit font families to 2 max (one sans-serif, one display/bold)
- Line height = font size × 1.5 for body text

## Shadows & Elevation
- iOS: use `shadowColor`, `shadowOffset`, `shadowOpacity`, `shadowRadius`
- Android: use `elevation`
- Abstract into a `shadow` utility in `theme.ts` with `Platform.OS` check

## Animations
- Prefer `Animated` API or `react-native-reanimated` for smooth 60 fps animations
- Use `useSharedValue` + `useAnimatedStyle` (Reanimated 2) over `Animated.Value` for new code
- Keep animation durations: micro 150 ms, standard 300 ms, emphasis 500 ms

## Accessibility
- Every touchable must have `accessibilityLabel`
- Images need `accessible={true}` and `accessibilityLabel`
- Minimum touch target: **44×44 pt** (Apple HIG / Android guidelines)
- Test with TalkBack (Android) and VoiceOver (iOS)

## Component Checklist (before shipping a screen)
- [ ] Works at small (375 pt) and large (430 pt) screen widths
- [ ] Safe area insets applied
- [ ] Handles loading, error, and empty states
- [ ] Keyboard-aware (`KeyboardAvoidingView`) on forms
- [ ] Text scales with system font size settings

## Where to download more design skill files
- Expo design system patterns: https://docs.expo.dev/develop/user-interface/
- React Native Paper (Material): https://callstack.github.io/react-native-paper/
- NativeWind (Tailwind for RN): https://www.nativewind.dev/
