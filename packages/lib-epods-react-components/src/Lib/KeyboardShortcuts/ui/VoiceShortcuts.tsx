import React from 'react';
import Draggable from 'react-draggable';
import SpeechRecognition, { useSpeechRecognition } from 'react-speech-recognition';
import { useKeyboardManagerState } from '../hooks/useKeyboardManagerState';
import { Button } from '../../../Components';
import { MIcon } from '../../../Components/Icon';
import { useVoiceState, VoiceComandState } from '../VoiceCommandsProvider.tsx';
import { useVoiceCommand } from '../hooks/useVoiceCommand.ts';
import { useElementSize } from '../utils/useElementSize';

export const VoiceShortcuts: React.FC = () => {
	const stopListeningRef = React.useRef();
	const startListeningRef = React.useRef();
	const { state } = useKeyboardManagerState();
	const { state: voiceCommandsState, addRecognizedCommand, clearHistory } = useVoiceState();
	const commands: Array<{
		command: string;
		callback: (...args: any[]) => unknown;
		isFuzzyMatch?: boolean;
		fuzzyMatchingThreshold?: number;
		bestMatchOnly?: boolean;
	}> = Object.keys(state.shortcuts).map(key => {
		const shortcut = state.shortcuts[key];

		return {
			command: shortcut.name,
			callback: () => {
				if (shortcut.isActive && shortcut.handler) {
					addRecognizedCommand({
						type: 'keyboard_shortcut',
						name: shortcut.name,
					});
					shortcut.handler();
				}
			},
			deps: shortcut.deps,
			isFuzzyMatch: true,
			fuzzyMatchingThreshold: 0.7,
			bestMatchOnly: true,
		};
	});

	const { transcript, resetTranscript, listening } = useSpeechRecognition({
		commands,
		clearTranscriptOnListen: true,
	});

	useVoiceCommand({
		id: 'clear',
		name: 'Clear',
		command: 'clear',
		callback: () => {
			resetTranscript();
			clearHistory();
		},
	});

	React.useEffect(() => {
		SpeechRecognition.startListening({
			continuous: true,
			language: 'en-US',
		});

		return () => {
			SpeechRecognition.stopListening();
		};
	}, []);

	React.useEffect(() => {
		resetTranscript();
	}, [resetTranscript, voiceCommandsState.history.length]);
	const wrapperRef = React.useRef(null);
	const { width, height } = useElementSize(wrapperRef);

	return (
		<div
			ref={wrapperRef}
			style={{
				position: 'fixed',
				top: 15,
				left: 15,
				right: 15,
				bottom: 15,
				pointerEvents: 'none',
				zIndex: 9999,
			}}
		>
			{width === 0 || height === 0 ? null : (
				<Draggable
					bounds="parent"
					defaultPosition={{
						x: width / 2 - 150,
						y: height / 3,
					}}
				>
					<div
						style={{
							backgroundColor: '#eee',
							padding: 15,
							cursor: 'move',
							width: '300px',
							position: 'absolute',
							top: 0,
							left: 0,
							pointerEvents: 'all',
						}}
					>
						<h2 className="text-brand-dark d-flex align-items-center mb-m">
							<MIcon aria-hidden="true" icon="mic" size={'22px'} className="mr-s" />
							<span className="h4">Voice Commands</span>
						</h2>
						{transcript ? <span className="font-italic">&ldquo;{transcript}&rdquo;</span> : null}

						{voiceCommandsState.history.length > 0 ? (
							<>
								<h3 className="h6 mt-m">History</h3>
								<ul className="m-0 p-0">
									{voiceCommandsState.history.map(({ type, name, args }, index) => (
										<li key={`${name}${index}`} className="m-0 p-0 d-flex align-items-center  ">
											<MIcon
												aria-hidden="true"
												icon={type === 'voice_shortcut' ? 'mic' : 'keyboard'}
												size={'15px'}
												className="mr-s"
											/>
											<span>
												{name}
												{args && args.length > 0 ? <>&nbsp; ({args?.join(', ')})</> : null}
											</span>
										</li>
									))}
								</ul>
							</>
						) : null}

						<div className="mt-l d-flex justify-content-end">
							{listening ? (
								<Button
									ref={stopListeningRef}
									type="button"
									theme="secondary"
									onClick={() => {
										SpeechRecognition.stopListening();
									}}
								>
									Stop
									<MIcon aria-hidden="true" icon="stop" size={'20px'} className="ml-xs" />
								</Button>
							) : (
								<Button
									ref={startListeningRef}
									type="button"
									theme="secondary"
									onClick={() => {
										SpeechRecognition.startListening();
									}}
								>
									Start
									<MIcon aria-hidden="true" icon="play_arrow" size={'20px'} className="ml-xs" />
								</Button>
							)}
						</div>
					</div>
				</Draggable>
			)}
		</div>
	);
};
