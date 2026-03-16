import { describe, it, expect } from 'vitest';
import { render, screen, act } from '@testing-library/react';
import { FeatureFlagProvider } from '../providers';
import { useFeature } from '../hooks/useFeature';

const TestConsumer = ({ flag }: { flag: string }) => {
  const { isEnabled, state } = useFeature();
  return (
    <div>
      <span data-testid="flag-value">{String(isEnabled(flag))}</span>
      <span data-testid="loading">{String(state.isLoading)}</span>
    </div>
  );
};

const SetFlagsConsumer = () => {
  const { setFlags, state } = useFeature();
  return (
    <div>
      <button onClick={() => setFlags({ beta: true })}>Set Flags</button>
      <span data-testid="beta">{String(!!state.flags['beta'])}</span>
    </div>
  );
};

const UpdateFlagConsumer = () => {
  const { updateFlag, state } = useFeature();
  return (
    <div>
      <button onClick={() => updateFlag('darkMode', true)}>Enable Dark</button>
      <span data-testid="dark">{String(!!state.flags['darkMode'])}</span>
    </div>
  );
};

describe('FeatureFlagProvider', () => {
  it('provides isEnabled that returns true for a truthy flag', () => {
    render(
      <FeatureFlagProvider initialFlags={{ newDashboard: true }}>
        <TestConsumer flag="newDashboard" />
      </FeatureFlagProvider>,
    );

    expect(screen.getByTestId('flag-value').textContent).toBe('true');
  });

  it('returns false for a falsy flag', () => {
    render(
      <FeatureFlagProvider initialFlags={{ newDashboard: false }}>
        <TestConsumer flag="newDashboard" />
      </FeatureFlagProvider>,
    );

    expect(screen.getByTestId('flag-value').textContent).toBe('false');
  });

  it('returns false for a flag that does not exist', () => {
    render(
      <FeatureFlagProvider initialFlags={{}}>
        <TestConsumer flag="nonExistent" />
      </FeatureFlagProvider>,
    );

    expect(screen.getByTestId('flag-value').textContent).toBe('false');
  });

  it('starts with isLoading false', () => {
    render(
      <FeatureFlagProvider initialFlags={{}}>
        <TestConsumer flag="anything" />
      </FeatureFlagProvider>,
    );

    expect(screen.getByTestId('loading').textContent).toBe('false');
  });

  it('replaces all flags when setFlags is called', () => {
    render(
      <FeatureFlagProvider initialFlags={{ darkMode: false }}>
        <SetFlagsConsumer />
      </FeatureFlagProvider>,
    );

    expect(screen.getByTestId('beta').textContent).toBe('false');

    act(() => screen.getByText('Set Flags').click());

    expect(screen.getByTestId('beta').textContent).toBe('true');
  });

  it('updates a single flag when updateFlag is called', () => {
    render(
      <FeatureFlagProvider initialFlags={{ darkMode: false }}>
        <UpdateFlagConsumer />
      </FeatureFlagProvider>,
    );

    expect(screen.getByTestId('dark').textContent).toBe('false');

    act(() => screen.getByText('Enable Dark').click());

    expect(screen.getByTestId('dark').textContent).toBe('true');
  });

  it('defaults to empty flags when no initialFlags are passed', () => {
    render(
      <FeatureFlagProvider>
        <TestConsumer flag="anything" />
      </FeatureFlagProvider>,
    );

    expect(screen.getByTestId('flag-value').textContent).toBe('false');
  });
});
