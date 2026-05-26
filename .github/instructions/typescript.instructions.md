---
description: "Use when writing TypeScript in React Native: interfaces, types, generics, type narrowing, or fixing TypeScript errors."
applyTo: "**/*.ts,**/*.tsx"
---

# TypeScript in React Native

## Core Rules
- Always enable `strict: true` in `tsconfig.json`
- Never use `any` — use `unknown` and narrow, or model the type properly
- Avoid type assertions (`as Type`) unless you have no other option — add a comment if you do
- Export types and interfaces from the same file as the component that owns them

## Props Typing
```tsx
// ✅ Named interface, exported for reuse
export interface RideCardProps {
  rideId: string;
  distanceKm: number;
  onPress: (id: string) => void;
}

export function RideCard({ rideId, distanceKm, onPress }: RideCardProps) { ... }
```

## Common Patterns
```ts
// Discriminated unions for state
type AsyncState<T> =
  | { status: 'idle' }
  | { status: 'loading' }
  | { status: 'success'; data: T }
  | { status: 'error'; error: Error };

// Type guard
function isError(state: AsyncState<unknown>): state is { status: 'error'; error: Error } {
  return state.status === 'error';
}
```

## React Navigation Typing
```ts
// src/navigation/types.ts
export type RootStackParamList = {
  Home: undefined;
  RideDetail: { rideId: string };
  Settings: undefined;
};

// In screen:
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
type Props = NativeStackScreenProps<RootStackParamList, 'RideDetail'>;
```

## Fixing Common Errors
| Error | Fix |
|-------|-----|
| `Object is possibly 'undefined'` | Add `?.` optional chaining or early return guard |
| `Type 'X' is not assignable to type 'Y'` | Check discriminated union or widen the type |
| `Property does not exist on type 'never'` | You have exhaustive narrowing — add a default case |
| `Cannot find module` | Check path alias config in `tsconfig.json` `paths` |
