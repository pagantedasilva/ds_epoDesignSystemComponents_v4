import { KeyboardShortcutState, State, KeyboardShortcutDefinition } from './types';
import {
	SHORTCUT_MANAGER_SHORTCUTS,
	SHORTCUT_PANEL_SHORTCUT,
	SHORTCUT_SPOTLIGHT_SHORTCUT,
	SHORTCUT_SPOTLIGHT_VOICE_SHORTCUT,
} from '../shortcuts';

type Options = {
	includeSpotlight: boolean;
	includePanel: boolean;
};
export function initializeStateFromDefinition(
	allShortcuts: KeyboardShortcutDefinition[],
	options: Options = {
		includeSpotlight: true,
		includePanel: true,
	},
): State {
	let previousState: null | State = null;
	try {
		const localData = localStorage.getItem('EPO_KEYBOARD_SHORTCUTS_STATE');
		if (localData) {
			previousState = JSON.parse(localData);
		}
	} catch (error) {}
	const allShortcutsState: Record<string, KeyboardShortcutState> = ([] as KeyboardShortcutDefinition[])
		.concat(options.includePanel ? [SHORTCUT_PANEL_SHORTCUT] : [])
		.concat(options.includeSpotlight ? [SHORTCUT_SPOTLIGHT_SHORTCUT, SHORTCUT_SPOTLIGHT_VOICE_SHORTCUT] : [])
		.concat(allShortcuts)
		.reduce(
			(acc, item) => ({
				...acc,
				[item.id]: {
					...item,
					keys: (previousState as State)?.shortcuts[item.id]?.keys ?? item.initialKeys,
					isActive: (previousState as State)?.shortcuts[item.id]?.isActive ?? true,
					isInPage: false,
					instances: 0,
				},
			}),
			{},
		);

	const initialState: State = {
		shortcuts: {
			...allShortcutsState,
		},
	};

	return initialState;
}
