import React from 'react';
import { useKeyboardShortcut } from './hooks/useKeyboardShortcut';
import { SHORTCUT_VOICE_SHORTCUT } from './shortcuts';
import { VoiceShortcuts } from './ui/VoiceShortcuts';

export type VoiceCommand = {
	id: string;
	name: string;
	command: string;
	callback: (...args: any[]) => any;
	deps?: any[];
};
export type VoiceComandState = VoiceCommand & { isActive: boolean };
export type RecognizedCommand = {
	type: 'keyboard_shortcut' | 'voice_shortcut';
	name: string;
	args?: string[];
};

export type State = {
	commands: Record<string, VoiceComandState>;
	history: RecognizedCommand[];
};

export const VoiceCommandsContext = React.createContext<
	| {
			state: State;
			setState: React.Dispatch<React.SetStateAction<State>>;
			addRecognizedCommand: (command: RecognizedCommand) => void;
			clearHistory: () => void;
	  }
	| undefined
>(undefined);

export const VoiceCommandsProvider: React.FC = ({ children }) => {
	const [state, setState] = React.useState<State>({
		commands: {},
		history: [],
	});
	const addRecognizedCommand = (command: RecognizedCommand) => {
		setState(old => ({
			...old,
			history: old.history.concat([command]),
		}));
	};
	const clearHistory = () => {
		setState(old => ({
			...old,
			history: [],
		}));
	};
	const [isUiVisible, setIsUiVisible] = React.useState(false);

	useKeyboardShortcut({
		id: SHORTCUT_VOICE_SHORTCUT.id,
		handler: () => {
			setIsUiVisible(val => !val);
		},
	});
	return (
		<VoiceCommandsContext.Provider value={{ state, setState, addRecognizedCommand, clearHistory }}>
			{children}

			{isUiVisible ? <VoiceShortcuts /> : null}
		</VoiceCommandsContext.Provider>
	);
};

export function useVoiceState() {
	const context = React.useContext(VoiceCommandsContext);

	if (context === undefined) {
		throw new Error('useVoiceState must be used within a VoiceCommandsProvider');
	}

	return context;
}
