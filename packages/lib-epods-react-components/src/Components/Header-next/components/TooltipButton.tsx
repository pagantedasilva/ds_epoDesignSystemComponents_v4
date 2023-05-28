import React from 'react';
import { Button } from '../../Button';
import { Tooltip } from '../../Tooltip';
import { TTooltipButton } from '../types';
import { useKeyboardShortcut } from '../../../Lib/KeyboardShortcuts';

// export const Button = 		 React.forwardRef((props: ButtonProps, ref: any) => {
// 	return <View {...props} ref={ref} />;
// });
export const TooltipButton = React.forwardRef((props: TTooltipButton, ref: any) => {
	const {
		icon,
		tooltip,
		ariaLabel,
		testId,
		onClickTooltipButton,
		keyboardShortcut
	} = props;

	const helpButtonRef = React.useRef<HTMLButtonElement | null>(null);
	const globalNavigationButtonRef = React.useRef<HTMLButtonElement | null>(null);

	if (keyboardShortcut) {
		useKeyboardShortcut({
			id: 'HEADER_HELP',
			handler: () => {
				// helpButtonRef.current?.click();
				console.log('help ks clicked', helpButtonRef);
			},
		});
	}

	// todo-a11y: improve tooltip positions - default bottom besides for last element (left)
	// todo-a11y: improve tooltip text depending on state: <action> <element>
	// <action>: open/close - switch to
	// <element>: shortcut manager - dark theme/light theme
	return (<Tooltip content={tooltip} placement="bottom" ref={helpButtonRef}>
		<Button
			theme="toggle"
			iconBefore={icon}
			aria-label={ariaLabel}
			data-testid={testId}
			className="h-100 px-l border-0 rounded-0"
			onClick={onClickTooltipButton}
		/>
	</Tooltip>
	);
});
