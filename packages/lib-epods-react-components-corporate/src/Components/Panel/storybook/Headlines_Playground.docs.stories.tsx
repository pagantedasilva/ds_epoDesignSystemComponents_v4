import React, { useState } from 'react';
import { MIcon } from '../../../../../lib-epods-react-components/lib/Components/Icon/index';
import { PlaceholderComponent } from '../../../../../lib-epods-react-components/src/Utilities/utils/Storybook/Customs';
import { useStyletron } from '../../../Themes/index';
import { Checkbox } from '../../Checkbox/index';
import { StatefulPanel } from '../index';
import { PanelProps } from '../types';
import { argTypes } from './config/argTypes';

export default {
	title: 'Information/Panel/Headlines',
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
		<div className="d-flex mr-m align-self-start">
			<Checkbox checked={true} />
		</div>
	);

	const renderHeader = () => (
		<div className="d-flex justify-content-between align-items-center w-100 m-0">
			<div className="d-flex m-0 mr-l flex-column">
				<div
					className={`m-0 mb-s ${useCss({
						fontFamily: 'var(--epods--font-primary)',
						fontWeight: '600',
						fontSize: '25px',
					})}`}
				>
					Headline 3
				</div>
				<div
					className={`m-0 ${useCss({
						fontFamily: 'var(--epods--font-primary)',
						fontSize: '16px',
					})}`}
				>
					Short description text dolor sit amet, consectetur adipisicing elit, sed do eiusmod tempor
					incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam.
				</div>
			</div>
			<div className="m-0">
				<MIcon size="36px" icon={isExpanded ? 'remove_circle' : 'add_circle'} />
			</div>
		</div>
	);

	return (
		<div
			className="p-m my-0"
			style={{
				width: '876px',
				height: '132px',
			}}
		>
			<StatefulPanel
				{...args}
				overrides={{
					ToggleIcon: { component: renderToggleIcon },
					Header: {
						style: () => ({
							padding: '24px',
						}),
					},
				}}
				onChange={handlePanelChange}
				title={renderHeader()}
			>
				<PlaceholderComponent className="mt-0 mb-0" />
			</StatefulPanel>
		</div>
	);
};
