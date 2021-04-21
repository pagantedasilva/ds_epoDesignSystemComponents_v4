
import { SerializedState } from '../utils/serializeShortcuts';


export type KeyboardShortcutDefinition = {
  id: string;
  name: string;
  initialKeys: string;
  description?: string;
  group?: string;
  isDesactivatable?: boolean;
  
  triggersInInputs?: boolean;
  triggersInTextareas?: boolean;
};

export type KeyboardShortcutState =
  KeyboardShortcutDefinition &
  {
    keys: string;
    handler?: Function;
    isInPage: boolean;
    isActive: boolean;
  };

export type State = {
  shortcuts: Record<string, KeyboardShortcutState>;
  panelOpened: boolean;
};
export type Action =
  { type: 'DESACTIVATE_SHORTCUT_BY_ID'; payload: { id: string; }; } |
  { type: 'TOGGLE_IS_ACTIVE'; payload: { id: string; }; } |
  { type: 'SET_IS_IN_PAGE'; payload: { id: string; isInPage: boolean; }; } |
  { type: 'ADD_HANDLER'; payload: { id: string; handler: Function }; } |
  { type: 'SET_SHORTCUT_KEYS'; payload: { id: string; keys: string; }; } |
  { type: 'RESET_SHORTCUT_KEYS'; payload: { id: string; }; } |
  { type: 'IMPORT_SHORTCUTS'; payload: { contents: SerializedState; }; } |
  { type: 'SET_SHORTCUT_PANEL_STATE'; payload: { isOpened: boolean }; } |
  { type: 'OVERRIDE_CONNFLICT', payload: Conflict };


export type Conflict = ConflictKeys | ConflictActive;
export type ConflictKeys = {
  type: 'KEYS';
  keys: string;
  id: string;
  conflictingKey: string;
}
export type ConflictActive = {
  type: 'ACTIVE';
  id: string;
  conflictingKey: string;
}