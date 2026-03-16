<h1 align="center">🚩 rc-feature-flags</h1>

<p align="center">
  <strong>Ultra-lightweight, zero-dependency, type-safe feature flags for React.</strong><br/>
  Built with TypeScript Declaration Merging your editor autocompletes every flag name.
</p>

<p align="center">
  <img alt="npm version" src="https://img.shields.io/npm/v/rc-feature-flags?color=4ade80&style=flat-square" />
  <img alt="bundle size" src="https://img.shields.io/bundlephobia/minzip/rc-feature-flags?color=60a5fa&label=minzipped&style=flat-square" />
  <img alt="license" src="https://img.shields.io/npm/l/rc-feature-flags?color=f472b6&style=flat-square" />
  <img alt="typescript" src="https://img.shields.io/badge/TypeScript-5.x-3b82f6?style=flat-square&logo=typescript&logoColor=white" />
  <img alt="react" src="https://img.shields.io/badge/React-19%2B-38bdf8?style=flat-square&logo=react&logoColor=white" />
  <img alt="pnpm" src="https://img.shields.io/badge/pnpm-10.x-f97316?style=flat-square&logo=pnpm&logoColor=white" />
</p>

---

## ✨ Why rc-feature-flags?

Most feature flag libraries use raw strings like `isEnabled("my-flag")`. One typo → silent failure at runtime.

This library uses **TypeScript Module Augmentation** so your flags become a first-class type. Your editor will warn you _before_ you even run the code.

```ts
isEnabled('newDashbord'); // ❌ TypeScript error — did you mean 'newDashboard'?
isEnabled('newDashboard'); // ✅ Autocomplete, type-checked, zero typos
```

### Features

- 🪶 **< 2kb** minzipped — literally nothing
- ⚡ **Zero-flicker** state powered by `useReducer`
- 🔒 **Type-safe** flags via Declaration Merging — no string typos ever
- 🧩 **`<Feature />`** — declarative UI toggle component
- 🛡️ **`<PrivateRoute />`** — flag-guarded route wrapper (works with any router)
- 🪝 **`useFeature()`** hook for imperative access
- 📦 Ships as both **ESM** and **CJS**
- 🗺️ Full **sourcemaps** and **TypeScript declaration** files included

---

## 📦 Installation

```bash
# pnpm (recommended)
pnpm add rc-feature-flags

# npm
npm install rc-feature-flags

# yarn
yarn add rc-feature-flags

# bun
bun add rc-feature-flags
```

> **Peer Dependencies**: `react >= 18` is required and must be installed separately.

---

## 🚀 Quick Start

### Step 1 — Register your flags (once, globally)

Create a declaration file anywhere in your project (e.g. `src/types/flags.d.ts`):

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

> No `Register` augmentation? The library falls back to `Record<string, FlagValue>` — still works, just without autocomplete.

---

### Step 2 — Wrap your app with the provider

```tsx
// src/main.tsx
import { FeatureFlagProvider } from 'rc-feature-flags';
import App from './App';

const flags = {
  newDashboard: true,
  betaTesting: false,
  darkMode: true,
  theme: 'dark',
} as const;

const Root = () => (
  <FeatureFlagProvider initialFlags={flags}>
    <App />
  </FeatureFlagProvider>
);

export default Root;
```

---

### Step 3 — Use flags anywhere

```tsx
import { Feature, useFeature } from 'rc-feature-flags';

export const Header = () => {
  const { isEnabled } = useFeature();

  return (
    <nav>
      <HomeLink />
      <Feature name="newDashboard">
        <DashboardLink />
      </Feature>
      {isEnabled('darkMode') && <ThemeToggle />}
    </nav>
  );
};
```

---

## 🛠 Usage Examples

### `<Feature />` — Declarative UI Toggle

Conditionally render UI based on a flag. Pass `fallback` for the disabled state.

```tsx
import { Feature } from 'rc-feature-flags';

<Feature name="betaTesting" fallback={<p>Coming soon...</p>}>
  <BetaDashboard />
</Feature>;
```

---

### `<PrivateRoute />` — Flag-Guarded Routes

Protects routes from being accessed when a flag is off. Works with React Router, TanStack Router, or any other router. Returns `null` while flags are loading.

```tsx
import { PrivateRoute } from 'rc-feature-flags';
import { Routes, Route, Navigate } from 'react-router-dom';

export const AppRoutes = () => (
  <Routes>
    <Route path="/" element={<Home />} />

    <Route
      path="/beta"
      element={
        <PrivateRoute flag="betaTesting" fallback={<Navigate to="/" replace />}>
          <BetaPage />
        </PrivateRoute>
      }
    />
  </Routes>
);
```

---

### `useFeature()` — Imperative Hook

Full access to state and all actions. Throws if used outside of `<FeatureFlagProvider>`.

```tsx
import { useFeature } from 'rc-feature-flags';

export const SettingsPanel = () => {
  const { isEnabled, updateFlag, setFlags, state } = useFeature();

  const handleFetchFlags = async () => {
    const flags = await fetch('/api/flags').then((r) => r.json());
    setFlags(flags); // Replaces all flags at once
  };

  return (
    <div>
      {state.isLoading && <Spinner />}

      <p>Dark mode: {isEnabled('darkMode') ? 'On' : 'Off'}</p>

      <button onClick={() => updateFlag('darkMode', !isEnabled('darkMode'))}>
        Toggle Dark Mode
      </button>

      <button onClick={handleFetchFlags}>Fetch Flags from API</button>
    </div>
  );
};
```

---

### Fetching Flags from an API

```tsx
import { useEffect } from 'react';
import { FeatureFlagProvider, useFeature } from 'rc-feature-flags';

// Inner component that loads flags after mount
const FlagLoader = ({ children }: { children: React.ReactNode }) => {
  const { setFlags } = useFeature();

  useEffect(() => {
    fetch('/api/feature-flags')
      .then((r) => r.json())
      .then(setFlags)
      .catch(console.error);
  }, [setFlags]);

  return <>{children}</>;
};

export const Root = () => (
  <FeatureFlagProvider>
    <FlagLoader>
      <App />
    </FlagLoader>
  </FeatureFlagProvider>
);
```

---

## 🧠 API Reference

Here is the full API reference for the library:

### Components

| Component               | Prop           | Type              | Required | Description                                          |
| ----------------------- | -------------- | ----------------- | -------- | ---------------------------------------------------- |
| `<FeatureFlagProvider>` | `initialFlags` | `RegisteredFlags` | No       | Initial flag state. Defaults to `{}`.                |
| `<FeatureFlagProvider>` | `children`     | `ReactNode`       | Yes      | Your app or subtree.                                 |
| `<Feature>`             | `name`         | `FlagKey`         | Yes      | The flag key to evaluate.                            |
| `<Feature>`             | `children`     | `ReactNode`       | Yes      | Rendered when flag is truthy.                        |
| `<Feature>`             | `fallback`     | `ReactNode`       | No       | Rendered when flag is falsy.                         |
| `<PrivateRoute>`        | `flag`         | `FlagKey`         | Yes      | The flag key that guards the route.                  |
| `<PrivateRoute>`        | `children`     | `ReactNode`       | Yes      | Rendered when flag is truthy.                        |
| `<PrivateRoute>`        | `fallback`     | `ReactNode`       | No       | Rendered when flag is falsy or `null` while loading. |

### `useFeature()` Hook

Must be used inside `<FeatureFlagProvider>`, otherwise throws an error.

| Return Value           | Type                                       | Description                                                                                   |
| ---------------------- | ------------------------------------------ | --------------------------------------------------------------------------------------------- |
| `state.flags`          | `RegisteredFlags`                          | The current flags record.                                                                     |
| `state.isLoading`      | `boolean`                                  | `true` while flags are being fetched.                                                         |
| `isEnabled(key)`       | `(key: FlagKey) => boolean`                | Returns `true` if the flag value is truthy.                                                   |
| `setFlags(flags)`      | `(flags: RegisteredFlags) => void`         | Replaces **all** flags at once (e.g. from an API response). Also sets `isLoading` to `false`. |
| `updateFlag(key, val)` | `(key: FlagKey, value: FlagValue) => void` | Updates a **single** flag at runtime.                                                         |

### Types

| Type              | Definition                                         | Description                                                   |
| ----------------- | -------------------------------------------------- | ------------------------------------------------------------- |
| `FlagValue`       | `boolean \| string \| number \| null \| undefined` | All valid values a flag can hold.                             |
| `FeatureFlags`    | `{ [key: string]: FlagValue }`                     | Base interface — extend via `Register`.                       |
| `RegisteredFlags` | Inferred from `Register`                           | Your app's specific flags type after augmentation.            |
| `FlagKey`         | `keyof RegisteredFlags`                            | Union of all valid flag names. Auto-completes in your editor. |

---

## 🗂 Project Structure

```
src/
├── constants/
│   ├── store.ts          # Action type constants (SET_FLAGS, UPDATE_FLAG, SET_LOADING)
│   └── index.ts
├── hooks/
│   ├── useFeature.tsx    # useFeature() hook
│   └── index.ts
├── providers/
│   └── index.tsx         # FeatureFlagProvider + FeatureFlagContext
├── shared/
│   ├── feature.tsx       # <Feature /> component
│   ├── private-route.tsx # <PrivateRoute /> component
│   └── index.ts
├── store/
│   └── reducer.ts        # flagReducer (useReducer logic)
├── types/
│   ├── index.ts          # FlagValue, FeatureFlags, Register, RegisteredFlags, FlagKey
│   ├── store.ts          # FlagState, Action
│   ├── context.ts        # FeatureFlagContextValue
│   └── index.ts
└── index.ts              # Public API entrypoint
```

---

## 🔧 Development Setup

### Prerequisites

- Node.js >= 18
- pnpm >= 10

### Clone and install

```bash
git clone https://github.com/your-username/rc-feature-flags.git
cd rc-feature-flags
pnpm install
```

### Available scripts

| Script       | Description                                    |
| ------------ | ---------------------------------------------- |
| `pnpm build` | Build the library (CJS + ESM + types) via tsup |
| `pnpm dev`   | Watch mode — rebuilds on every file change     |

### Build output

The build is powered by [tsup](https://tsup.egoist.dev/):

```ts
// tsup.config.ts
export default defineConfig({
  entry: ['src/index.ts'],
  format: ['cjs', 'esm'], // Dual output
  dts: true, // .d.ts type declarations
  sourcemap: true, // Source maps for debugging
  clean: true, // Cleans dist/ before each build
  minify: true,
  external: ['react', 'react-dom'],
});
```

---

## 🧹 ESLint Setup

For best results, use the following ESLint config with this library:

```bash
pnpm add -D eslint @typescript-eslint/eslint-plugin @typescript-eslint/parser eslint-plugin-react eslint-plugin-react-hooks
```

```js
// eslint.config.js  (ESLint v9 flat config)
import tsPlugin from '@typescript-eslint/eslint-plugin';
import tsParser from '@typescript-eslint/parser';
import reactHooks from 'eslint-plugin-react-hooks';

export default [
  {
    files: ['src/**/*.{ts,tsx}'],
    languageOptions: {
      parser: tsParser,
      parserOptions: { project: './tsconfig.json' },
    },
    plugins: {
      '@typescript-eslint': tsPlugin,
      'react-hooks': reactHooks,
    },
    rules: {
      ...tsPlugin.configs.recommended.rules,
      ...reactHooks.configs.recommended.rules,
      '@typescript-eslint/consistent-type-imports': 'error', // enforce `import type`
      '@typescript-eslint/no-explicit-any': 'warn',
    },
  },
];
```

> The `consistent-type-imports` rule enforces the `import type` pattern required by `verbatimModuleSyntax`.

---

## 🤝 Contributing

Contributions are welcome! Here's how to get started:

1. **Fork** the repository
2. **Create** a feature branch: `git checkout -b feat/my-feature`
3. **Make** your changes and add tests if applicable
4. **Build** to make sure nothing is broken: `pnpm build`
5. **Commit** using Conventional Commits: `git commit -m "feat: add my feature"`
6. **Push** and open a **Pull Request**

### Commit Convention

This project follows [Conventional Commits](https://www.conventionalcommits.org/):

| Prefix      | When to use                          |
| ----------- | ------------------------------------ |
| `feat:`     | A new feature                        |
| `fix:`      | A bug fix                            |
| `docs:`     | Documentation changes only           |
| `chore:`    | Build process, tooling, dependencies |
| `refactor:` | Code change with no feature or fix   |
| `test:`     | Adding or updating tests             |

### Reporting Bugs

Please open an [issue](https://github.com/your-username/rc-feature-flags/issues) with:

- A minimal reproduction
- Your React and TypeScript versions
- Expected vs actual behaviour

---

## 💖 Sponsoring

If this library saves you time, consider supporting its development:

- ⭐ [Star the repo](https://github.com/your-username/rc-feature-flags) — it helps more people discover it
- ☕ [Buy me a coffee](https://buymeacoffee.com/your-username)
- 💜 [GitHub Sponsors](https://github.com/sponsors/your-username)

Your support keeps this project maintained, documented, and dependency-free. 🙏

---

## 📄 License

[ISC](./LICENSE) © [Raman Sharma](https://github.com/your-username)

---

<p align="center">
  Made with ❤️ by <a href="https://github.com/your-username">Raman Sharma</a>
</p>
