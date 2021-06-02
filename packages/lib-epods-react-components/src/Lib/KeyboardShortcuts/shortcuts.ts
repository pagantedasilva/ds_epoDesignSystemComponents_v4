import { KeyboardShortcutDefinition } from './redux/types';

export const SHORTCUT_MANAGER_SHORTCUTS: KeyboardShortcutDefinition[] = [
	{
		id: 'TOGGLE_SHORTCUTS_PANEL',
		name: 'Open keyboard shortcuts panel',
		initialKeys: 'ctrl+h',
		triggersInInputs: true,
		triggersInTextareas: true,
		isDesactivatable: false,
	},
	{
		id: 'TOGGLE_SHORTCUTS_SPOTLIGHT',
		name: 'Spotlight',
		initialKeys: 'ctrl+/',
	},
	{
		id: 'START_VOICE_SHORTCUT',
		name: 'Start voice shortcut',
		initialKeys: 'ctrl+.',
		triggersInInputs: true,
	},
];
