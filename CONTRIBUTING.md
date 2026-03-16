# 🤝 Contributing to rc-feature-flags

First off — thank you for taking the time to contribute! Every improvement, bug fix, and documentation update makes this library better for everyone. 🙏

---

## 📋 Table of Contents

- [Code of Conduct](#code-of-conduct)
- [Getting Started](#getting-started)
- [Project Structure](#project-structure)
- [Development Workflow](#development-workflow)
- [Commit Convention](#commit-convention)
- [Pull Request Guidelines](#pull-request-guidelines)
- [Coding Standards](#coding-standards)
- [Reporting Bugs](#reporting-bugs)
- [Suggesting Features](#suggesting-features)

---

## 📜 Code of Conduct

This project follows a simple rule: **be kind and respectful**. Harassment, discrimination, or hostile behaviour of any kind will not be tolerated. By participating, you agree to treat all contributors with respect.

---

## 🚀 Getting Started

### Prerequisites

- **Node.js** >= 18
- **pnpm** >= 10 (`npm install -g pnpm`)

### Fork & Clone

```bash
# 1. Fork the repo on GitHub, then clone your fork:
git clone https://github.com/YOUR_USERNAME/rc-feature-flags.git
cd rc-feature-flags

# 2. Install dependencies
pnpm install

# 3. Start watch mode (rebuilds on every save)
pnpm dev
```

---

## 🗂 Project Structure

```
rc-feature-flags/
├── src/
│   ├── constants/        # Action type string constants
│   ├── hooks/            # useFeature() hook
│   ├── providers/        # FeatureFlagProvider + Context
│   ├── shared/           # <Feature /> and <PrivateRoute /> components
│   ├── store/            # flagReducer
│   ├── types/            # All TypeScript types and interfaces
│   └── index.ts          # Public API entrypoint
├── examples/             # Runnable usage examples
├── docs/                 # Markdown documentation
├── CONTRIBUTING.md       # This file
├── SPONSORS.md
├── tsconfig.json
├── tsup.config.ts
└── package.json
```

---

## 🔄 Development Workflow

### Branching

Always branch off `main`:

```bash
git checkout main
git pull origin main
git checkout -b feat/your-feature-name
```

| Prefix | Use for |
|---|---|
| `feat/` | New features |
| `fix/` | Bug fixes |
| `docs/` | Documentation only |
| `chore/` | Tooling, deps, config |
| `refactor/` | Refactoring without behaviour change |
| `test/` | Adding or updating tests |

### Scripts

```bash
pnpm build       # Build the library → dist/ (CJS + ESM + .d.ts)
pnpm dev         # Watch mode — rebuild on file change
pnpm typecheck   # Type-check without emitting files
```

---

## ✍️ Commit Convention

This project follows [Conventional Commits](https://www.conventionalcommits.org/):

```
<type>(<optional scope>): <short description>
```

| Type | Use for |
|---|---|
| `feat` | A new feature |
| `fix` | A bug fix |
| `docs` | Documentation changes only |
| `refactor` | Code restructure, no behaviour change |
| `test` | Adding or updating tests |
| `chore` | Build, tooling, dependencies |
| `perf` | Performance improvement |

**Examples:**

```bash
git commit -m "feat(hooks): add useFeatureAsync for async flag resolution"
git commit -m "fix(provider): prevent stale closure in updateFlag"
git commit -m "docs: add SSR example to advanced.md"
```

> ❗ Breaking changes: add `!` after the type, e.g. `feat!: rename setFlags to replaceFlags`

---

## 🔀 Pull Request Guidelines

Before opening a PR, confirm:

- [ ] `pnpm build` succeeds with no errors
- [ ] `pnpm typecheck` passes with no errors
- [ ] You've added/updated tests if applicable
- [ ] You've updated relevant docs if the API changed
- [ ] Commit messages follow the convention above

### PR Title format

```
feat(provider): support lazy flag initialization
fix(route): handle undefined fallback in PrivateRoute
```

---

## 🧹 Coding Standards

- **TypeScript** — strict mode, no `any`
- **ES6+** — arrow functions, destructuring, template literals, optional chaining
- **`import type`** — always use for type-only imports (required by `moduleResolution: bundler`)
- **Functional components only** — no class components

```ts
// ✅ Good
const MyComponent = ({ name, children, fallback }: Props) => {
  const { isEnabled } = useFeature();
  return isEnabled(name) ? <>{children}</> : <>{fallback ?? null}</>;
};

// ❌ Avoid
function MyComponent(props) {
  var ctx = useContext(FeatureFlagContext);
  return ctx.isEnabled(props.name) ? props.children : props.fallback;
}
```

---

## 🐛 Reporting Bugs

Please [open an issue](https://github.com/your-username/rc-feature-flags/issues/new) with:

1. **Environment**: Node, React, and TypeScript versions
2. **Minimal reproduction**: A code snippet or sandbox link
3. **Expected vs actual behaviour**
4. **Error output**: Full message / stack trace

---

## 💡 Suggesting Features

Please [open a discussion](https://github.com/your-username/rc-feature-flags/discussions) with:

1. **Use case**: What problem you're solving
2. **Proposed API**: What you'd like it to look like
3. **Alternatives considered**

---

## 💖 Thank You

Every contribution — no matter how small — helps. Thank you for being here. 🚀
