import React, { useState } from 'react';
import { MIcon } from '../../../../../lib-epods-react-components/lib/Components/Icon/index';
import { PlaceholderComponent } from '../../../../../lib-epods-react-components/src/Utilities/utils/Storybook/Customs';
import { useStyletron } from '../../../Themes/index';
import { StatefulPanel } from '../index';
import { PanelProps } from '../types';
import { argTypes } from './config/argTypes';

export default {
	title: 'Information/Panel/Accordion',
	component: StatefulPanel,
	argTypes: argTypes,
	args: {
		story: 'prod',
	},
};

export const PlaygroundLite = ({
	title = 'Panel header',
	expanded = true,
	onClick,
	onKeyDown,
	...args
}: PanelProps) => {
	const [isExpanded, setIsExpanded] = useState(args.expanded);
	const [useCss] = useStyletron();

	const handlePanelChange = (args: { expanded: boolean }) => {
		setIsExpanded(args.expanded);
	};

	const renderToggleIcon = ({ $expanded }) => (
		<MIcon
			icon="devices_other"
			size='medium'
			className={useCss({ marginRight: 'var(--epods--panel-header-padding-margin-icon)' })}
		/>
	);

	const renderTitle = () => (
		<h4 className="d-flex justify-content-between align-items-center w-100 m-0">
			<div
				className={`mr-l ${useCss({
					fontFamily: 'var(--epods--font-primary)',
					fontWeight: '600',
					fontSize: '20px',
				})}`}
			>
				Accordion Title
			</div>
			<div className="mb-0">
				<MIcon icon={isExpanded ? 'remove' : 'add'} />
			</div>
		</h4>
	);

	return (
		<div
			className="p-m my-0"
			style={{
				width: '800px',
				height: '250px',
			}}
		>
			<StatefulPanel
				{...args}
				overrides={{
					ToggleIcon: { component: renderToggleIcon },
				}}
				onChange={handlePanelChange}
				headerBackground="var(--epods--panel-header-bg)"
				title={renderTitle()}
			>
				<PlaceholderComponent className="mt-0 mb-0" />
			</StatefulPanel>
		</div>
	);
};
