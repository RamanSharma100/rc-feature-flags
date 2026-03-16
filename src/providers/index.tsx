import { createContext, useReducer, ReactNode, useMemo } from 'react';
import { flagReducer } from '../store/reducer';
import { SET_FLAGS, UPDATE_FLAG } from '../constants/store';
import {
  FeatureFlagContextValue,
  FlagKey,
  FlagValue,
  RegisteredFlags,
} from '../types';

export const FeatureFlagContext = createContext<
  FeatureFlagContextValue | undefined
>(undefined);

const InitialFlags: RegisteredFlags = {};

type FeatureFlagProviderProps = {
  children: ReactNode;
  initialFlags?: RegisteredFlags;
};

export const FeatureFlagProvider = ({
  children,
  initialFlags = InitialFlags,
}: FeatureFlagProviderProps) => {
  const [state, dispatch] = useReducer(flagReducer, {
    flags: initialFlags,
    isLoading: false,
  });

  const actions = useMemo(
    () => ({
      state,
      isEnabled: (name: FlagKey) => !!state.flags[name as string],
      setFlags: (flags: RegisteredFlags) =>
        dispatch({ type: SET_FLAGS, payload: flags }),
      updateFlag: (key: FlagKey, value: FlagValue) =>
        dispatch({ type: UPDATE_FLAG, payload: { key, value } }),
    }),
    [state],
  );

  return (
    <FeatureFlagContext.Provider value={actions}>
      {children}
    </FeatureFlagContext.Provider>
  );
};
