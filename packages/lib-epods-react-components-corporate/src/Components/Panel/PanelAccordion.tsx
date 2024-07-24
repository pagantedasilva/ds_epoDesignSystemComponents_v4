import React, { useState } from 'react';
import { StatefulPanel } from './StatefulPanel';
import { renderTitle, renderToggleIcon } from './styles';
import { PanelProps } from './types';

export const PanelAccordion = ({
	title,
	expanded,
	onClick,
	onKeyDown,
	headerBackground,
	children,
	...args
}: PanelProps & { subtitle?: string; children?: React.ReactNode }) => {
	const [isExpanded, setIsExpanded] = useState(expanded);

	const handlePanelChange = (args: { expanded: boolean }) => {
		setIsExpanded(args.expanded);
	};

	return (
		<StatefulPanel
			{...args}
			overrides={{
				ToggleIcon: { component: renderToggleIcon },
			}}
			onChange={handlePanelChange}
			headerBackground={headerBackground}
			title={renderTitle(title, isExpanded)}
		>
			{children}
		</StatefulPanel>
	);
};
