import React from 'react';
import { KeyboardShortcutState } from '../redux/types';
import keycode from 'keycode';
import { normalizeKeyName } from './normalizeKeycode';
import { Input } from '../../../Components/Input';
import { MIcon } from '../../../Components/Icon';
import { styled } from 'baseui';

const Wrapper = styled('div', {
	position: 'relative',
	width: '95px',
	flex: '0 0 auto',
});

const ButtonReset = styled('button', {
	position: 'absolute',
	top: '50%',
	right: '0.375em',
	transform: 'translateY(-50%)',
	background: 'transparent',
	border: 'none',
	padding: 0,
	display: 'flex',
});

function removeKeyFromObject(obj: Record<any, any>, val: string) {
	const { [val]: _, ...rest } = obj;
	return rest;
}

function getNormalizedKeycode(event: React.KeyboardEvent<any>) {
	let keycodeValue = keycode(event.keyCode).toLowerCase();
	if (keycodeValue === 'left command' || keycodeValue === 'right command') {
		keycodeValue = 'meta';
	}

	return keycodeValue;
}

export const InputCaptureKeyboardShortcut: React.FC<{
	state: KeyboardShortcutState;
	onComplete(newVal: string): void;
	isOverridable?: boolean;
	resetButtonProps?: React.ComponentProps<'button'>;
	hasConflict?: boolean;
} & React.ComponentProps<'input'>> = ({
	state,
	onComplete,
	resetButtonProps = {},
	hasConflict = false,
	isOverridable,
	...rest
}) => {
	const { className, ...restWithoutClassName } = rest;
	const [isRecording, setIsRecording] = React.useState(false);
	const [pressedKeycodes, setPressedKeycodes] = React.useState<Record<string, true>>({});
	const [currentlyPressedKeycodes, setCurrentlyPressedKeycodes] = React.useState<Record<string, true>>({});
	const pressedKeysToString = (map: Record<string, true>) => Object.keys(map).join('+');

	const onKeyDown: React.KeyboardEventHandler<HTMLInputElement> = event => {
		// prevent keyboard shortcuts from happening while recording...
		const keycodeValue = getNormalizedKeycode(event);

		if (keycodeValue === 'tab') {
			return;
		}

		event.stopPropagation();
		event.preventDefault();
		setIsRecording(true);

		setPressedKeycodes({
			...pressedKeycodes,
			[keycodeValue]: true,
		});
		setCurrentlyPressedKeycodes({
			...currentlyPressedKeycodes,
			[keycodeValue]: true,
		});
	};

	const onFocus: React.FocusEventHandler<HTMLInputElement> = event => {
		setIsRecording(true);
		setCurrentlyPressedKeycodes({});
		setPressedKeycodes({});
		// select whole text
		event.target.setSelectionRange(0, event.target.value.length);
	};

	const onBlur: React.FocusEventHandler<HTMLInputElement> = _event => {
		setIsRecording(false);
	};

	function pressedAtLeastOneNonMetaKey() {
		return Object.keys(pressedKeycodes).some(keycode => {
			// if we find a non-modifier key, then it is valid
			return !['meta', 'ctrl', 'alt', 'shift'].includes(keycode);
		});
	}

	const onKeyUp: React.KeyboardEventHandler<HTMLInputElement> = event => {
		// prevent keyboard shortcuts from happening while recording...
		event.stopPropagation();
		event.preventDefault();
		const keycodeValue = getNormalizedKeycode(event);
		// finished
		if (Object.keys(currentlyPressedKeycodes).length === 1) {
			// do we have a valid shortcut?
			const isValid = pressedAtLeastOneNonMetaKey();
			// && pressedNoMoreThanOneNonMetaKey()
			if (isValid) {
				onComplete(pressedKeysToString(pressedKeycodes));
				setCurrentlyPressedKeycodes({});
				setPressedKeycodes({});
				setIsRecording(false);
				return;
				// finish
			} else {
				setCurrentlyPressedKeycodes({});
				setPressedKeycodes({});
				return;
			}
		}

		setCurrentlyPressedKeycodes(removeKeyFromObject(currentlyPressedKeycodes, keycodeValue));
	};

	function isModified(key: string) {
		return ['meta', 'shift', 'control', 'ctrl', 'alt'].includes(key);
	}

	function shortcutToString(keysStr: string) {
		// return keysStr;
		const keys = keysStr.split('+');
		type ModifiersAndKeysTuple = [string[], string[]];
		const dividedKeys: ModifiersAndKeysTuple = keys.reduce(
			([modifiers, others]: ModifiersAndKeysTuple, cur: string): ModifiersAndKeysTuple => {
				if (isModified(cur)) {
					return [modifiers.concat([cur]), others];
				} else {
					return [modifiers, others.concat([cur])];
				}
			},
			[[], []],
		);

		const uiValue = [...dividedKeys[0], ...dividedKeys[1]].map(w => normalizeKeyName(w)).join(' ');
		return uiValue;
	}

	return (
		<Wrapper className={className}>
			<Input
				onFocus={onFocus}
				onBlur={onBlur}
				onKeyDown={onKeyDown}
				onKeyUp={onKeyUp}
				value={isRecording ? '' : shortcutToString(state.keys) ?? ''}
				warning={hasConflict}
				disabled={isOverridable === false}
				placeholder={'Recording'}
				{...restWithoutClassName}
			/>
			{state.keys !== state.initialKeys ? (
				<ButtonReset type="button" aria-label="reset" {...resetButtonProps}>
					<MIcon icon="refresh" aria-hidden="true" size="16px" />
				</ButtonReset>
			) : null}
		</Wrapper>
	);
};
