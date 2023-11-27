import { KeyboardShortcutState } from './types';


export function updateShortcutsConflicts(shortcuts: Record<string, KeyboardShortcutState>): Record<string, KeyboardShortcutState> {

  const usedKeys = getUsedShortcutsMap(Object.values(shortcuts));

  return Object.keys(shortcuts).reduce((acc, cur) => ({
    ...acc,
    [cur]: {
      ...shortcuts[cur],
      hasConflicts: (usedKeys.get(shortcuts[cur].keys) ?? 0) > 1
    }
  }), {} as Record<string, KeyboardShortcutState>);
}
export function getUsedShortcutsMap(shortcuts: KeyboardShortcutState[]): Map<string, number> {
  let usedShortcuts: Map<string, number> = new Map();
  shortcuts.forEach(item => {
    usedShortcuts = usedShortcuts.set(item.keys, (usedShortcuts.get(item.keys) ?? 0) + 1);
  });
  return usedShortcuts;
}

export function getConflicts(shortcuts: Record<string, KeyboardShortcutState>): Array<string> {
  const conflicts: Set<string> = new Set();
  Array.from(getUsedShortcutsMap(Object.values(shortcuts)))
    .forEach(([key, value]) => {
      if (value > 1) {
        conflicts.add(key);
      }
    });

  return [...conflicts];
}
