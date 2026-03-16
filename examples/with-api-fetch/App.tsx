/**
 * Example: Fetching Flags from an API
 *
 * Demonstrates:
 * - Starting with an empty provider
 * - Fetching flags from an API endpoint on mount
 * - Showing a loading state while flags are pending
 * - Using setFlags() to populate the store after fetch
 */

import { useEffect } from 'react';
import { FeatureFlagProvider, Feature, useFeature } from 'rc-feature-flags';

declare module 'rc-feature-flags' {
  interface Register {
    flags: {
      premiumFeature: boolean;
      experimentalUI: boolean;
      maxUploadSizeMb: number;
    };
  }
}

// ─── Simulated API ────────────────────────────────────────────────────
async function fetchFeatureFlags() {
  // Replace with your real API endpoint, e.g:
  // return fetch('/api/feature-flags').then(r => r.json());
  await new Promise(resolve => setTimeout(resolve, 1200)); // simulate network delay
  return {
    premiumFeature: true,
    experimentalUI: false,
    maxUploadSizeMb: 50,
  };
}

// ─── Flag Loader ──────────────────────────────────────────────────────
function FlagLoader({ children }: { children: React.ReactNode }) {
  const { setFlags, state } = useFeature();

  useEffect(() => {
    fetchFeatureFlags().then(setFlags).catch(console.error);
  }, [setFlags]);

  if (state.isLoading) {
    return (
      <div style={{ padding: 32, textAlign: 'center' }}>
        ⏳ Loading feature flags...
      </div>
    );
  }

  return <>{children}</>;
}

// ─── App Content ──────────────────────────────────────────────────────
function AppContent() {
  const { state } = useFeature();

  return (
    <div style={{ padding: 24 }}>
      <h1>App</h1>
      <p>Max upload: {String(state.flags['maxUploadSizeMb'])} MB</p>

      <Feature name="premiumFeature" fallback={<p>Upgrade to access premium features.</p>}>
        <div style={{ border: '2px solid gold', padding: 16, borderRadius: 8 }}>
          ⭐ Premium Feature Unlocked
        </div>
      </Feature>

      <Feature name="experimentalUI">
        <div style={{ background: '#f0f', color: 'white', padding: 16, marginTop: 16 }}>
          🧪 Experimental UI is ON
        </div>
      </Feature>
    </div>
  );
}

// ─── Root ─────────────────────────────────────────────────────────────
export default function App() {
  return (
    // Start with empty flags — FlagLoader will populate them
    <FeatureFlagProvider initialFlags={{}}>
      <FlagLoader>
        <AppContent />
      </FlagLoader>
    </FeatureFlagProvider>
  );
}
