import React from 'react';
import { KeyboardShortcutsContext } from '../KeyboardShortcutsProvider';

export function useKeyboardManagerState() {
	const context = React.useContext(KeyboardShortcutsContext);

	if (context === undefined) {
		throw new Error('useKeyboardShortcut must be used within a KeyboardShortcutsProvider');
	}

	return context;
}
