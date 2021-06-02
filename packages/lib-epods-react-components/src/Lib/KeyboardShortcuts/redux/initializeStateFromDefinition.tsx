import { KeyboardShortcutState, State, KeyboardShortcutDefinition } from './types';
import { SHORTCUT_MANAGER_SHORTCUTS } from '../shortcuts';

export function initializeStateFromDefinition(
	allShortcuts: KeyboardShortcutDefinition[],
	initialPanelIsOpened: boolean,
): State {
	const allShortcutsState: Record<string, KeyboardShortcutState> = [
		...SHORTCUT_MANAGER_SHORTCUTS,
		...allShortcuts,
	].reduce(
		(acc, item) => ({
			...acc,
			[item.id]: {
				...item,
				keys: item.initialKeys,
				isActive: true,
				isInPage: false,
			},
		}),
		{},
	);

	const initialState: State = {
		panelOpened: initialPanelIsOpened,
		shortcuts: allShortcutsState,
	};

	return initialState;
}
