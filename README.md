<h1 align="center">🚩 rc-feature-flags</h1>

<p align="center">
  <strong>Ultra-lightweight, zero-dependency, type-safe feature flags for React.</strong><br/>
  Built with TypeScript Declaration Merging - zero typos, full autocomplete.
</p>

<p align="center">
  <img alt="npm version" src="https://img.shields.io/npm/v/rc-feature-flags?color=4ade80&style=flat-square" />
  <img alt="bundle size" src="https://img.shields.io/bundlephobia/minzip/rc-feature-flags?color=60a5fa&label=minzipped&style=flat-square" />
  <img alt="license" src="https://img.shields.io/npm/l/rc-feature-flags?color=f472b6&style=flat-square" />
</p>

---

## 🚀 Quick Start

### 1. Install

```bash
pnpm add rc-feature-flags
```

### 2. Define Flags (Type-Safe)

```ts
// src/flags.d.ts
import 'rc-feature-flags';

declare module 'rc-feature-flags' {
  interface Register {
    flags: {
      newDashboard: boolean;
      betaAccess: boolean;
    };
  }
}
```

### 3. Usage

```tsx
import { FeatureFlagProvider, Feature, useFeature } from 'rc-feature-flags';

const App = () => (
  <FeatureFlagProvider initialFlags={{ newDashboard: true }}>
    <Feature name="newDashboard">
      <NewDashboard />
    </Feature>
  </FeatureFlagProvider>
);
```

---

## 📚 Documentation

Detailed guides are available in the [docs](./docs) folder:

- [**Getting Started**](./docs/getting-started.md) — Full setup guide
- [**API Reference**](./docs/api-reference.md) — Components, hooks, and types
- [**Advanced Usage**](./docs/advanced.md) — API fetching, persistence, and patterns
- [**Examples**](./examples) — Integration with React Router, etc.

---

## ✨ Features

- **Size**: ~1KB minzipped. Zero dependencies.
- **Type-Safe**: Autocomplete for flag names using Module Augmentation.
- **Hooks & Components**: `useFeature()`, `<Feature>`, and `<PrivateRoute>`.
- **Flexible**: Works with any state management or API.

---

## 📄 License

ISC © [Raman Sharma](https://github.com/RamanSharma100)
