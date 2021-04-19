import { KeyboardShortcutState, State, KeyboardShortcutDefinition } from './types';
import { getUsedShortcutsMap, getConflicts } from './utils';

export function initializeStateFromDefinition(allShortcuts: KeyboardShortcutDefinition[]): State {
  const allShortcutsState: KeyboardShortcutState[] = allShortcuts.map(item => ({
    ...item,
    keys: item.initialKeys,
    isActive: true,
    isInPage: false,
    hasConflicts: false,
  }));

  const usedShortcuts = getUsedShortcutsMap(allShortcutsState);


  const initialShortcuts = allShortcutsState.reduce((acc, cur) => ({
    ...acc,
    [cur.id]: {
      ...cur,
      hasConflicts: (usedShortcuts.get(cur.keys) ?? 0) > 1
    }
  }), {} as Record<string, KeyboardShortcutState>);

  const initialState: State = {
    panelOpened: false,
    shortcuts: initialShortcuts,
    conflicts: getConflicts(initialShortcuts),
  };

  const duplicatedKeys = new Set<string>();
  Object.values(initialState.shortcuts).forEach(item => {
    if (item.hasConflicts) {
      duplicatedKeys.add(item.keys);
    }
  });


  if (duplicatedKeys.size > 0) {
    throw new Error(`Shortcuts need to be unique. The following shortcuts are used twice: ${[...duplicatedKeys].join(', ')}`);
  }

  return initialState;
}
