import React from 'react';
import { Button } from '../../Button';
import { TTooltipButton } from '../types';

export const TooltipButton = React.forwardRef((props: TTooltipButton, ref: any) => {
	const {
		icon,
		ariaLabel,
		testId,
		onClickTooltipButton,
	} = props;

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
