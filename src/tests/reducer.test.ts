import { describe, it, expect } from 'vitest';
import { flagReducer } from '../store/reducer';
import type { FlagState } from '../types/store';

const initialState: FlagState = {
  flags: { darkMode: false, newDashboard: true },
  isLoading: false,
};

describe('flagReducer', () => {
  it('replaces all flags and sets isLoading to false on SET_FLAGS', () => {
    const next = flagReducer(
      { ...initialState, isLoading: true },
      { type: 'SET_FLAGS', payload: { betaTesting: true } },
    );

    expect(next.flags).toEqual({ betaTesting: true });
    expect(next.isLoading).toBe(false);
  });

  it('updates a single flag on UPDATE_FLAG', () => {
    const next = flagReducer(initialState, {
      type: 'UPDATE_FLAG',
      payload: { key: 'darkMode', value: true },
    });

    expect(next.flags['darkMode']).toBe(true);
    expect(next.flags['newDashboard']).toBe(true);
  });

  it('sets isLoading on SET_LOADING', () => {
    const next = flagReducer(initialState, {
      type: 'SET_LOADING',
      payload: true,
    });

    expect(next.isLoading).toBe(true);
    expect(next.flags).toEqual(initialState.flags);
  });

  it('returns the same state for unknown actions', () => {
    const next = flagReducer(initialState, { type: 'UNKNOWN' } as never);
    expect(next).toBe(initialState);
  });
});
