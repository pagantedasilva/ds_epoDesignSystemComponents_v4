import React from 'react';
import { Button, TButton } from '../../Button';
import { Tooltip } from '../../Tooltip';
import { TTooltipButton } from '../types';
import { useKeyboardShortcut } from '../../../Lib/KeyboardShortcuts';

// export const Button = 		 React.forwardRef((props: ButtonProps, ref: any) => {
// 	return <View {...props} ref={ref} />;
// });
export const TooltipButton = React.forwardRef((props: TTooltipButton, ref: any) => {
	// export const TooltipButton = (props: TTooltipButton) => {
	const {
		icon,
		tooltip,
		ariaLabel,
		testId,
		onClickTooltipButton,
		keyboardShortcut,
	} = props;

	if (keyboardShortcut) {
		useKeyboardShortcut({
			id: 'HEADER_HELP',
			handler: () => {
				ref.current?.click();
				console.log('help ks clicked', ref);
			},
		});
	}

	// todo-a11y: improve tooltip positions - default bottom besides for last element (left)
	// todo-a11y: improve tooltip text depending on state: <action> <element>
	// <action>: open/close - switch to
	// <element>: shortcut manager - dark theme/light theme
	/**
	 * We commented this part because there is an issue with Tooltip
	 */
	// return <Tooltip content={tooltip} placement="bottom" ref={helpButtonRef}>
	// 	<Button
	// 		theme="toggle"
	// 		iconBefore={icon}
	// 		aria-label={ariaLabel}
	// 		data-testid={testId}
	// 		className="h-100 px-l border-0 rounded-0"
	// 		onClick={onClickTooltipButton}
	// 	/>
	// </Tooltip >
	return <Button
		theme="toggle"
		iconBefore={icon}
		aria-label={ariaLabel}
		data-testid={testId}
		className="h-100 px-l border-0 rounded-0"
		onClick={onClickTooltipButton}
		ref={ref}
	/>
});
