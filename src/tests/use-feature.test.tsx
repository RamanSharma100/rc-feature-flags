import { describe, it, expect } from 'vitest';
import { renderHook } from '@testing-library/react';
import type { ReactNode } from 'react';
import { FeatureFlagProvider } from '../providers';
import { useFeature } from '../hooks/useFeature';

const wrapper = ({ children }: { children: ReactNode }) => (
  <FeatureFlagProvider initialFlags={{ darkMode: true, beta: false }}>
    {children}
  </FeatureFlagProvider>
);

describe('useFeature', () => {
  it('returns true for an enabled flag', () => {
    const { result } = renderHook(() => useFeature(), { wrapper });
    expect(result.current.isEnabled('darkMode')).toBe(true);
  });

  it('returns false for a disabled flag', () => {
    const { result } = renderHook(() => useFeature(), { wrapper });
    expect(result.current.isEnabled('beta')).toBe(false);
  });

  it('returns false for a flag that was never set', () => {
    const { result } = renderHook(() => useFeature(), { wrapper });
    expect(result.current.isEnabled('nonExistent')).toBe(false);
  });

  it('exposes the raw state', () => {
    const { result } = renderHook(() => useFeature(), { wrapper });
    expect(result.current.state.flags).toEqual({ darkMode: true, beta: false });
    expect(result.current.state.isLoading).toBe(false);
  });

  it('throws when used outside of FeatureFlagProvider', () => {
    expect(() => renderHook(() => useFeature())).toThrow(
      'useFeature must be used within a FeatureFlagProvider',
    );
  });
});
