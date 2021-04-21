import { KeyboardShortcutState, State, KeyboardShortcutDefinition } from './types';

export function initializeStateFromDefinition(allShortcuts: KeyboardShortcutDefinition[]): State {
  const allShortcutsState: Record<string, KeyboardShortcutState> = allShortcuts.reduce((acc,item) => ({
    ...acc,
    [item.id]: {
      ...item,
    keys: item.initialKeys,
    isActive: true,
    isInPage: false,
    }
  }), {});


  const initialState: State = {
    panelOpened: false,
    shortcuts: allShortcutsState,
  };


  return initialState;
}
