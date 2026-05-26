---
description: "Use when debugging errors, crashes, performance issues, unexpected behaviour, or writing tests in React Native / Expo. Covers Metro bundler, JS runtime, and native layer debugging."
---

# Debugging — React Native / Expo

## General Strategy (top-down)
1. **Read the full error** — stack trace, error code, file & line number
2. **Reproduce in isolation** — smallest possible case
3. **Check recent changes** — `git diff HEAD~1`
4. **Search the error message** — GitHub Issues, Expo forums, Stack Overflow

## Metro Bundler Issues
| Symptom | Fix |
|---------|-----|
| Module not found | Clear cache: `npx expo start --clear` |
| Stale transform | Delete `.metro-cache` or `node_modules/.cache` |
| Symlink issues | Add `resolver.unstable_enableSymlinks: true` to `metro.config.js` |
| Port conflict | `npx expo start --port 8082` |

```powershell
# Nuclear cache clear (Windows)
Remove-Item -Recurse -Force node_modules\.cache
npx expo start --clear
```

## JavaScript Runtime Errors
- Enable **Hermes** engine debugging: in Chrome open `chrome://inspect`
- Use `console.error(JSON.stringify(obj, null, 2))` for deep object inspection
- For `undefined is not an object`: add optional chaining (`?.`) and identify the missing prop

## React-Specific
- **Infinite re-render**: dependency array of `useEffect` captures an unstable reference — memoize or use a primitive
- **Stale closure**: state inside an effect is the value at time of registration — use a `ref` for latest value
- **Key prop warnings**: never use array index as key for reorderable lists

```tsx
// Stale closure fix
const latestCount = useRef(count);
useEffect(() => { latestCount.current = count; });
useEffect(() => {
  const id = setInterval(() => console.log(latestCount.current), 1000);
  return () => clearInterval(id);
}, []); // ← empty deps, still gets latest count via ref
```

## React Navigation
- Screen not rendering: check the screen is registered in the navigator
- Back button behaviour: override with `useNavigationState` or `beforeRemove` event
- Deep link issues: validate `linking` config with `npx uri-scheme` CLI

## Native Crashes (Android / iOS)
- **Android**: `adb logcat *:E` or Android Studio Logcat
- **iOS**: Xcode → Window → Devices → open device logs
- OOM crash: profile with Flipper's RAM monitor or Xcode Instruments

## Performance Debugging
1. Enable **Perf Monitor** (shake device → Performance Monitor)
2. Use `react-native-performance` for custom marks/measures
3. Check `JS thread` vs `UI thread` FPS separately — drops in UI thread = native layer issue
4. Use `why-did-you-render` to find unexpected re-renders:
```bash
npm install @welldone-software/why-did-you-render
```

## Test Debugging
```bash
# Run a single test file with verbose output
npx jest --verbose --testPathPattern=HomeScreen
# Run with coverage
npx jest --coverage
# Watch mode
npx jest --watch
```

## Useful Flipper Plugins
- **React DevTools** — component tree, props/state
- **Network** — inspect HTTP requests
- **Databases** — SQLite / AsyncStorage viewer
- **Hermes Debugger** — JS breakpoints

## Where to get more debugging skill files
- React Native debugging docs: https://reactnative.dev/docs/debugging
- Expo debugging guide: https://docs.expo.dev/debugging/runtime-issues/
