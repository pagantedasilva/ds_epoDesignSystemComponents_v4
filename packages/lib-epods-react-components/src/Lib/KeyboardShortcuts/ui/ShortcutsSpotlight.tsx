import React from 'react';
import { useKeyboardManagerState } from '../hooks/useKeyboardManagerState';
import { StringWithMatches } from './StringWithMatches';
import { styled } from 'baseui';
import { MIcon } from '../../../Components/Icon';
import { borderStyle, marginSize, paddingSize } from '../../../Utilities/utils/Theming';
import { StyleObject } from 'styletron-standard';
import { dialogBackdropStyles } from '../../../Components/Dialog/styles';
import { Button } from '../../../Components';
import {
	Select,
	SIZE,
	TYPE,
	SelectProps,
	StyledIconsContainer,
	StyledPlaceholder,
	//StyledInputContainer,
} from 'baseui/select';
import { ButtonProps } from '../../../Components/Button';
import { KeyboardShortcutState } from '../redux/types';
import { optionContentStyle, popOverBodyStyle } from '../../../Components/Dropdown/styles';
import { VOICE_SHORTCUTS } from '../voice-shortcuts.ts';
import Fuse from 'fuse.js';
import SpeechRecognition, { useSpeechRecognition } from 'react-speech-recognition';
/* const SpeechRecognition = require('react-speech-recognition').default;
const { useSpeechRecognition } = require('react-speech-recognition'); */

const Container = styled('div', {
	position: 'relative',
	width: '350px',
	marginTop: '10vh',
	opacity: 1,
});

const Aside = styled('aside', {
	position: 'fixed',
	top: 0,
	bottom: 0,
	left: 0,
	right: 0,
	display: 'flex',
	alignItems: 'flex-start',
	justifyContent: 'center',
});
const Backdrop = styled('div', {
	position: 'absolute',
	top: 0,
	bottom: 0,
	right: 0,
	left: 0,
	...dialogBackdropStyles,
});

const Transcript = styled('span', {
	position: 'absolute',
	left: '36px',
	right: '48px',
	top: '50%',
	transform: 'translateY(-50%)',
	display: 'block',
	whiteSpace: 'nowrap',
	overflow: 'hidden',
	textOverflow: 'ellipsis',
	zIndex: 100,
});

const CustomSelect: React.FC<SelectProps & {
	micButtonProps: ButtonProps;
	renderMic?: boolean;
	isListening: boolean;
	transcript?: string;
}> = ({ micButtonProps, isListening, renderMic = false, transcript, ...rest }) => {
	return (
		<Select
			type={TYPE.search}
			clearable
			size={SIZE.large}
			overrides={{
				Root: {
					style: {
						...popOverBodyStyle(),
						...paddingSize('0', '0', '0', '0'),
					},
					props: {
						'data-epo': 'epo-dropdown', // TODO add version suffix
					},
				},
				Placeholder: {
					component: (props: any) => {
						if (isListening) {
							if (transcript) {
								return null;
							}
							return <StyledPlaceholder {...props}>listening...</StyledPlaceholder>;
						}

						return <StyledPlaceholder {...props} />;
					},
				},
				IconsContainer: {
					component: (props: any) => {
						return (
							<>
								<StyledIconsContainer {...props} />
								{renderMic ? (
									<Button
										aria-label="Voice shortcuts"
										theme="toggle"
										type="button"
										className="px-xs"
										{...micButtonProps}
									>
										<MIcon icon="mic" size={'20px'} aria-hidden="true" />
									</Button>
								) : null}
							</>
						);
					},
				},
				ClearIcon: {
					component: () => <MIcon icon="clear" size="18px" color="var(--epods--dropdrown-text-color)" />,
				},
				ControlContainer: {
					style: {
						paddingRight: '10px',
						display: 'flex',
						alignItems: 'center',
						...borderStyle('none'),
					} as StyleObject,
				},
				// InputContainer: {
				// 	component: (props: any) => {
				// 		return (
				// 			<>
				// 				<StyledInputContainer {...props} />
				// 				{transcript && isListening ? <span>{transcript}</span> : null}
				// 			</>
				// 		);
				// 	},
				// },
				SearchIcon: {
					component: () => <MIcon icon={'search'} size="18px" color={'#0B0C0C'} />,
				},
				SelectArrow: {
					style: { display: 'none' },
				},
				Popover: {
					props: {
						overrides: {
							Body: {
								style: popOverBodyStyle(),
								props: {
									'data-epo': 'epo-dropdown',
								},
							},
						},
					},
				},
				OptionContent: {
					style: ({ $selected, $isHighlighted, $theme }: any) => {
						return {
							...(optionContentStyle($theme, $selected, $isHighlighted, rest) as any),
							overflow: 'hidden',
							whiteSpace: 'nowrap',
							textOverflow: 'ellipsis',
						};
					},
				},
				DropdownListItem: {
					style: ({ $selected, $isHighlighted, $theme }: any) => {
						return {
							...marginSize('0', '0', '0', '0'),
							...paddingSize('0', '0', '0', '0'),
							fontFamily: 'var(--epods--font-secondary)',
							backgroundColor: 'transparent',
						};
					},
				},
				Dropdown: {
					style: {
						boxShadow: 'none',
					},
				},
			}}
			{...rest}
		/>
	);
};

export const ShortcutsSpotlight: React.FC<{
	initialFocusOnMic?: boolean;
	onComplete: () => void;
}> = ({ onComplete, initialFocusOnMic = false }) => {
	const { state } = useKeyboardManagerState();

	const [isListening, setIsListening] = React.useState(initialFocusOnMic);
	const commands = Object.keys(state.shortcuts)
		.map(id => {
			const shortcut = state.shortcuts[id];

			return {
				command: shortcut.name,
				callback: (...args: any[]) => {
					setIsListening(false);
					SpeechRecognition.stopListening();
					resetTranscript();
					if (shortcut.handler) {
						onComplete();
						shortcut.handler(...args);
					}
				},
				isFuzzyMatch: true,
				fuzzyMatchingThreshold: 0.7,
				bestMatchOnly: true,
			};
		})
		.filter(Boolean);
	const { transcript, resetTranscript } = useSpeechRecognition({
		commands: commands.concat(
			// @ts-ignore
			VOICE_SHORTCUTS.map(def => ({
				...def,
				callback: (...args: any) => {
					def.callback(...args);
					setIsListening(false);
					SpeechRecognition.stopListening();
					resetTranscript();
					onComplete();
				},
				// isFuzzyMatch: true,
				// fuzzyMatchingThreshold: 0.7,
				// bestMatchOnly: true,
			})),
		),
		clearTranscriptOnListen: true,
	});

	const controlRef = React.useRef<HTMLInputElement | HTMLDivElement>(null);
	const shortcuts = Object.values(state.shortcuts);
	const fuse = new Fuse(shortcuts, {
		includeMatches: true,
		shouldSort: false,
		minMatchCharLength: 2,
		findAllMatches: false,
		keys: ['name'],
		ignoreLocation: false,
		threshold: 0.5,
	});
	const [results, setResults] = React.useState<Array<Fuse.FuseResult<KeyboardShortcutState>>>([]);
	// TODO: stackoverflow.com/questions/63288798/typescript-error-on-importing-fuse-js-library

	React.useEffect(() => {
		if (transcript.indexOf('stop') !== -1) {
			resetTranscript();
			SpeechRecognition.stopListening();
			setIsListening(false);
			onComplete();
		}
	}, [onComplete, resetTranscript, transcript]);

	React.useLayoutEffect(() => {
		if (initialFocusOnMic) {
			// @ts-ignore
			const button: HTMLButtonElement | undefined | null =
				controlRef.current?.parentElement?.parentElement?.nextElementSibling?.nextElementSibling;
			if (button) {
				setTimeout(() => {
					button.click();
				}, 100);
			}
		}
	}, [initialFocusOnMic, controlRef, resetTranscript]);
	const [isLoading, setIsLoading] = React.useState(false);

	const handleInputChange = function(term: string) {
		if (!term) {
			setResults([]);
			return;
		}
		const nextOptions = fuse.search(term);
		setResults(nextOptions);
	};

	return (
		<Aside>
			<Backdrop />
			<Container>
				<CustomSelect
					transcript={transcript}
					aria-label="Search shortcuts"
					isListening={isListening}
					controlRef={controlRef}
					escapeClearsValue={true}
					placeholder={'Type shortcuts or use voice input'}
					options={results}
					filterOptions={(options, filterValue) => {
						return options.filter(resultItem => {
							if (['START_VOICE_SHORTCUT', 'TOGGLE_SHORTCUTS_SPOTLIGHT'].includes(resultItem.item.id)) {
								return false;
							}
							return resultItem.item.handler;
						});
					}}
					onInputChange={event => {
						// @ts-ignore
						const target = event.target as HTMLInputElement;
						handleInputChange(target.value);
					}}
					onChange={({ value }) => {
						if (value.length === 1) {
							const item = (value[0] as Fuse.FuseResult<KeyboardShortcutState>).item;
							if (item.handler) {
								item.handler();
								onComplete();
							}
						}
					}}
					getOptionLabel={({ option, optionState }) => {
						const resultItem = option as Fuse.FuseResult<KeyboardShortcutState>;

						return (
							<StringWithMatches
								text={resultItem.item.name}
								matches={
									[...Array.from(resultItem.matches ?? [{ indices: [] }])[0].indices] as Array<
										[number, number]
									>
								}
							/>
						);
					}}
					renderMic={SpeechRecognition.browserSupportsSpeechRecognition()}
					micButtonProps={{
						isSelected: isListening,
						// @ts-ignore
						onClick: (event: React.MouseEvent<HTMLButtonElement>) => {
							// So the select doesn't get focus
							event.stopPropagation();
							if (isListening) {
								setIsListening(false);
								SpeechRecognition.stopListening();
							} else {
								setIsListening(true);
								resetTranscript();
								SpeechRecognition.startListening();
							}
						},
					}}
				/>
				{isListening && transcript ? <Transcript>{transcript}</Transcript> : null}
			</Container>
		</Aside>
	);
};
