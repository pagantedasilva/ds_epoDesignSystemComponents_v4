import React from 'react';
// import { KeyCaster } from '../components/KeyCaster';
import { State, Action, KeyboardShortcutDefinition, ActionType } from './redux/types';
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

function KeyboardPanelController(props: { id?: string }) {
	const [isOpened, setIsOpened] = React.useState(false);

	useKeyboardShortcut({
		id: 'TOGGLE_SHORTCUTS_PANEL',
		handler: () => {
			console.log('KeyboardPanelController... toggling');
			setIsOpened(isOpened => !isOpened);
		},
	});

	if (isOpened) {
		return <ShortcutsPanel id={props.id} onClose={() => setIsOpened(isOpened => !isOpened)} />;
	}

	return null;
}

function KeyboardSpotlightController() {
	const [isOpened, setIsOpened] = React.useState(false);
	const [shouldStartOnMic, setShouldStartOnMic] = React.useState(false);
	const toggle = () => {
		setIsOpened(isOpened => !isOpened);
	};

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

const EVENT_TO_REDUX_ACTION: Record<string, ActionType> = {
	'ds-keyboard-shortcuts-reset-keys': 'RESET_SHORTCUT_KEYS',
	'ds-keyboard-shortcuts-set-keys': 'SET_SHORTCUT_KEYS',
	'ds-keyboard-shortcuts-toggle-is-active': 'TOGGLE_IS_ACTIVE',
	'ds-keyboard-shortcuts-reset-all': 'RESET_ALL_SHORTCUT_KEYS',
	'ds-keyboard-shortcuts-import': 'IMPORT_SHORTCUTS',
	'ds-keyboard-shortcuts-override-conflict': 'OVERRIDE_CONNFLICT',
};

export const KeyboardShortcutsProvider: React.FC<{
	id?: string;
	allShortcuts: KeyboardShortcutDefinition[];
	disableManagement?: boolean;
	disableSpotlight?: boolean;
	listenChildrenEvents?: boolean;
	listenParentEvents?: boolean;
}> = ({
	id = 'empty',
	allShortcuts,
	disableManagement = false,
	disableSpotlight = false,
	listenChildrenEvents = false,
	listenParentEvents = true,
	children,
}) => {
	console.log(`KeyboardShortcutsProvider (${id})`);
	const [state, dispatch] = React.useReducer(
		keyboardShortcutReducer,
		initializeStateFromDefinition(allShortcuts, {
			includePanel: !disableManagement,
			includeSpotlight: !disableSpotlight,
		}),
	);

	function onKeyboardShortcutStarter() {
		if (listenChildrenEvents) {
			// @ts-ignore
			document.addEventListener('ds-keyboard-shortcuts-initialized', event => {
				// extract data
				// @ts-ignore
				const { state: childState } = event.detail;

				dispatch({ type: 'ADD_CHILD_SHORTCUTS', payload: { state: childState } });

				console.log(`got child state initialization ${id}`, childState); // 1
			});
		}

		if (listenParentEvents && !listenChildrenEvents) {
			Object.keys(EVENT_TO_REDUX_ACTION).forEach(eventName => {
				document.addEventListener(eventName, event => {
					debugger;
					// @ts-ignore
					const { id: eventId, payload } = event.detail;
					if (id === eventId) {
						return;
					}
					// @ts-ignore
					dispatch({ type: EVENT_TO_REDUX_ACTION[eventName], payload });
					console.log(`(${id}):`, eventName, payload);
				});
			});
		}

		const myEvent = new CustomEvent('ds-keyboard-shortcuts-initialized', {
			bubbles: true, // bubble event to containing elements
			composed: true, // let the event pass through the shadowDOM boundary
			detail: {
				state,
			},
		});

		console.log(`(${id}) dispatching`, state);
		// @ts-ignore
		document.dispatchEvent(myEvent);
	}

	React.useEffect(onKeyboardShortcutStarter, []);

	return (
		// @ts-ignore
		<KeyboardShortcutsContext.Provider value={{ state, dispatch }}>
			{disableManagement ? null : <KeyboardPanelController id={id} />}
			{disableSpotlight ? null : <KeyboardSpotlightController />}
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
