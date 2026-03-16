# API Reference

Full reference for every export from `rc-feature-flags`.

---

## Components

### `<FeatureFlagProvider>`

The root context provider. Must wrap any component that uses `<Feature>`, `<PrivateRoute>`, or `useFeature()`.

```tsx
import { FeatureFlagProvider } from 'rc-feature-flags';

<FeatureFlagProvider initialFlags={{ darkMode: true }}>
  <App />
</FeatureFlagProvider>
```

| Prop | Type | Required | Default | Description |
|---|---|---|---|---|
| `children` | `ReactNode` | ✅ | — | Your app or component subtree. |
| `initialFlags` | `RegisteredFlags` | ❌ | `{}` | Initial flag values. Can be overwritten later via `setFlags()`. |

---

### `<Feature>`

Conditionally renders `children` based on whether a flag is truthy. Renders `fallback` (or nothing) when disabled.

```tsx
import { Feature } from 'rc-feature-flags';

<Feature name="newDashboard" fallback={<LegacyDashboard />}>
  <NewDashboard />
</Feature>
```

| Prop | Type | Required | Description |
|---|---|---|---|
| `name` | `FlagKey` | ✅ | The flag key to evaluate. Fully type-checked. |
| `children` | `ReactNode` | ✅ | Rendered when the flag is **truthy**. |
| `fallback` | `ReactNode` | ❌ | Rendered when the flag is **falsy**. Defaults to `undefined` (renders nothing). |

---

### `<PrivateRoute>`

Wraps routes with a feature flag guard. Returns `null` while `state.isLoading` is `true` to prevent flicker.

```tsx
import { PrivateRoute } from 'rc-feature-flags';
import { Navigate } from 'react-router-dom';

<PrivateRoute flag="betaTesting" fallback={<Navigate to="/" replace />}>
  <BetaPage />
</PrivateRoute>
```

| Prop | Type | Required | Description |
|---|---|---|---|
| `flag` | `FlagKey` | ✅ | The flag key that controls access. |
| `children` | `ReactNode` | ✅ | Rendered when the flag is **truthy** and not loading. |
| `fallback` | `ReactNode` | ❌ | Rendered when the flag is **falsy**. Defaults to `null`. |

> **Loading behaviour**: While `state.isLoading === true`, `<PrivateRoute>` renders `null` — preventing a flash of protected content.

---

## Hooks

### `useFeature()`

Returns the full context value. Throws a descriptive error if called outside of `<FeatureFlagProvider>`.

```tsx
import { useFeature } from 'rc-feature-flags';

const { isEnabled, setFlags, updateFlag, state } = useFeature();
```

#### Return Value

| Property | Type | Description |
|---|---|---|
| `state` | `FlagState` | The raw state object. |
| `state.flags` | `RegisteredFlags` | Current flags record. |
| `state.isLoading` | `boolean` | `true` while async flags are loading. |
| `isEnabled(key)` | `(key: FlagKey) => boolean` | Returns `true` if the flag value is truthy (`!!value`). |
| `setFlags(flags)` | `(flags: RegisteredFlags) => void` | Replaces **all** flags. Also resets `isLoading` to `false`. |
| `updateFlag(key, val)` | `(key: FlagKey, value: FlagValue) => void` | Updates a **single** flag value. |

---

## Types

All types are exported from `rc-feature-flags` and can be imported with `import type`:

```ts
import type {
  FlagValue,
  FlagKey,
  RegisteredFlags,
  FeatureFlags,
  FeatureFlagContextValue,
} from 'rc-feature-flags';
```

| Type | Definition | Description |
|---|---|---|
| `FlagValue` | `boolean \| string \| number \| null \| undefined` | Any valid flag value. |
| `FeatureFlags` | `{ [key: string]: FlagValue }` | Base flags interface. Extend via `Register`. |
| `Register` | `interface { flags?: ... }` | Augment this to define your flags. |
| `RegisteredFlags` | Inferred from `Register.flags` | Your app's specific flags type. Falls back to `FeatureFlags`. |
| `FlagKey` | `keyof RegisteredFlags` | Union of all flag names. Gives editor autocomplete. |
| `FlagState` | `{ flags: RegisteredFlags; isLoading: boolean }` | Internal state shape used by the reducer. |
| `FeatureFlagContextValue` | See context.ts | The full object returned by `useFeature()`. |

---

## Constants

Action type constants used internally by the reducer. Exported for advanced use cases.

```ts
import { SET_FLAGS, UPDATE_FLAG, SET_LOADING } from 'rc-feature-flags';
```

| Constant | Value | Description |
|---|---|---|
| `SET_FLAGS` | `'SET_FLAGS'` | Replace all flags and set `isLoading: false`. |
| `UPDATE_FLAG` | `'UPDATE_FLAG'` | Update a single flag by key. |
| `SET_LOADING` | `'SET_LOADING'` | Manually control the loading state. |
