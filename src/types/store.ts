import { RegisteredFlags, FlagValue, FlagKey } from '.';
import { SET_FLAGS, SET_LOADING, UPDATE_FLAG } from '../constants/store';

export type FlagState = {
  flags: RegisteredFlags;
  isLoading: boolean;
};

export type Action =
  | { type: typeof SET_FLAGS; payload: RegisteredFlags }
  | { type: typeof SET_LOADING; payload: boolean }
  | { type: typeof UPDATE_FLAG; payload: { key: FlagKey; value: FlagValue } };
