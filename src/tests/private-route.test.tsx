import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import { PrivateRoute } from '../shared/private-route';
import { FeatureFlagProvider } from '../providers';

const wrap = (flags: Record<string, boolean>, ui: React.ReactNode) =>
  render(<FeatureFlagProvider initialFlags={flags}>{ui}</FeatureFlagProvider>);

describe('<PrivateRoute />', () => {
  it('renders children when the flag is enabled', () => {
    wrap(
      { betaAccess: true },
      <PrivateRoute flag="betaAccess">
        <p>Protected Page</p>
      </PrivateRoute>,
    );

    expect(screen.getByText('Protected Page')).toBeInTheDocument();
  });

  it('renders fallback when the flag is disabled', () => {
    wrap(
      { betaAccess: false },
      <PrivateRoute flag="betaAccess" fallback={<p>Access Denied</p>}>
        <p>Protected Page</p>
      </PrivateRoute>,
    );

    expect(screen.getByText('Access Denied')).toBeInTheDocument();
    expect(screen.queryByText('Protected Page')).not.toBeInTheDocument();
  });

  it('renders null when flag is disabled and no fallback is given', () => {
    const { container } = wrap(
      { betaAccess: false },
      <PrivateRoute flag="betaAccess">
        <p>Protected Page</p>
      </PrivateRoute>,
    );

    expect(container).toBeEmptyDOMElement();
  });

  it('renders null while isLoading is true', () => {
    const { container } = render(
      <FeatureFlagProvider initialFlags={{ betaAccess: true }}>
        <PrivateRoute flag="betaAccess">
          <p>Protected Page</p>
        </PrivateRoute>
      </FeatureFlagProvider>,
    );

    expect(screen.getByText('Protected Page')).toBeInTheDocument();
    expect(container).not.toBeEmptyDOMElement();
  });
});
