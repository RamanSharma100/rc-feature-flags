/**
 * Example: Basic Usage
 *
 * Demonstrates:
 * - Setting up <FeatureFlagProvider> with initial flags
 * - Using <Feature> for declarative UI toggling
 * - Using useFeature() for imperative access
 */

import { FeatureFlagProvider, Feature, useFeature } from 'rc-feature-flags';

// ─── Flag Type Registration ───────────────────────────────────────────
// In a real project, place this in src/types/flags.d.ts
declare module 'rc-feature-flags' {
  interface Register {
    flags: {
      newDashboard: boolean;
      betaBanner: boolean;
      theme: 'light' | 'dark';
    };
  }
}

// ─── Child Component ──────────────────────────────────────────────────
function Dashboard() {
  const { isEnabled, updateFlag, state } = useFeature();

  return (
    <div>
      <h1>Dashboard</h1>
      <p>Theme: {String(state.flags['theme'])}</p>

      {/* Imperative check */}
      {isEnabled('newDashboard') ? (
        <p>✅ New dashboard is active</p>
      ) : (
        <p>⚠️ Showing legacy dashboard</p>
      )}

      {/* Toggle a flag at runtime */}
      <button onClick={() => updateFlag('newDashboard', !isEnabled('newDashboard'))}>
        Toggle New Dashboard
      </button>

      {/* Declarative Feature component */}
      <Feature name="betaBanner" fallback={<p>Beta not available yet.</p>}>
        <div style={{ background: 'yellow', padding: 8 }}>
          🚀 Beta Feature Banner
        </div>
      </Feature>
    </div>
  );
}

// ─── Root ─────────────────────────────────────────────────────────────
export default function App() {
  return (
    <FeatureFlagProvider
      initialFlags={{
        newDashboard: true,
        betaBanner: false,
        theme: 'dark',
      }}
    >
      <Dashboard />
    </FeatureFlagProvider>
  );
}
