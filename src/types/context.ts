import { FlagState } from './store';
import { FlagKey, FlagValue, RegisteredFlags } from '.';

export interface FeatureFlagContextValue {
  state: FlagState;
  isEnabled: (name: FlagKey) => boolean;
  setFlags: (flags: RegisteredFlags) => void;
  updateFlag: (key: FlagKey, value: FlagValue) => void;
}
