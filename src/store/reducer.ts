import { Action, FlagState } from '../types/store';

export const flagReducer = (state: FlagState, action: Action): FlagState => {
  switch (action.type) {
    case 'SET_FLAGS':
      return { ...state, flags: action.payload, isLoading: false };
    case 'SET_LOADING':
      return { ...state, isLoading: action.payload };
    case 'UPDATE_FLAG':
      return {
        ...state,
        flags: {
          ...state.flags,
          [action.payload.key]: action.payload.value,
        },
      };
    default:
      return state;
  }
};
