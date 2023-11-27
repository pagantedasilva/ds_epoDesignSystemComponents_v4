import { SerializedState } from '../utils/serializeShortcuts';

export type KeyboardShortcutDefinition = {
	id: string;
	name: string;
	initialKeys: string;
	description?: string;
	group?: string;
	isDesactivatable?: boolean; // TODO: rename "Desactivatable" to "Deactivatable" ???
	// TODO: check if required and if yes add state & functionality for Desactivated to set 'TOGGLE_IS_ACTIVE'
	// isDesactivated?: boolean;
	isOverridable?: boolean;
	isLocal?: boolean;

	triggersInInputs?: boolean;
	triggersInTextareas?: boolean;

	triggerIfUnfocusedSingleInstance?: boolean;
};

export type KeyboardShortcutState = KeyboardShortcutDefinition & {
	keys: string;
	handler?: Function;
	isInPage: boolean;
	instances: number;
	isActive: boolean;
	hasConflict: boolean;
	deps: any;
};

export type State = {
	shortcuts: Record<string, KeyboardShortcutState>;
};

export type ActionType =
	| 'DESACTIVATE_SHORTCUT_BY_ID'
	| 'TOGGLE_IS_ACTIVE'
	| 'SET_IS_IN_PAGE'
	| 'ADD_HANDLER'
	| 'SET_SHORTCUT_KEYS'
	| 'RESET_SHORTCUT_KEYS'
	| 'RESET_ALL_SHORTCUT_KEYS'
	| 'IMPORT_SHORTCUTS'
	| 'OVERRIDE_CONNFLICT'
	| 'ADD_CHILD_SHORTCUTS'
	| 'SYNC_FROM_PARENT';

export type Action =
	| { type: 'DESACTIVATE_SHORTCUT_BY_ID'; payload: { id: string } }
	| { type: 'TOGGLE_IS_ACTIVE'; payload: { id: string } }
	| { type: 'SET_IS_IN_PAGE'; payload: { id: string; isInPage: boolean } }
	| { type: 'ADD_HANDLER'; payload: { id: string; handler: Function } }
	| { type: 'SET_SHORTCUT_KEYS'; payload: { id: string; keys: string } }
	| { type: 'RESET_SHORTCUT_KEYS'; payload: { id: string } }
	| { type: 'RESET_ALL_SHORTCUT_KEYS' }
	| { type: 'IMPORT_SHORTCUTS'; payload: { contents: SerializedState } }
	| { type: 'OVERRIDE_CONNFLICT'; payload: Conflict }
	| { type: 'ADD_CHILD_SHORTCUTS'; payload: { shortcuts: KeyboardShortcutDefinition[] } }
	| { type: 'SYNC_FROM_PARENT'; payload: { state: State } };

export type Conflict = ConflictKeys | ConflictActive;
export type ConflictKeys = {
	type: 'KEYS';
	keys: string;
	id: string;
	conflictingKey: string;
};
export type ConflictActive = {
	type: 'ACTIVE';
	id: string;
	conflictingKey: string;
};
