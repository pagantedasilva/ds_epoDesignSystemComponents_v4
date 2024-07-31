import { MIcon } from '@epo/epods-react-components/src/Components/Icon';
import React from 'react';
import { Checkbox } from '../Checkbox';

export const renderToggleIcon = (isExpanded?: boolean) => <MIcon icon={isExpanded ? 'remove' : 'add'} size="medium" />;

export const renderTitle = (headerIcon?: string, title?: React.ReactNode | string) => (
	<div className="d-flex align-items-center gap-s">
		{headerIcon && <MIcon icon={headerIcon} size="medium" />}
		<span>{title}</span>
	</div>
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



export const corporateThemes = {
	default: {
		header: {
			'border-color': 'var(--epods--color-border)',
			'background-color': 'transparent',
			color: 'inherit'
		},
	},
	'light-grey': {
		header: {
			'border-color': 'var(--epods--color-border-light)',
			'background-color': 'var(--epods--color-border-light)',
			color: 'inherit'
		},
	},
	'dark-grey': {
		header: {
			'border-color': 'var(--epods--color-border-active)',
			'background-color': 'var(--epods--color-border-active)',
			color: 'white'
		},
	},
}