import { MIcon } from '@epo/epods-react-components/src/Components/Icon';
import {
	Panel as BasePanel,
	StatefulPanel as BaseStatefulPanel,
} from '@epo/epods-react-components/src/Components/Panel';
import { useStyletron } from '@epo/epods-react-components/src/Themes';
import React, { useState } from 'react';
import { Checkbox } from '../Checkbox';
import { PanelProps, StatefulPanelProps } from './types';

export const StatefulPanel = (props: PanelProps & StatefulPanelProps) => {
	return <BaseStatefulPanel {...props} hideShadow />;
};

export const Panel = React.forwardRef((props: PanelProps, ref: any) => {
	return <BasePanel ref={ref} {...props} hideShadow />;
});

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
	const [useCss] = useStyletron();

	const handlePanelChange = (args: { expanded: boolean }) => {
		setIsExpanded(args.expanded);
	};

	const renderToggleIcon = () => (
		<MIcon
			icon="devices_other"
			size="medium"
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
				{title}
			</div>
			<div className="mb-0">
				<MIcon icon={isExpanded ? 'remove' : 'add'} />
			</div>
		</h4>
	);

	return (
		<StatefulPanel
			{...args}
			overrides={{
				ToggleIcon: { component: renderToggleIcon },
			}}
			onChange={handlePanelChange}
			headerBackground={headerBackground}
			title={renderTitle()}
		>
			{children}
		</StatefulPanel>
	);
};

export const PanelHeadlines = ({
	expanded,
	onClick,
	onKeyDown,
	header,
	subtitle,
	children,
	hideSeparator,
	...args
}: PanelProps & { header?: string; subtitle?: string; children?: React.ReactNode }) => {
	const [isExpanded, setIsExpanded] = useState(expanded);
	const [useCss] = useStyletron();

	const handlePanelChange = (args: { expanded: boolean }) => {
		setIsExpanded(args.expanded);
	};

	const renderHeader = () => (
		<div className="d-flex justify-content-between align-items-center w-100 m-0">
			<div className="d-flex m-0 mr-m align-self-start">
				<Checkbox checked={true} onClick={() => null} />
			</div>
			<div className="d-flex m-0 mr-l flex-column">
				<div
					className={`m-0 mb-s ${useCss({
						fontFamily: 'var(--epods--font-primary)',
						fontWeight: '600',
						fontSize: '25px',
					})}`}
				>
					{header}
				</div>
				<div
					className={`m-0 ${useCss({
						fontFamily: 'var(--epods--font-primary)',
						fontSize: '16px',
					})}`}
				>
					{subtitle}
				</div>
			</div>
			<div className="m-0">
				<MIcon size="36px" icon={isExpanded ? 'remove_circle' : 'add_circle'} />
			</div>
		</div>
	);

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
						//padding: '24px',
					}),
				},
			}}
			hideSeparator={hideSeparator}
			onChange={handlePanelChange}
			title={renderHeader()}
		>
			{children}
		</StatefulPanel>
	);
};
