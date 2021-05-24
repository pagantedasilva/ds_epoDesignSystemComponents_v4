import { KeyboardShortcutDefinition } from "./shortcuts-manager/redux/types";


export const ALL_SHORTCUTS: KeyboardShortcutDefinition[] = [
  {
    id: 'TOGGLE_SHORTCUTS_DIALOG',
    name: 'Keyboard shortcuts manager (Show/Hide)',
    initialKeys: 'ctrl+h',
    triggersInInputs: true,
    triggersInTextareas: true,
    isDesactivatable: false,
  },
  {
    id: 'TOGGLE_SHORTCUTS_SPOTLIGHT',
    name: 'Shortcuts spotlight (Show/Hide)',
    initialKeys: 'ctrl+.'
  },
  {
    id: 'ALERT_USER',
    name: 'Alert user',
    initialKeys: 'alt+a'
  },
  {
    id: 'TOGGLE_CLICK_TO_SHOW',
    name: 'Open/Close panels',
    initialKeys: 'ctrl+k',
    group: 'Panels'
  },
  {
    id: 'FOO',
    name: 'Send message',
    initialKeys: 'ctrl+j'
  },
  {
    id: 'GO_TO_SUBMIT_BUTTON',
    name: 'Go to submit button',
    initialKeys: 'ctrl+g'
  }
]