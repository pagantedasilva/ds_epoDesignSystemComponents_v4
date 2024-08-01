import { StatefulPanel as BaseStatefulPanel } from '@epo/epods-react-components/src/Components/Panel';
import React, { useState } from 'react';
import { panelOverrides } from './overrides';
import { renderTitle } from './styles';
import { PanelProps, StatefulPanelProps } from './types';

export const StatefulPanel = ({
	title,
	expanded,
	onClick,
	onKeyDown,
	children,
	rounded = 'rounded',
	chevronPlacement = 'right',
	theme = 'default',
	headerIcon,
	...props
}: PanelProps & StatefulPanelProps & { subtitle?: string; children?: React.ReactNode }) => {
	const [isExpanded, setIsExpanded] = useState(expanded);

	const handlePanelChange = (props: { expanded: boolean }) => {
		setIsExpanded(props.expanded);
	};

	return (
		<BaseStatefulPanel
			{...props}
			hideShadow
			overrides={panelOverrides(isExpanded, theme)}
			onChange={handlePanelChange}
			title={renderTitle(headerIcon, title)}
			chevronPlacement={chevronPlacement}
			rounded={rounded}
		>
			{children}
		</BaseStatefulPanel>
	);
};
