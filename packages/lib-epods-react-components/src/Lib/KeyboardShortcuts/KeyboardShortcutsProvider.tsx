import React from 'react';
// import { KeyCaster } from '../components/KeyCaster';
import { State, Action, KeyboardShortcutDefinition } from './redux/types';
import { keyboardShortcutReducer } from './redux/reducer';
import { ShortcutsPanel } from './ui/ShortcutsPanel';
import { SerializedState, serializeShortcuts } from './utils/serializeShortcuts';
import { initializeStateFromDefinition } from './redux/initializeStateFromDefinition';
import { usePersistOnLocalStorage } from './hooks/usePersistentStorage';
import { ShortcutsSpotlight } from './ui/ShortcutsSpotlight';
import { useKeyboardShortcut } from './hooks/useKeyboardShortcut';

export const KeyboardShortcutsContext = React.createContext<
	{ state: State; dispatch: React.Dispatch<Action> } | undefined
>(undefined);

function KeyboardPanelController() {
	const [isOpened, setIsOpened] = React.useState(false);

	useKeyboardShortcut({
		id: 'TOGGLE_SHORTCUTS_PANEL',
		handler: () => {
			setIsOpened(isOpened => !isOpened);
		},
	});

	if (isOpened) {
		return <ShortcutsPanel onClose={() => setIsOpened(isOpened => !isOpened)} />;
	}

	return null;
}

function KeyboardSpotlightController() {
	const [isOpened, setIsOpened] = React.useState(false);
	const [shouldStartOnMic, setShouldStartOnMic] = React.useState(false);
	const toggle = () => setIsOpened(isOpened => !isOpened);

	useKeyboardShortcut({
		id: 'TOGGLE_SHORTCUTS_SPOTLIGHT',
		handler: toggle,
	});

	useKeyboardShortcut({
		id: 'START_VOICE_SHORTCUT',
		handler: () => {
			if (isOpened) {
				setIsOpened(false);
				setShouldStartOnMic(false);
			} else {
				setIsOpened(true);
				setShouldStartOnMic(true);
			}
		},
	});

	if (isOpened) {
		return <ShortcutsSpotlight onComplete={() => toggle()} initialFocusOnMic={shouldStartOnMic} />;
	}

	return null;
}

export const KeyboardShortcutsProvider: React.FC<{
	allShortcuts: KeyboardShortcutDefinition[];
	initialPanelIsOpened?: boolean;
}> = ({ allShortcuts, initialPanelIsOpened = false, children }) => {
	const [state, dispatch] = React.useReducer(
		keyboardShortcutReducer,
		initializeStateFromDefinition(allShortcuts, initialPanelIsOpened),
	);

	return (
		// @ts-ignore
		<KeyboardShortcutsContext.Provider value={{ state, dispatch }}>
			<KeyboardPanelController />
			<KeyboardSpotlightController />
			{children}
		</KeyboardShortcutsContext.Provider>
	);
};

export function useKeyboardManagerState() {
	const context = React.useContext(KeyboardShortcutsContext);

	if (context === undefined) {
		throw new Error('useKeyboardShortcut must be used within a KeyboardShortcutsProvider');
	}

	return context;
}
