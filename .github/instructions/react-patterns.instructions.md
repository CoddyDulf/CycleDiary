---
description: "Use when writing React components, hooks, state management, context, or data-fetching patterns. Covers modern React best practices promoted by the Vercel/Next.js team."
applyTo: "**/*.tsx,**/*.ts"
---

# React Patterns (Vercel / Modern React)

## Component Design
- Prefer **Server Components** mental model even in RN: push data fetching up, keep leaves pure
- Co-locate state as close to where it's used as possible
- Extract logic into custom hooks (`use<Name>.ts`) before reaching for context
- One component = one responsibility; split when a component does two distinct things

## Hooks
- Custom hooks must start with `use` and be pure (no side effects at module level)
- Use `useCallback` and `useMemo` only when there is a **measurable** perf issue — not by default
- Cleanup all effects: return a cleanup function from every `useEffect` that sets up subscriptions or timers
- Avoid `useEffect` for derived state — compute it inline instead

```tsx
// ❌ Don't
const [fullName, setFullName] = useState('');
useEffect(() => { setFullName(`${first} ${last}`); }, [first, last]);

// ✅ Do
const fullName = `${first} ${last}`;
```

## State Management
- Local UI state → `useState` / `useReducer`
- Shared cross-screen state → React Context + `useReducer`
- Async/server state → a dedicated hook (react-query, SWR pattern, or custom fetch hook)
- Never store derived data in state

## Data Fetching Pattern (Vercel SWR-style)
```ts
function useRides() {
  const [data, setData] = useState<Ride[]>([]);
  const [error, setError] = useState<Error | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let cancelled = false;
    fetchRides()
      .then(d => { if (!cancelled) setData(d); })
      .catch(e => { if (!cancelled) setError(e); })
      .finally(() => { if (!cancelled) setLoading(false); });
    return () => { cancelled = true; };
  }, []);

  return { data, error, loading };
}
```

## Performance
- Use `React.memo` on leaf components that receive stable props
- Avoid creating new objects/arrays inside render — define them outside or memoize
- Use `FlatList` (not `ScrollView`) for lists with unknown/large lengths

## Where to get more Vercel React rules
- Official: https://github.com/vercel/next.js/tree/canary/.github
- v0 system prompt patterns: https://sdk.vercel.ai/docs/ai-sdk-core
- awesome-cursorrules React section: https://github.com/PatrickJS/awesome-cursorrules
