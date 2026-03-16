import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import { Feature } from '../shared/feature';
import { FeatureFlagProvider } from '../providers';

const wrap = (flags: Record<string, boolean>, ui: React.ReactNode) =>
  render(<FeatureFlagProvider initialFlags={flags}>{ui}</FeatureFlagProvider>);

describe('<Feature />', () => {
  it('renders children when the flag is enabled', () => {
    wrap(
      { newDashboard: true },
      <Feature name="newDashboard">
        <p>New Dashboard</p>
      </Feature>,
    );

    expect(screen.getByText('New Dashboard')).toBeInTheDocument();
  });

  it('renders nothing when the flag is disabled and no fallback is given', () => {
    wrap(
      { newDashboard: false },
      <Feature name="newDashboard">
        <p>New Dashboard</p>
      </Feature>,
    );

    expect(screen.queryByText('New Dashboard')).not.toBeInTheDocument();
  });

  it('renders the fallback when the flag is disabled', () => {
    wrap(
      { newDashboard: false },
      <Feature name="newDashboard" fallback={<p>Legacy View</p>}>
        <p>New Dashboard</p>
      </Feature>,
    );

    expect(screen.getByText('Legacy View')).toBeInTheDocument();
    expect(screen.queryByText('New Dashboard')).not.toBeInTheDocument();
  });

  it('swaps from fallback to children when flag is truthy', () => {
    wrap(
      { betaTesting: true },
      <Feature name="betaTesting" fallback={<p>Not Available</p>}>
        <p>Beta Feature</p>
      </Feature>,
    );

    expect(screen.getByText('Beta Feature')).toBeInTheDocument();
    expect(screen.queryByText('Not Available')).not.toBeInTheDocument();
  });
});
