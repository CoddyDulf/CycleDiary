# CycleDiary — Project Instructions

This is a **React Native** mobile app (Expo/bare workflow) for cycling diary tracking.

## Tech Stack
- React Native (TypeScript)
- Expo / Metro bundler
- React Navigation (bottom nav bar pattern)
- Android & iOS targets

## Project Conventions
- All screens live in `src/screens/`
- Shared components in `src/components/`
- Image assets in `src/assets/images/`
- Use functional components and React hooks only — no class components
- Use TypeScript strict mode; avoid `any`
- File names use PascalCase for components, camelCase for utilities

## Always
- Keep components small and single-responsibility
- Prefer `StyleSheet.create` over inline style objects
- Use `Platform.OS` checks when behaviour differs between iOS and Android
