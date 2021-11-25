import { VoiceCommand, useVoiceState } from '../VoiceCommandsProvider.tsx';
import { useSpeechRecognition } from 'react-speech-recognition';

type UseVoiceCommandConfig = VoiceCommand;
type UseVoiceCommandReturnedValue = {};

export function useVoiceCommand(command: UseVoiceCommandConfig): UseVoiceCommandReturnedValue {
	const { addRecognizedCommand } = useVoiceState();
	useSpeechRecognition({
		commands: [
			{
				command: command.command,
				callback: (...args: any) => {
					console.log('useVoiceCommand wrapper', command.id);
					const ret = command.callback(...args);
					if (ret !== null) {
						addRecognizedCommand({
							type: 'voice_shortcut',
							name: command.name,
							args: args.filter((a: any) => typeof a === 'string' || a instanceof String) as string[],
						});
					}
				},
			},
		],
	});
	return {} as UseVoiceCommandReturnedValue;
}
