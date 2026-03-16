# Getting Started

This guide walks you through setting up `rc-feature-flags` in a new or existing React project.

## Requirements

- React >= 18
- TypeScript >= 5.0
- Node.js >= 18

---

## Installation

```bash
pnpm add rc-feature-flags
# or
npm install rc-feature-flags
```

---

## Step 1 — Register your flags

Create a `.d.ts` declaration file in your project. This is what gives you full type-safety and autocomplete.

```ts
// src/types/flags.d.ts
import 'rc-feature-flags';

declare module 'rc-feature-flags' {
  interface Register {
    flags: {
      newDashboard: boolean;
      betaTesting: boolean;
      darkMode: boolean;
      theme: 'light' | 'dark' | 'system';
    };
  }
}
```

After this, every `FlagKey` in your app will autocomplete to `"newDashboard" | "betaTesting" | "darkMode" | "theme"`.

> **Without augmentation**: The library falls back to `Record<string, FlagValue>` — all string keys are valid, but you lose autocomplete. This is fine for quick prototyping.

---

## Step 2 — Add the provider

Wrap your root component (or any subtree) with `<FeatureFlagProvider>`:

```tsx
// src/main.tsx
import React from 'react';
import ReactDOM from 'react-dom/client';
import { FeatureFlagProvider } from 'rc-feature-flags';
import App from './App';

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <FeatureFlagProvider initialFlags={{ newDashboard: true, darkMode: false }}>
      <App />
    </FeatureFlagProvider>
  </React.StrictMode>
);
```

The `initialFlags` prop is optional. You can start with `{}` and call `setFlags()` later after fetching from an API.

---

## Step 3 — Use flags in your components

```tsx
// src/components/Header.tsx
import { Feature, useFeature } from 'rc-feature-flags';

export const Header = () => {
  const { isEnabled } = useFeature();

  return (
    <header>
      <nav>
        <a href="/">Home</a>
        {isEnabled('newDashboard') && <a href="/dashboard">Dashboard</a>}
        <Feature name="betaTesting">
          <a href="/beta">Beta</a>
        </Feature>
      </nav>
    </header>
  );
};
```

---

## Next Steps

- [API Reference](./api-reference.md)
- [Advanced Patterns](./advanced.md)
- [Examples](../examples/)
