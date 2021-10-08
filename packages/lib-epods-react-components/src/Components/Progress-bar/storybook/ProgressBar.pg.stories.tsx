import React, { useEffect } from 'react';
import { getStorybookBaseTableConfig, getStorybookFormTableConfig } from '../../../Utilities/types/SharedProps';
import MemoProgressBar, { DocProgressBar as ProgressBar, IPropTypes } from './ProgressBarDoc';
import { playgroundStyles } from '../../../Utilities/utils/Storybook/Customs';
import { Title, Subtitle, Description, Primary, ArgsTable, Stories, PRIMARY_STORY } from '@storybook/addon-docs/blocks';
export default {
	title: 'Drupal/Information/Progress-bar',
	component: ProgressBar,
	argTypes: {
		value: { table: { disable: true } },
		successValue: { table: { category: 'Progress control' }, defaultValue: 100 },
		steps: { table: { category: 'Progress control' } },
		infinite: { table: { category: 'Theming and layout' } },
		size: { table: { category: 'Theming and layout' }, defaultValue: 'large' },
		barcolor: { table: { category: 'Theming and layout' }, control: { type: 'color' } },
		showLabel: { table: { category: 'Content' }, defaultValue: true },
		getProgressLabel: { table: { disable: true } },
		// -----------------------------------
		id: { table: { disable: true } },
		key: { table: { disable: true } },
		ref: { table: { disable: true } },
		className: { table: { disable: true } },
		'root-ref': { table: { disable: true } },
		'root-role': { table: { disable: true } },
		'root-tabindex': { table: { disable: true } },
		'root-props': { table: { disable: true } },
		name: { table: { disable: true } },
		tabIndex: { table: { disable: true } },
		'input-props': { table: { disable: true } },
	},
	parameters: {
		docs: {
			page: () => (
				<div className="docstable">
					<style>
						{playgroundStyles}
					</style>
					{/* <Title />
			<Subtitle />
			<Description /> */}
					<Primary />
					<ArgsTable story={PRIMARY_STORY} />
					{/* <Stories /> */}
				</div>
			),
		},
	},
};

export const PlaygroundLite = ({ successValue = 100, size = 'large', showLabel = true, ...args }: IPropTypes) => {
	const [value, setValue] = React.useState<number>(0);
	setTimeout(() => {
		setValue(value >= successValue ? 0 : value + 5);
	}, 1000);
	return (
		<div
			className="p-m my-0"
			style={{
				width: '50rem',
			}}
		>
			<ProgressBar
				{...args}
				size={size}
				showLabel={showLabel}
				successValue={successValue}
				value={value}
				getProgressLabel={(currentValue: any, successValue: any) => {
					return (
						<>
							{currentValue} Mb out of {successValue} Mb downloaded
						</>
					);
				}}
			/>
		</div>
	);
};
