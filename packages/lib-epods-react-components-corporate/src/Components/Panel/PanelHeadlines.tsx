import React, { useState } from 'react';
import { StatefulPanel } from './StatefulPanel';
import { renderHeader } from './styles';
import { PanelProps } from './types';

export const PanelHeadlines = ({
	expanded,
	onClick,
	onKeyDown,
	header,
	subtitle,
	children,
	...args
}: PanelProps & { header?: string; subtitle?: string; children?: React.ReactNode }) => {
	const [isExpanded, setIsExpanded] = useState(expanded);

	const handlePanelChange = (args: { expanded: boolean }) => {
		setIsExpanded(args.expanded);
	};

	return (
		<StatefulPanel
			{...args}
			overrides={{
				ToggleIcon: { component: () => <></> },
				Header: {
					style: () => ({
						padding: '24px',
					}),
				},
				Content: {
					style: () => ({
						padding: '24px',
					}),
				},
			}}
			//hideSeparator={false} // create custom types
			onChange={handlePanelChange}
			title={renderHeader(header, subtitle, isExpanded)}
		>
			{children}
		</StatefulPanel>
	);
};
