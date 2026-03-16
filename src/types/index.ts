export type FlagValue = boolean | string | number | null | undefined;

export interface FeatureFlags {
  [key: string]: FlagValue;
}

export interface Register {
  // This will be extended by the user
}

export type RegisteredFlags = Register extends { flags: infer T }
  ? T
  : FeatureFlags;

export type FlagKey = keyof RegisteredFlags;

export * from './store';
export * from './context';
