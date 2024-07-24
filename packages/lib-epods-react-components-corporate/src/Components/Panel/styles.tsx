import { MIcon } from '@epo/epods-react-components/src/Components/Icon';
import React from 'react';
import { Checkbox } from '../Checkbox';

export const renderToggleIcon = () => (
	<MIcon
		icon="devices_other"
		size="medium"
		style={{ marginRight: 'var(--epods--panel-header-padding-margin-icon)' }}
	/>
);

export const renderTitle = (title?: React.ReactNode | string, isExpanded?: boolean) => (
	<h4 className="d-flex justify-content-between align-items-center w-100 m-0">
		<div
			className="mr-l"
			style={{
				fontFamily: 'var(--epods--font-primary)',
				fontWeight: '600',
				fontSize: '20px',
			}}
		>
			{title}
		</div>
		<div className="mb-0">
			<MIcon icon={isExpanded ? 'remove' : 'add'} />
		</div>
	</h4>
);

export const renderHeader = (
	header?: React.ReactNode | string,
	subtitle?: React.ReactNode | string,
	isExpanded?: boolean,
) => (
	<div className="d-flex justify-content-between align-items-center w-100 m-0">
		<div className="d-flex m-0 mr-m align-self-start">
			<Checkbox checked={true} onClick={() => null} />
		</div>
		<div className="d-flex m-0 mr-l flex-column">
			<div
				className="m-0 mb-s"
				style={{
					fontFamily: 'var(--epods--font-primary)',
					fontWeight: '600',
					fontSize: '25px',
				}}
			>
				{header}
			</div>
			<div
				className="m-0"
				style={{
					fontFamily: 'var(--epods--font-primary)',
					fontSize: '16px',
				}}
			>
				{subtitle}
			</div>
		</div>
		<div className="m-0">
			<MIcon size="36px" icon={isExpanded ? 'remove_circle' : 'add_circle'} />
		</div>
	</div>
);
