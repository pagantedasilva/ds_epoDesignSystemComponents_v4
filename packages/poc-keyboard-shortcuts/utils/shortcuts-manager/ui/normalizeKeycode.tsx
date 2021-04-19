const getIsMac = () => navigator.userAgent.indexOf('Mac OS X') !== -1;
const KEY_NAMES: Record<string, { win?: string; mac?: string; }> = {
  'arrowup': {
    win: '↑',
    mac: '↑',
  },
  'arrowdown': {
    win: '↓',
    mac: '↓',
  },
  'arrowleft': {
    win: '←',
    mac: '←',
  },
  'arrowright': {
    win: '→',
    mac: '→',
  },
  'alt': {
    win: 'alt',
    mac: '⌥',
  },
  'capslock': {
    win: '⇪',
    mac: '⇪',
  },
  'meta': {
    win: 'win',
    mac: '⌘',
  },
  'shift': {
    win: 'shift',
    mac: 'shift',
  },
  'control': {
    win: 'ctrl',
    mac: '⌃',
  },
  'backspace': {
    mac: '⌫',
  },
  'delete': {
    win: 'del',
    mac: 'del',
  },
  'enter': {
    win: '↵',
    mac: '↵',
  },
  'escape': {
    win: 'esc',
    mac: 'esc',
  },
  'tab': {
    win: '↹',
    mac: '↹',
  },
};
export function normalizeKeyName(key: string): string {
  const isMac = getIsMac();

  const foundMap = KEY_NAMES[key];

  if (foundMap) {
    return foundMap[isMac ? 'mac' : 'win'] ?? key;
  }

  return key;
}
