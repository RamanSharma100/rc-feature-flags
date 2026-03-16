# Advanced Patterns

Common real-world patterns beyond the basic usage.

---

## Fetching Flags from an API

Use a loader component inside the provider to fetch flags after mount:

```tsx
import { useEffect } from 'react';
import { FeatureFlagProvider, useFeature } from 'rc-feature-flags';

const FlagLoader = ({ children }: { children: React.ReactNode }) => {
  const { setFlags } = useFeature();

  useEffect(() => {
    fetch('/api/feature-flags')
      .then(r => r.json())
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

> `setFlags()` automatically resets `isLoading` to `false` once called.

---

## Manually Controlling the Loading State

To show a global loading spinner while flags are fetching, use the `SET_LOADING` constant:

```tsx
import { useState, useEffect } from 'react';
import { FeatureFlagProvider, useFeature, SET_LOADING } from 'rc-feature-flags';

const FlagFetcher = ({ children }: { children: React.ReactNode }) => {
  const { setFlags, state } = useFeature();

  useEffect(() => {
    // Note: setFlags() handles isLoading=false automatically
    fetch('/api/flags')
      .then(r => r.json())
      .then(setFlags);
  }, [setFlags]);

  if (state.isLoading) {
    return <div>Loading features...</div>;
  }

  return <>{children}</>;
};
```

---

## Non-Boolean Flags (String / Number)

Flags can hold any `FlagValue` — not just booleans. Use `state.flags` directly for non-boolean values:

```ts
// types/flags.d.ts
declare module 'rc-feature-flags' {
  interface Register {
    flags: {
      checkoutVersion: 'v1' | 'v2' | 'v3';
      maxRetries: number;
      bannerMessage: string | null;
    };
  }
}
```

```tsx
const { state, isEnabled } = useFeature();

// Use isEnabled() for truthy checks
isEnabled('bannerMessage'); // true if bannerMessage is non-null/non-empty

// Use state.flags for specific values
const version = state.flags['checkoutVersion']; // 'v1' | 'v2' | 'v3'
const retries = state.flags['maxRetries'];       // number
```

---

## Multiple Flag Providers

You can nest providers for different subsystems (e.g. admin vs user flags):

```tsx
<FeatureFlagProvider initialFlags={userFlags}>
  <UserApp>
    {/* admin section with its own flags */}
    <FeatureFlagProvider initialFlags={adminFlags}>
      <AdminPanel />
    </FeatureFlagProvider>
  </UserApp>
</FeatureFlagProvider>
```

Each provider manages its own independent state. `useFeature()` reads from the **nearest** provider.

---

## Server-Side Rendering (SSR / Next.js)

Pass flags from your server directly as `initialFlags` to avoid hydration mismatches:

```tsx
// app/layout.tsx (Next.js App Router)
import { FeatureFlagProvider } from 'rc-feature-flags';
import { getFlags } from '@/lib/flags'; // your server-side fetch

const RootLayout = async ({ children }: { children: React.ReactNode }) => {
  const flags = await getFlags(); // fetch on server

  return (
    <html>
      <body>
        <FeatureFlagProvider initialFlags={flags}>
          {children}
        </FeatureFlagProvider>
      </body>
    </html>
  );
};

export default RootLayout;
```

This ensures the client renders with the same flag state as the server — zero flicker.

---

## Testing with Custom Flags

Wrap your component under test in a provider with controlled flag values:

```tsx
import { render, screen } from '@testing-library/react';
import { FeatureFlagProvider } from 'rc-feature-flags';
import { Header } from './Header';

test('shows dashboard link when newDashboard flag is on', () => {
  render(
    <FeatureFlagProvider initialFlags={{ newDashboard: true }}>
      <Header />
    </FeatureFlagProvider>
  );

  expect(screen.getByText('Dashboard')).toBeInTheDocument();
});

test('hides dashboard link when newDashboard flag is off', () => {
  render(
    <FeatureFlagProvider initialFlags={{ newDashboard: false }}>
      <Header />
    </FeatureFlagProvider>
  );

  expect(screen.queryByText('Dashboard')).not.toBeInTheDocument();
});
```
