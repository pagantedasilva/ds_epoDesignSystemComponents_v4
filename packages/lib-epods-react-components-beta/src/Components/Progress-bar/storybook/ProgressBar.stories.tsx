import React from 'react';
import { getStorybookBaseTableConfig, getStorybookFormTableConfig } from '../../../Utilities/types/SharedProps';
import MemoProgressBar, { DocProgressBar as ProgressBar, IPropTypes } from './ProgressBarDoc';

export default {
	title: 'Information/ProgressBar',
	component: ProgressBar,
	argTypes: {
		value: { table: { category: 'Progress control' } },
		successValue: { table: { category: 'Progress control' } },
		steps: { table: { category: 'Progress control' } },
		infinite: { table: { category: 'Theming and layout' } },
		size: { table: { category: 'Theming and layout' } },
		barcolor: { table: { category: 'Theming and layout' } },
		showLabel: { table: { category: 'Content' } },
		getProgressLabel: { table: { category: 'Content' } },
		id: { table: { category: 'Root item properties' } },
		...getStorybookBaseTableConfig,
		'aria-attr': { table: { category: 'Root item properties' } },
	},
	parameters: {
		docs: {
			source: {
				type: 'code', // It shows all code of story not only the button definition
			},
			description: {
				component: '',
			},
		},
	},
};

export const Info = ({ ...args }: IPropTypes) => <ProgressBar {...args} />;

export const Basic = ({ ...args }: IPropTypes) => <ProgressBar {...args} value={20} />;

export const WithLabel = ({ ...args }: IPropTypes) => <ProgressBar {...args} value={20} showLabel={true} />;

export const CustomLabel = ({ ...args }: IPropTypes) => (
	<ProgressBar
		{...args}
		value={20}
		showLabel={true}
		getProgressLabel={(currentValue: any, successValue: any) => {
			return (
				<>
					{currentValue} Mb out of {successValue} Mb downloaded
				</>
			);
		}}
	/>
);

export const CustomLayoutLabel = ({ ...args }: IPropTypes) => (
	<ProgressBar
		{...args}
		value={20}
		showLabel
		getProgressLabel={(currentValue: any, successValue: any) => {
			return (
				<div style={{ display: 'flex', justifyContent: 'space-between' }}>
					<div>
						{' '}
						{currentValue} Mb out of {successValue} Mb downloaded{' '}
					</div>
					<div> {(currentValue * 100) / successValue}% </div>
				</div>
			);
		}}
	/>
);

export const WithIndicator = ({ ...args }: IPropTypes) => <ProgressBar {...args} value={20} size="large" showLabel />;
