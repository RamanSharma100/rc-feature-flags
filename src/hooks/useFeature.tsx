import { useContext } from 'react';
import { FeatureFlagContext } from '../providers';

export const useFeature = () => {
  const context = useContext(FeatureFlagContext);

  if (!context) {
    throw new Error('useFeature must be used within a FeatureFlagProvider');
  }

  return context;
};
