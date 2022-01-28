import React from 'react';
import { Stepper } from '..';
import { getStorybookBaseTableConfig } from '../../../Utilities/types/SharedProps';
import { playgroundStyles } from '../../../Utilities/utils/Storybook/Customs';

import { Primary, ArgsTable, PRIMARY_STORY } from '@storybook/addon-docs/blocks';
import { ISmartProps } from '../types';

export default {
	title: 'Drupal/Navigation/Stepper',
	component: Stepper,
	argTypes: {
		title: { table: { category: 'Content' }, defaultValue: 'Stepper' },
		id: { table: { disable: true } },
		activeIndex: { table: { category: 'Content' } },
		model: { table: { disable: true } },
		readOnly: { table: { category: 'Content' } },
		style: { table: { disable: true } },
		className: { table: { disable: true } },
		onSelect: { table: { disable: true } },
		testId: { table: { disable: true } },
		variant: { table: { category: 'Content' }, defaultValue: 'dot' },
		ref: { table: { disable: true } },
	},
	parameters: {
		docs: {
			page: () => (
				<div className="docstable">
					<style>{playgroundStyles}</style>
					<Primary />
					<ArgsTable story={PRIMARY_STORY} />
				</div>
			),
		},
	},
};

export const PlaygroundLite = ({ activeIndex, model, variant, ...args }: ISmartProps) => {
	// const [activeIndex] = React.useState(1);
	const items = [{ label: 'Personal' }, { label: 'Seat' }, { label: 'Payment' }, { label: 'Confirmation' }];

	return (
		<div
			className="p-m my-0"
			style={{
				width: '500px',
				height: '250px',
			}}
		>
			<Stepper model={items} activeIndex={activeIndex} variant={variant} {...args} />
		</div>
	);
};
