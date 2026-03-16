import type { ReactNode } from 'react';
import type { FlagKey } from '../types';
import { useFeature } from '../hooks/useFeature';

type FeatureProps = {
  name: FlagKey;
  children: ReactNode;
  fallback?: ReactNode;
};

export const Feature = ({ name, children, fallback }: FeatureProps) => {
  const { isEnabled } = useFeature();
  return isEnabled(name) ? <>{children}</> : <>{fallback ?? null}</>;
};
