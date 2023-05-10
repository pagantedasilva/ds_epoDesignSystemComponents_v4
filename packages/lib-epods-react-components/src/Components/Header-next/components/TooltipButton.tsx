import React from 'react';
import { Button } from '../../Button';
import { Tooltip } from '../../Tooltip';

function TooltipButton({
	icon,
	tooltip,
	ariaLabel,
	testId,
	onClickTooltipButton,
}: {
	icon: string;
	tooltip: string;
	ariaLabel?: string;
	testId?: string;
	onClickTooltipButton?: (event: any) => any;
}) {
	return (
		// todo-a11y: improve tooltip positions - default bottom besides for last element (left)
		// todo-a11y: improve tooltip text depending on state: <action> <element>
		// <action>: open/close - switch to
		// <element>: shortcut manager - dark theme/light theme
		<Tooltip content={tooltip} placement="bottom">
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
};

export default TooltipButton;