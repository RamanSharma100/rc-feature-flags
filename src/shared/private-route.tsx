import { ReactNode } from 'react';
import { useFeature } from '../hooks';
import { FlagKey } from '../types';

type PrivateRouteProps = {
  flag: FlagKey;
  children: ReactNode;
  fallback?: ReactNode;
};

export const PrivateRoute = ({
  flag,
  children,
  fallback,
}: PrivateRouteProps) => {
  const { isEnabled, state } = useFeature();

  if (state.isLoading) return null;

  return isEnabled(flag) ? <>{children}</> : <>{fallback ?? null}</>;
};
