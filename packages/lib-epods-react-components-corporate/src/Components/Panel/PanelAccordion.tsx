import React, { useState } from 'react';
import { StatefulPanel } from './StatefulPanel';
import { renderTitle, renderToggleIcon } from './styles';
import { PanelProps } from './types';
import { MIcon } from '@epo/epods-react-components/src/Components/Icon';
import { Panel } from '.';

export const StatefulPanelAccordion = ({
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
				ToggleIcon: { component: () => renderToggleIcon(isExpanded) },
			}}
			onChange={handlePanelChange}
			headerBackground={headerBackground}
			//title={renderTitle(title, isExpanded)}
			title={<div className="d-flex align-items-center gap-s"><MIcon icon="devices_other"
			size="medium" /><span>Titulo del panel</span></div>}
			chevronPlacement='right'

		>
			{children}
		</StatefulPanel>
	);
};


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
		<Panel
			{...args}
			overrides={{
				ToggleIcon: { component: () => renderToggleIcon(isExpanded) },
			}}
			onChange={handlePanelChange}
			headerBackground={headerBackground}
			//title={renderTitle(title, isExpanded)}
			title={<div className="d-flex align-items-center gap-s"><MIcon icon="devices_other"
			size="medium" /><span>Titulo del panel</span></div>}
			chevronPlacement='right'

		>
			{children}
		</Panel>
	);
};