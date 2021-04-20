import { KeyboardShortcutDefinition } from "./shortcuts-manager/redux/types";


export const ALL_SHORTCUTS: KeyboardShortcutDefinition[] = [
  {
    id: 'TOGGLE_SHORTCUTS_DIALOG',
    name: 'Keyboard shortcuts manager (Show/Hide)',
    initialKeys: 'control+h'
  },
  {
    id: 'TOGGLE_SHORTCUTS_SPOTLIGHT',
    name: 'Shortcuts spotlight (Show/Hide)',
    initialKeys: 'control+.'
  },
  {
    id: 'ALERT_USER',
    name: 'Alert user',
    initialKeys: 'alt+a'
  },
  {
    id: 'TOGGLE_CLICK_TO_SHOW',
    name: 'Open/Close panels',
    initialKeys: 'control+k',
    group: 'Panels'
  },
  {
    id: 'FOO',
    name: 'Send message',
    initialKeys: 'control+j'
  },
  {
    id: 'GO_TO_SUBMIT_BUTTON',
    name: 'Go to submit button',
    initialKeys: 'control+g'
  }
]